/**
 * Offline examination engine.
 *
 * The online build keeps the answer key on the server. The mobile website and
 * the Android APK run entirely from a bundled copy of the question bank, so this
 * module implements the same window.dwp contract the React renderer already
 * expects: 50 unique random questions per attempt, a 60-minute deadline, local
 * scoring and a 300-second result retention window. No network call is made.
 */
import {
  DEFAULT_EXAM_DURATION_SECONDS,
  EXAM_QUESTION_COUNT,
  HEARTBEAT_INTERVAL_MS,
  RESULT_RETENTION_SECONDS,
  type ClientAttempt,
  type ClientQuestion,
  type ExamResult,
  type HeartbeatResponse,
  type QuestionTiming,
  type ResultQuestion,
  type ResultRetrieval,
  type ScoreBreakdown,
  type SyncAnswerState,
  type SyncResponse,
} from "../../../shared/protocol";
import { QUESTION_BANK } from "../../../question-bank/generated/questions";
import type { ApiResult, DesktopConfig, DwpBridge, LastResult, ResumeResult } from "./bridge";

const ATTEMPT_KEY = "swe201c.sage.attempt.v1";
const STATE_KEY = "swe201c.sage.state.v1";
const RESULT_KEY = "swe201c.sage.result.v1";
const CLIENT_KEY = "swe201c.sage.client.v1";

const TIMING_NOTE =
  "Offline scoring on this device. The 60-minute deadline and the score are enforced by the bundled engine; " +
  "answer keys come from the question bank shipped inside the application.";

interface LocalAttempt {
  version: 1;
  attempt: ClientAttempt;
  /** Question id -> correct option ids, derived once when the attempt is issued. */
  correct: Record<string, string[]>;
  deadlineMs: number;
}

interface LocalState {
  answers: Record<string, string[]>;
  timings: QuestionTiming[];
  syncSeq: number;
  idempotencyKey: string;
}

interface LocalResult {
  version: 1;
  result: ExamResult;
  attemptId: string;
  idempotencyKey: string;
}

function token(bytes = 8): string {
  const buffer = new Uint8Array(bytes);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(buffer);
  } else {
    for (let i = 0; i < buffer.length; i += 1) buffer[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(buffer, (value) => value.toString(16).padStart(2, "0")).join("");
}

function uuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const hex = token(16);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

function randomBelow(maxExclusive: number): number {
  return maxExclusive <= 1 ? 0 : Math.floor(Math.random() * maxExclusive);
}

function shuffle<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = randomBelow(i + 1);
    const current = items[i] as T;
    items[i] = items[j] as T;
    items[j] = current;
  }
  return items;
}

function readJson<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be disabled or full; the in-memory attempt still works for this session.
  }
}

function remove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore: nothing to clean up when storage is unavailable.
  }
}

function ok<T>(data: T, status = 200): ApiResult<T> {
  return { ok: true, status, data };
}

function failure(status: number, code: string, message: string, details?: unknown) {
  return {
    ok: false as const,
    status,
    networkError: "",
    data: { error: details === undefined ? { code, message } : { code, message, details } },
  };
}

function toAnswerList(answers: Record<string, string[]>): SyncAnswerState[] {
  return Object.entries(answers)
    .filter(([, selected]) => selected.length > 0)
    .map(([questionId, selectedOptionIds]) => ({ questionId, selectedOptionIds: selectedOptionIds.slice() }));
}

function fromAnswerList(list: SyncAnswerState[] | undefined): Record<string, string[]> {
  const answers: Record<string, string[]> = {};
  for (const entry of list ?? []) {
    if (entry.selectedOptionIds.length > 0) answers[entry.questionId] = [...entry.selectedOptionIds];
  }
  return answers;
}

function buildAttempt(): LocalAttempt {
  const pool = QUESTION_BANK.slice();
  const picked = shuffle(pool).slice(0, EXAM_QUESTION_COUNT);
  const now = Date.now();
  const questions: ClientQuestion[] = [];
  const correct: Record<string, string[]> = {};

  picked.forEach((raw, position) => {
    const options = shuffle(raw.options.map((option) => ({ letter: option.letter, text: option.text }))).map(
      (option) => ({ id: `o_${token()}`, letter: option.letter, text: option.text }),
    );
    correct[raw.id] = options.filter((option) => raw.answers.includes(option.letter)).map((option) => option.id);
    questions.push({
      id: raw.id,
      index: position + 1,
      topic: raw.topic,
      prompt: raw.prompt,
      options: options.map((option) => ({ id: option.id, text: option.text })),
      multiSelect: raw.answers.length > 1,
      requiredSelections: raw.answers.length,
    });
  });

  const attempt: ClientAttempt = {
    attemptId: `LOCAL-ATTEMPT-${uuid()}`,
    sessionToken: `offline-session-token-${token(24)}`,
    restore: false,
    issuedAt: new Date(now).toISOString(),
    serverTime: new Date(now).toISOString(),
    durationSeconds: DEFAULT_EXAM_DURATION_SECONDS,
    deadlineAt: new Date(now + DEFAULT_EXAM_DURATION_SECONDS * 1000).toISOString(),
    questions,
  };

  return { version: 1, attempt, correct, deadlineMs: now + DEFAULT_EXAM_DURATION_SECONDS * 1000 };
}

