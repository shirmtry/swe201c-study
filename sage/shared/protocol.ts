/**
 * DWP301c examination protocol shared by the Vercel serverless API and the
 * Electron desktop client.
 *
 * SECURITY: this module contains types and constants only. Answer keys are never
 * part of the client-facing shape (see ClientQuestion) and the question bank is
 * never imported by the desktop renderer.
 */

export const EXAM_QUESTION_COUNT = 50;
/** Final result retention: exactly 300 seconds (5 minutes) after successful scoring. */
export const RESULT_RETENTION_SECONDS = 300;
export const DEFAULT_EXAM_DURATION_SECONDS = 60 * 60;
export const HEARTBEAT_INTERVAL_MS = 10_000;
export const RECONNECT_BASE_DELAY_MS = 1_000;
export const RECONNECT_MAX_DELAY_MS = 30_000;

export const QUESTION_ORIGINS = [
  "source-derived",
  "source-derived-uncertain",
  "supplementary-generated",
] as const;

export type QuestionOrigin = (typeof QUESTION_ORIGINS)[number];

export interface SourceRef {
  /** Source document the question was extracted from. */
  document: string;
  /** Location inside the source (page, card/term index, section). */
  location: string;
}

export interface RawQuestion {
  id: string;
  prompt: string;
  topic: string;
  options: { letter: string; text: string }[];
  /** Correct letters from the source material. */
  answers: string[];
  explanation?: string;
  source: SourceRef;
  origin: QuestionOrigin;
  verified: boolean;
}

export interface ClientOption {
  /** Opaque per-attempt option id; display order is randomised server-side. */
  id: string;
  text: string;
}

export interface ClientQuestion {
  id: string;
  index: number;
  topic: string;
  prompt: string;
  options: ClientOption[];
  multiSelect: boolean;
  /** Number of required selections for multiple-answer questions. */
  requiredSelections: number;
}

export interface QuestionTiming {
  questionId: string;
  firstViewedAt: string | null;
  lastViewedAt: string | null;
  totalActiveTimeMs: number;
  visitCount: number;
  answeredAt: string | null;
  isAnswered: boolean;
}

export interface ClientAttempt {
  /** Signed, self-contained attempt handle. No attempt state is stored server-side. */
  attemptId: string;
  /** Bearer token for this attempt. Never logged, never placed in a URL. */
  sessionToken: string;
  restore: boolean;
  issuedAt: string;
  serverTime: string;
  durationSeconds: number;
  deadlineAt: string;
  questions: ClientQuestion[];
}

export type AttemptStatus = "active" | "submitted" | "expired";

export interface HeartbeatResponse {
  attemptId: string;
  status: AttemptStatus;
  serverTime: string;
  issuedAt: string;
  deadlineAt: string;
  remainingMs: number;
  answeredCount: number;
  questionCount: number;
  syncSeq: number;
  /** Authoritative accepted state, used to reconcile after reconnection. */
  answers: SyncAnswerState[];
  timings: QuestionTiming[];
}

export interface SyncAnswerState {
  questionId: string;
  selectedOptionIds: string[];
}

export interface SyncRequest {
  seq: number;
  answers: SyncAnswerState[];
  timings: QuestionTiming[];
  currentQuestionId?: string | null;
}

export interface SyncResponse {
  attemptId: string;
  status: AttemptStatus;
  serverTime: string;
  deadlineAt: string;
  remainingMs: number;
  acceptedSeq: number;
  /** Authoritative accepted state; the client must reconcile against this. */
  answers: SyncAnswerState[];
  timings: QuestionTiming[];
  stale: boolean;
}

export interface SubmitRequest extends SyncRequest {
  idempotencyKey: string;
  clientReportedTotalMs: number;
}

export interface ScoreBreakdown {
  correct: number;
  incorrect: number;
  unanswered: number;
  total: number;
  percent: number;
}

export interface ResultQuestion {
  questionId: string;
  index: number;
  topic: string;
  prompt: string;
  options: ClientOption[];
  selectedOptionIds: string[];
  correctOptionIds: string[];
  isCorrect: boolean;
  explanation: string | null;
  timing: QuestionTiming;
}

export interface ResultTimingSummary {
  startedAt: string;
  submittedAt: string;
  totalElapsedMs: number;
  totalActiveTimeMs: number;
  averageActiveTimeMs: number;
  questionsViewed: number;
  questionsAnswered: number;
  clientReportedTotalMs: number;
  note: string;
}

export interface ExamResult {
  resultId: string;
  attemptId: string;
  resultToken: string;
  issuedAt: string;
  submittedAt: string;
  expiresAt: string;
  retentionSeconds: number;
  /** Remaining Upstash TTL at the moment the result was returned. */
  remainingTtlSeconds: number;
  late: boolean;
  score: ScoreBreakdown;
  timing: ResultTimingSummary;
  questions: ResultQuestion[];
}

export interface ResultRetrieval {
  result: {
    resultId: string;
    attemptId: string;
    issuedAt: string;
    submittedAt: string;
    expiresAt: string;
    retentionSeconds: number;
    remainingTtlSeconds: number;
    late: boolean;
    score: ScoreBreakdown;
    timing: ResultTimingSummary;
    questions: ResultQuestion[];
  };
  remainingTtlSeconds: number;
}

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export function errorBody(code: string, message: string, details?: unknown): ApiErrorBody {
  return { error: details === undefined ? { code, message } : { code, message, details } };
}

/** Remaining-time helper shared by the desktop client. */
export function remainingMs(deadlineAt: string, serverTime: string, localNowMs: number, offsetMs: number): number {
  const deadline = Date.parse(deadlineAt);
  if (!Number.isFinite(deadline)) return 0;
  const serverNow = Date.parse(serverTime) + (localNowMs - offsetMs);
  return Math.max(0, deadline - (Number.isFinite(serverNow) ? serverNow : Date.now()));
}