function emptyState(): LocalState {
  return { answers: {}, timings: [], syncSeq: 0, idempotencyKey: "" };
}

function loadAttempt(): LocalAttempt | null {
  const stored = readJson<LocalAttempt>(ATTEMPT_KEY);
  if (!stored || stored.version !== 1 || !stored.attempt || !Array.isArray(stored.attempt.questions)) return null;
  return stored;
}

function loadState(): LocalState {
  const stored = readJson<Partial<LocalState>>(STATE_KEY);
  if (!stored) return emptyState();
  return {
    answers: stored.answers && typeof stored.answers === "object" ? stored.answers : {},
    timings: Array.isArray(stored.timings) ? stored.timings : [],
    syncSeq: Number.isFinite(stored.syncSeq) ? Number(stored.syncSeq) : 0,
    idempotencyKey: typeof stored.idempotencyKey === "string" ? stored.idempotencyKey : "",
  };
}

function loadResult(): LocalResult | null {
  const stored = readJson<LocalResult>(RESULT_KEY);
  if (!stored || stored.version !== 1 || !stored.result) return null;
  return stored;
}

function isAnswerCorrect(selected: readonly string[], correct: readonly string[]): boolean {
  if (selected.length === 0 || selected.length !== correct.length) return false;
  const expected = new Set(correct);
  return selected.every((id) => expected.has(id));
}

function buildResult(
  local: LocalAttempt,
  state: LocalState,
  submittedAt: number,
  idempotencyKey: string,
  late: boolean,
): ExamResult {
  const timingById = new Map(state.timings.map((timing) => [timing.questionId, timing]));
  let correctCount = 0;
  let answeredCount = 0;
  let viewedCount = 0;
  let totalActive = 0;

  const questions: ResultQuestion[] = local.attempt.questions.map((question, position) => {
    const selected = (state.answers[question.id] ?? []).filter((id) => question.options.some((option) => option.id === id));
    const correct = local.correct[question.id] ?? [];
    const timing = timingById.get(question.id);
    const activeMs = Math.max(0, Math.round(timing?.totalActiveTimeMs ?? 0));
    const correctAnswer = isAnswerCorrect(selected, correct);
    if (selected.length > 0) answeredCount += 1;
    if ((timing?.visitCount ?? 0) > 0) viewedCount += 1;
    if (correctAnswer) correctCount += 1;
    totalActive += activeMs;

    return {
      questionId: question.id,
      index: position + 1,
      topic: question.topic,
      prompt: question.prompt,
      options: question.options.map((option) => ({ id: option.id, text: option.text })),
      selectedOptionIds: selected,
      correctOptionIds: correct.slice(),
      isCorrect: correctAnswer,
      explanation: QUESTION_BANK.find((bankQuestion) => bankQuestion.id === question.id)?.explanation ?? null,
      timing: {
        questionId: question.id,
        firstViewedAt: timing?.firstViewedAt ?? null,
        lastViewedAt: timing?.lastViewedAt ?? null,
        totalActiveTimeMs: activeMs,
        visitCount: Math.max(0, Math.round(timing?.visitCount ?? 0)),
        answeredAt: timing?.answeredAt ?? null,
        isAnswered: selected.length > 0,
      },
    };
  });

  const total = questions.length;
  const issuedAtMs = Date.parse(local.attempt.issuedAt);
  const score: ScoreBreakdown = {
    correct: correctCount,
    incorrect: answeredCount - correctCount,
    unanswered: total - answeredCount,
    total,
    percent: total === 0 ? 0 : Math.round((correctCount / total) * 1000) / 10,
  };

  const expiresAt = submittedAt + RESULT_RETENTION_SECONDS * 1000;

  return {
    resultId: `LOCAL-RESULT-${uuid()}`,
    attemptId: local.attempt.attemptId,
    resultToken: `LOCAL-TOKEN-${token(16)}`,
    issuedAt: local.attempt.issuedAt,
    submittedAt: new Date(submittedAt).toISOString(),
    expiresAt: new Date(expiresAt).toISOString(),
    retentionSeconds: RESULT_RETENTION_SECONDS,
    remainingTtlSeconds: RESULT_RETENTION_SECONDS,
    late,
    score,
    timing: {
      startedAt: local.attempt.issuedAt,
      submittedAt: new Date(submittedAt).toISOString(),
      totalElapsedMs: Math.max(0, submittedAt - issuedAtMs),
      totalActiveTimeMs: totalActive,
      averageActiveTimeMs: viewedCount === 0 ? 0 : Math.round(totalActive / viewedCount),
      questionsViewed: viewedCount,
      questionsAnswered: answeredCount,
      clientReportedTotalMs: totalActive,
      note: TIMING_NOTE,
    },
    questions,
  };
}

/** Scores the attempt, stores the result and ends the active attempt. */
function finalise(local: LocalAttempt, state: LocalState, idempotencyKey: string, late: boolean): ExamResult {
  const submittedAt = late ? local.deadlineMs : Date.now();
  const result = buildResult(local, state, submittedAt, idempotencyKey, late);
  writeJson(RESULT_KEY, { version: 1, result, attemptId: local.attempt.attemptId, idempotencyKey } satisfies LocalResult);
  remove(ATTEMPT_KEY);
  remove(STATE_KEY);
  return result;
}

function deadlineFailure(local: LocalAttempt, state: LocalState) {
  const result = finalise(local, state, state.idempotencyKey || `LOCAL-IDEM-${uuid()}`, true);
  return failure(409, "deadline_passed", "The examination deadline has passed; the attempt was scored.", {
    resultId: result.resultId,
    deadlineAt: local.attempt.deadlineAt,
  });
}

function remainingOf(local: LocalAttempt): number {
  return Math.max(0, local.deadlineMs - Date.now());
}

export function createOfflineBridge(): DwpBridge {
  const config: DesktopConfig = {
    apiBaseUrl: "offline · bundled question bank",
    heartbeatIntervalMs: HEARTBEAT_INTERVAL_MS,
    configError: null,
    appVersion: "1.0.0",
    isDevelopment: false,
    offline: true,
  };

  return {
    async getConfig() {
      return config;
    },

    async getIdentity() {
      let clientId = readJson<string>(CLIENT_KEY);
      if (typeof clientId !== "string" || clientId.length < 8) {
        clientId = `LOCAL-CLIENT-${uuid()}`;
        writeJson(CLIENT_KEY, clientId);
      }
      return { clientId };
    },

    async health() {
      return ok({
        status: "offline-ready",
        serverTime: new Date().toISOString(),
        storage: { configured: true, reachable: true },
        exam: {
          enabled: QUESTION_BANK.length >= EXAM_QUESTION_COUNT,
          requiredQuestions: EXAM_QUESTION_COUNT,
          eligibleQuestions: QUESTION_BANK.length,
        },
      });
    },

    async start() {
      if (QUESTION_BANK.length < EXAM_QUESTION_COUNT) {
        return failure(409, "question_bank_insufficient", "The bundled question bank is incomplete.");
      }
      const local = buildAttempt();
      writeJson(ATTEMPT_KEY, local);
      remove(STATE_KEY);
      remove(RESULT_KEY);
      return ok(local.attempt);
    },

    async heartbeat(attemptId: string) {
      const local = loadAttempt();
      if (!local || local.attempt.attemptId !== attemptId) {
        return failure(401, "invalid_session", "The examination session is not valid or has ended.");
      }
      if (Date.now() > local.deadlineMs) return deadlineFailure(local, loadState());
      const state = loadState();
      const response: HeartbeatResponse = {
        attemptId,
        status: "active",
        serverTime: new Date().toISOString(),
        issuedAt: local.attempt.issuedAt,
        deadlineAt: local.attempt.deadlineAt,
        remainingMs: remainingOf(local),
        answeredCount: Object.keys(state.answers).length,
        questionCount: local.attempt.questions.length,
        syncSeq: state.syncSeq,
        answers: toAnswerList(state.answers),
        timings: state.timings,
      };
      return ok(response);
    },

    async sync(payload: {
      attemptId: string;
      seq: number;
      answers: SyncAnswerState[];
      timings: QuestionTiming[];
    }) {
      const local = loadAttempt();
      if (!local || local.attempt.attemptId !== payload.attemptId) {
        return failure(401, "invalid_session", "The examination session is not valid or has ended.");
      }
      const state = loadState();
      state.answers = fromAnswerList(payload.answers);
      state.timings = payload.timings;
      state.syncSeq = payload.seq;
      state.idempotencyKey = state.idempotencyKey || `LOCAL-IDEM-${uuid()}`;
      if (Date.now() > local.deadlineMs) return deadlineFailure(local, state);
      writeJson(STATE_KEY, state);
      const response: SyncResponse = {
        attemptId: payload.attemptId,
        status: "active",
        serverTime: new Date().toISOString(),
        deadlineAt: local.attempt.deadlineAt,
        remainingMs: remainingOf(local),
        acceptedSeq: payload.seq,
        answers: toAnswerList(state.answers),
        timings: state.timings,
        stale: false,
      };
      return ok(response);
    },

    async submit(payload: {
      attemptId: string;
      idempotencyKey: string;
      seq: number;
      answers: SyncAnswerState[];
      timings: QuestionTiming[];
      clientReportedTotalMs: number;
    }) {
      const local = loadAttempt();
      if (!local || local.attempt.attemptId !== payload.attemptId) {
        const stored = loadResult();
        if (stored && stored.attemptId === payload.attemptId && stored.idempotencyKey === payload.idempotencyKey) {
          return ok(stored.result);
        }
        return failure(401, "invalid_session", "The examination session is not valid or has ended.");
      }

      const state: LocalState = {
        answers: fromAnswerList(payload.answers),
        timings: payload.timings,
        syncSeq: payload.seq,
        idempotencyKey: payload.idempotencyKey,
      };

      if (Date.now() > local.deadlineMs) return deadlineFailure(local, state);

      const result = finalise(local, state, payload.idempotencyKey, false);
      return ok(result);
    },

    async result(resultId: string) {
      const stored = loadResult();
      if (!stored || stored.result.resultId !== resultId) {
        return failure(404, "result_unavailable", "No result matches this identifier.");
      }
      const remaining = Math.max(0, Math.ceil((Date.parse(stored.result.expiresAt) - Date.now()) / 1000));
      if (remaining <= 0) {
        remove(RESULT_KEY);
        return failure(404, "result_expired", "This result has expired; results are kept for 5 minutes.");
      }
      const data: ResultRetrieval = { result: stored.result, remainingTtlSeconds: remaining };
      return ok(data);
    },

    async resume(): Promise<ResumeResult> {
      const local = loadAttempt();
      if (local) {
        const state = loadState();
        if (Date.now() > local.deadlineMs) {
          finalise(local, state, state.idempotencyKey || `LOCAL-IDEM-${uuid()}`, true);
          return { present: true, finalized: true };
        }
        return {
          present: true,
          attempt: local.attempt,
          state: {
            attemptId: local.attempt.attemptId,
            status: "active",
            serverTime: new Date().toISOString(),
            issuedAt: local.attempt.issuedAt,
            deadlineAt: local.attempt.deadlineAt,
            remainingMs: remainingOf(local),
            answeredCount: Object.keys(state.answers).length,
            questionCount: local.attempt.questions.length,
            syncSeq: state.syncSeq,
            answers: toAnswerList(state.answers),
            timings: state.timings,
          },
        };
      }

      const stored = loadResult();
      if (stored) {
        const remaining = Date.parse(stored.result.expiresAt) - Date.now();
        if (remaining > 0) return { present: true, finalized: true };
        remove(RESULT_KEY);
      }
      return { present: false };
    },

    async lastResult(): Promise<LastResult> {
      const stored = loadResult();
      if (!stored) return { present: false };
      const remaining = Math.ceil((Date.parse(stored.result.expiresAt) - Date.now()) / 1000);
      if (remaining <= 0) {
        remove(RESULT_KEY);
        return { present: true, expired: true };
      }
      return {
        present: true,
        result: ok<ResultRetrieval>({ result: stored.result, remainingTtlSeconds: remaining }),
      };
    },

    async clearLastResult() {
      remove(RESULT_KEY);
      remove(ATTEMPT_KEY);
      remove(STATE_KEY);
      return { ok: true };
    },

    async persist(payload: {
      attemptId: string;
      answers: SyncAnswerState[];
      timings: QuestionTiming[];
      idempotencyKey: string;
    }) {
      const local = loadAttempt();
      if (!local || local.attempt.attemptId !== payload.attemptId) return { ok: false };
      const state = loadState();
      state.answers = fromAnswerList(payload.answers);
      state.timings = payload.timings;
      state.idempotencyKey = payload.idempotencyKey;
      writeJson(STATE_KEY, state);
      return { ok: true };
    },
  };
}

/** Installs the offline engine as window.dwp before React mounts. */
export function installOfflineBridge(): void {
  if (typeof window === "undefined") return;
  window.dwp = createOfflineBridge();
}
