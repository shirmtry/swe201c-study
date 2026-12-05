import { useCallback, useEffect, useRef, useState } from "react";
import type { ClientAttempt, QuestionTiming } from "../../shared/protocol";
import { bridge, errorInfo, type DesktopConfig } from "./lib/bridge";
import { TimingTracker } from "./lib/timing";
import StatusBar from "./components/StatusBar";
import Welcome from "./components/Welcome";
import Offline from "./components/Offline";
import Instructions from "./components/Instructions";
import Exam from "./components/Exam";
import Submitting from "./components/Submitting";
import ConfirmSubmit from "./components/ConfirmSubmit";
import Result, { type ResultView } from "./components/Result";
import Expired from "./components/Expired";
import { formatClock } from "./lib/format";

type Phase = "boot" | "offline" | "welcome" | "instructions" | "exam" | "submitting" | "result" | "expired";
type Connection = "online" | "offline" | "checking";

interface HealthInfo {
  status: string;
  exam: { enabled: boolean; requiredQuestions: number; eligibleQuestions: number };
}

interface OfflineState {
  title: string;
  message: string;
  blocking: boolean;
}

function newIdempotencyKey(): string {
  return `IDEM-${crypto.randomUUID()}`;
}

function toAnswerList(answers: Record<string, string[]>): { questionId: string; selectedOptionIds: string[] }[] {
  return Object.entries(answers)
    .filter(([, ids]) => ids.length > 0)
    .map(([questionId, selectedOptionIds]) => ({ questionId, selectedOptionIds }));
}

function fromAnswerList(list: { questionId: string; selectedOptionIds: string[] }[] | undefined): Record<string, string[]> {
  const result: Record<string, string[]> = {};
  for (const entry of list ?? []) {
    if (entry.selectedOptionIds.length > 0) result[entry.questionId] = [...entry.selectedOptionIds];
  }
  return result;
}

export default function App() {
  const [phase, setPhase] = useState<Phase>("boot");
  const [config, setConfig] = useState<DesktopConfig | null>(null);
  const [health, setHealth] = useState<HealthInfo | null>(null);
  const [offlineState, setOfflineState] = useState<OfflineState>({
    title: "Checking the examination service",
    message: "Verifying connectivity.",
    blocking: false,
  });
  const [attempt, setAttempt] = useState<ClientAttempt | null>(null);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [index, setIndex] = useState(0);
  const [connection, setConnection] = useState<Connection>("checking");
  const [synced, setSynced] = useState(true);
  const [busy, setBusy] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [result, setResult] = useState<ResultView | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [questionActiveMs, setQuestionActiveMs] = useState(0);

  const attemptRef = useRef<ClientAttempt | null>(null);
  const answersRef = useRef<Record<string, string[]>>({});
  const trackerRef = useRef<TimingTracker | null>(null);
  const seqRef = useRef(0);
  const offsetRef = useRef(0);
  const idempotencyRef = useRef<string | null>(null);
  const syncTimerRef = useRef<number | null>(null);
  const submittingRef = useRef(false);
  const deadlineHandledRef = useRef(false);
  const wasOfflineRef = useRef(false);
  const connectionRef = useRef<Connection>("checking");
  const phaseRef = useRef<Phase>("boot");

  useEffect(() => {
    connectionRef.current = connection;
  }, [connection]);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  const remainingMs = attempt ? Math.max(0, Date.parse(attempt.deadlineAt) - (nowMs + offsetRef.current)) : 0;
  const blocked = connection === "offline" || remainingMs <= 0;

  const clock = useCallback(() => {
    setNowMs(Date.now());
  }, []);

  useEffect(() => {
    const timer = window.setInterval(clock, 1000);
    return () => window.clearInterval(timer);
  }, [clock]);

  const showResult = useCallback((payload: ResultView) => {
    setResult(payload);
    setNotice(null);
    setPhase("result");
  }, []);

  const fetchResultById = useCallback(
    async (resultId: string): Promise<boolean> => {
      const response = await bridge().result(resultId);
      if (response.ok) {
        showResult(response.data.result as ResultView);
        return true;
      }
      if (response.status === 404) {
        setPhase("expired");
        return true;
      }
      if (response.status === 0) {
        setOfflineState({
          title: "Cannot load the result",
          message: "The service is unreachable. Reconnect before the retention period ends to view this result.",
          blocking: false,
        });
        setPhase("offline");
        return true;
      }
      return false;
    },
    [showResult],
  );

  const finishFromDetails = useCallback(
    async (details: Record<string, unknown>) => {
      const resultId = typeof details.resultId === "string" ? details.resultId : null;
      if (resultId && (await fetchResultById(resultId))) return;
      const last = await bridge().lastResult();
      if (last.present && last.result?.ok) {
        showResult(last.result.data.result as ResultView);
        return;
      }
      if (last.present && last.expired) {
        setPhase("expired");
        return;
      }
      setPhase("expired");
    },
    [fetchResultById, showResult],
  );

  const loadPersistedResult = useCallback(async () => {
    const last = await bridge().lastResult();
    if (last.present && last.expired) {
      setPhase("expired");
      return;
    }
    if (last.present && last.result) {
      if (last.result.ok) {
        showResult(last.result.data.result as ResultView);
        return;
      }
      if (last.result.status === 404) {
        setPhase("expired");
        return;
      }
      if (last.result.status === 0) {
        setOfflineState({
          title: "Cannot load the stored result",
          message: "The service is unreachable. Reconnect before the 5-minute result window ends.",
          blocking: false,
        });
        setPhase("offline");
        return;
      }
    }
    setPhase("expired");
  }, [showResult]);

  const restoreAttempt = useCallback((restored: ClientAttempt, timings: QuestionTiming[] | undefined) => {
    attemptRef.current = restored;
    setAttempt(restored);
    trackerRef.current = new TimingTracker(timings ?? []);
    answersRef.current = {};
    setAnswers({});
    seqRef.current = 1;
    offsetRef.current = Date.parse(restored.serverTime) - Date.now();
    if (!idempotencyRef.current) idempotencyRef.current = newIdempotencyKey();
    deadlineHandledRef.current = false;
    setIndex(0);
    setQuestionActiveMs(0);
  }, []);

  const boot = useCallback(async () => {
    setBusy(true);
    setErrorText(null);
    const desktop = await bridge().getConfig();
    setConfig(desktop);
    if (desktop.configError) {
      setOfflineState({
        title: "Examination service not configured",
        message: desktop.configError,
        blocking: false,
      });
      setPhase("offline");
      setBusy(false);
      return;
    }
    const healthResponse = await bridge().health();
    if (!healthResponse.ok) {
      setOfflineState({
        title: "Cannot reach the examination service",
        message:
          healthResponse.status === 0
            ? "The server did not respond. An internet connection is required to take this examination."
            : `The service replied with ${healthResponse.status}. It is not ready for examinations.`,
        blocking: false,
      });
      setPhase("offline");
      setBusy(false);
      return;
    }
    setHealth(healthResponse.data as HealthInfo);
    setConnection("online");

    const resume = await bridge().resume();
    if (resume.present && resume.offline) {
      setOfflineState({
        title: "Connection lost",
        message:
          "An examination is in progress on this computer. Reconnect to resume it; the server deadline keeps running.",
        blocking: true,
      });
      setPhase("offline");
      setBusy(false);
      return;
    }
    if (resume.present && resume.finalized) {
      await loadPersistedResult();
      setBusy(false);
      return;
    }
    if (resume.present && resume.attempt) {
      const state = resume.state;
      restoreAttempt(resume.attempt, state?.timings);
      if (state) {
        const restoredAnswers = fromAnswerList(state.answers);
        answersRef.current = restoredAnswers;
        setAnswers(restoredAnswers);
        seqRef.current = state.syncSeq + 1;
        if (state.serverTime) offsetRef.current = Date.parse(state.serverTime) - Date.now();
        setNotice("Examination restored from the server after reconnection.");
      }
      setPhase("exam");
      setBusy(false);
      return;
    }
    setPhase("welcome");
    setBusy(false);
  }, [loadPersistedResult, restoreAttempt]);

  useEffect(() => {
    void boot();
    // The boot sequence runs once per application start.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startExam = useCallback(async () => {
    setBusy(true);
    setErrorText(null);
    const response = await bridge().start();
    if (response.ok) {
      const data = response.data;
      attemptRef.current = data;
      setAttempt(data);
      trackerRef.current = new TimingTracker();
      answersRef.current = {};
      setAnswers({});
      seqRef.current = 1;
      offsetRef.current = Date.parse(data.serverTime) - Date.now();
      idempotencyRef.current = newIdempotencyKey();
      deadlineHandledRef.current = false;
      setIndex(0);
      setQuestionActiveMs(0);
      setResult(null);
      setConnection("online");
      setSynced(true);
      setNotice(null);
      setPhase("exam");
      setBusy(false);
      return;
    }
    const info = errorInfo(response.data);
    if (response.status === 0) {
      setOfflineState({
        title: "Connection lost",
        message: "The examination could not be started because the service is unreachable.",
        blocking: false,
      });
      setConnection("offline");
      setPhase("offline");
      setBusy(false);
      return;
    }
    if (info?.code === "active_attempt_exists") {
      const resume = await bridge().resume();
      if (resume.present && resume.attempt) {
        restoreAttempt(resume.attempt, resume.state?.timings);
        if (resume.state) {
          const restoredAnswers = fromAnswerList(resume.state.answers);
          answersRef.current = restoredAnswers;
          setAnswers(restoredAnswers);
          seqRef.current = resume.state.syncSeq + 1;
        }
        setPhase("exam");
        setBusy(false);
        return;
      }
    }
    setErrorText(info?.message ?? "The examination could not be started.");
    setBusy(false);
  }, [restoreAttempt]);

  const flushSync = useCallback(async () => {
    const current = attemptRef.current;
    if (!current || phaseRef.current !== "exam") return;
    if (connectionRef.current === "offline") {
      setSynced(false);
      return;
    }
    const seq = seqRef.current + 1;
    seqRef.current = seq;
    setSynced(false);
    const tracker = trackerRef.current;
    const payload = {
      attemptId: current.attemptId,
      seq,
      answers: toAnswerList(answersRef.current),
      timings: tracker ? tracker.snapshot() : [],
    };
    void bridge().persist({ ...payload, idempotencyKey: idempotencyRef.current ?? "" });
    const response = await bridge().sync(payload);
    if (response.ok) {
      offsetRef.current = Date.parse(response.data.serverTime) - Date.now();
      if (seqRef.current === seq && phaseRef.current === "exam") {
        const authoritative = fromAnswerList(response.data.answers);
        answersRef.current = authoritative;
        setAnswers(authoritative);
        seqRef.current = response.data.acceptedSeq + 1;
        setConnection("online");
        setSynced(true);
      }
      return;
    }
    if (response.status === 0) {
      setConnection("offline");
      setSynced(false);
      return;
    }
    const info = errorInfo(response.data);
    if (response.status === 409 && (info?.code === "deadline_passed" || info?.code === "attempt_submitted")) {
      await finishFromDetails(info?.details ?? {});
      return;
    }
    if (response.status === 401) {
      setNotice("The examination session is no longer valid. Return to the start screen.");
      setPhase("welcome");
      return;
    }
    setSynced(false);
  }, [finishFromDetails]);

  const queueSync = useCallback(() => {
    if (syncTimerRef.current !== null) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(() => {
      syncTimerRef.current = null;
      void flushSync();
    }, 400);
  }, [flushSync]);

  useEffect(() => {
    if (phase !== "exam") return;
    if (connection === "offline") {
      wasOfflineRef.current = true;
      return;
    }
    if (connection === "online" && wasOfflineRef.current) {
      wasOfflineRef.current = false;
      void flushSync();
    }
  }, [connection, phase, flushSync]);

  useEffect(() => {
    const tracker = trackerRef.current;
    if (!tracker) return;
    const pause = () => tracker.setPaused(true);
    const resume = () => tracker.setPaused(false);
    const visibility = () => tracker.setPaused(document.visibilityState !== "visible");
    window.addEventListener("blur", pause);
    window.addEventListener("focus", resume);
    document.addEventListener("visibilitychange", visibility);
    tracker.setPaused(document.visibilityState !== "visible" || !document.hasFocus());
    return () => {
      window.removeEventListener("blur", pause);
      window.removeEventListener("focus", resume);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [phase, attempt?.attemptId]);

  useEffect(() => {
    if (phase !== "exam" || !attempt) return;
    const question = attempt.questions[index];
    trackerRef.current?.setQuestion(question ? question.id : null);
  }, [phase, attempt, index]);

  useEffect(() => {
    if (phase !== "exam" || !attempt) return;
    const questionId = attempt.questions[index]?.id;
    if (!questionId) return;
    const update = () => setQuestionActiveMs(trackerRef.current?.activeMsFor(questionId) ?? 0);
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [phase, attempt, index]);

  const heartbeat = useCallback(async () => {
    const current = attemptRef.current;
    if (!current || phaseRef.current !== "exam") return;
    const response = await bridge().heartbeat(current.attemptId);
    if (response.ok) {
      offsetRef.current = Date.parse(response.data.serverTime) - Date.now();
      setConnection("online");
      if (response.data.deadlineAt && response.data.deadlineAt !== attemptRef.current?.deadlineAt) {
        const updated = { ...current, deadlineAt: response.data.deadlineAt };
        attemptRef.current = updated;
        setAttempt(updated);
      }
      return;
    }
    if (response.status === 0) {
      setConnection("offline");
      setSynced(false);
      return;
    }
    const info = errorInfo(response.data);
    if (response.status === 409) {
      await finishFromDetails(info?.details ?? {});
      return;
    }
    if (response.status === 401) {
      setNotice("The examination session is no longer valid. Return to the start screen.");
      setPhase("welcome");
    }
  }, [finishFromDetails]);

  useEffect(() => {
    if (phase !== "exam" || !attempt) return;
    let cancelled = false;
    const send = async () => {
      if (cancelled || document.visibilityState !== "visible") return;
      await heartbeat();
    };
    void send();
    const timer = window.setInterval(() => {
      void send();
    }, config?.heartbeatIntervalMs ?? 10_000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [phase, attempt?.attemptId, config?.heartbeatIntervalMs, heartbeat]);

  useEffect(() => {
    if (phase !== "exam" || !attempt) return;
    if (remainingMs > 0 || deadlineHandledRef.current) return;
    deadlineHandledRef.current = true;
    void (async () => {
      const response = await bridge().heartbeat(attempt.attemptId);
      if (response.ok) {
        deadlineHandledRef.current = false;
        return;
      }
      if (response.status === 409) {
        const info = errorInfo(response.data);
        await finishFromDetails(info?.details ?? {});
        return;
      }
      setConnection("offline");
      setSynced(false);
      setOfflineState({
        title: "Deadline reached",
        message:
          "The server deadline has passed. Reconnect to receive the scored result; the deadline cannot be extended.",
        blocking: true,
      });
      setPhase("offline");
    })();
  }, [phase, attempt, remainingMs, finishFromDetails]);

  const choose = useCallback(
    (questionId: string, optionId: string, multiSelect: boolean, requiredSelections: number) => {
      if (phaseRef.current !== "exam" || connectionRef.current === "offline") return;
      const current = answersRef.current[questionId] ?? [];
      let next: string[];
      if (multiSelect) {
        next = current.includes(optionId)
          ? current.filter((id) => id !== optionId)
          : [...current, optionId].slice(0, requiredSelections);
      } else {
        next = [optionId];
      }
      const updated = { ...answersRef.current };
      if (next.length > 0) updated[questionId] = next;
      else delete updated[questionId];
      answersRef.current = updated;
      setAnswers(updated);
      trackerRef.current?.markAnswered(questionId, next.length > 0);
      queueSync();
    },
    [queueSync],
  );

  const submit = useCallback(async () => {
    const current = attemptRef.current;
    if (!current || submittingRef.current) return;
    if (connectionRef.current === "offline") {
      setNotice("The connection is down. This examination cannot be submitted offline.");
      return;
    }
    submittingRef.current = true;
    setConfirmOpen(false);
    setPhase("submitting");
    const tracker = trackerRef.current;
    const idempotencyKey = idempotencyRef.current ?? newIdempotencyKey();
    idempotencyRef.current = idempotencyKey;
    const payload = {
      attemptId: current.attemptId,
      idempotencyKey,
      seq: seqRef.current,
      answers: toAnswerList(answersRef.current),
      timings: tracker ? tracker.snapshot() : [],
      clientReportedTotalMs: tracker ? tracker.totalActiveMs() : 0,
    };
    const response = await bridge().submit(payload);
    submittingRef.current = false;
    if (response.ok) {
      showResult(response.data as ResultView);
      return;
    }
    const info = errorInfo(response.data);
    if (response.status === 0) {
      setConnection("offline");
      setSynced(false);
      setPhase("exam");
      setNotice(
        "The submission was not received. Your answers stay on this computer; submit again with the same submission when the connection returns.",
      );
      return;
    }
    if (response.status === 409 && (info?.code === "deadline_passed" || info?.code === "attempt_submitted")) {
      await finishFromDetails(info?.details ?? {});
      return;
    }
    if (response.status === 409 && info?.code === "conflicting_submission") {
      const last = await bridge().lastResult();
      if (last.present && last.result?.ok) {
        showResult(last.result.data.result as ResultView);
        return;
      }
      setPhase("exam");
      setNotice("This attempt was already submitted and its result is no longer stored.");
      return;
    }
    if (response.status === 410) {
      setPhase("expired");
      return;
    }
    setPhase("exam");
    setNotice(info?.message ?? "The submission could not be processed. Submit again to retry.");
  }, [finishFromDetails, showResult]);

  const newExam = useCallback(() => {
    attemptRef.current = null;
    setAttempt(null);
    trackerRef.current = null;
    answersRef.current = {};
    setAnswers({});
    setResult(null);
    seqRef.current = 0;
    idempotencyRef.current = null;
    deadlineHandledRef.current = false;
    setNotice(null);
    setErrorText(null);
    setIndex(0);
    setPhase("welcome");
  }, []);

  if (phase === "boot") {
    return (
      <div className="app-shell">
        <div className="screen screen-center">
          <div className="callout">
            <p className="eyebrow">SWE201C</p>
            <h1>Verifying the examination service…</h1>
            <div className="spinner" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  const offlineMode = config?.offline === true;

  const statusBar = attempt ? (
    <StatusBar
      online={connection === "online"}
      synced={synced && connection === "online"}
      remaining={formatClock(remainingMs)}
      questionActive={formatClock(questionActiveMs)}
      position={`${index + 1} / ${attempt.questions.length}`}
      offlineMode={offlineMode}
    />
  ) : null;

  return (
    <div className="app-shell">
      {statusBar}

      {phase === "offline" ? (
        <Offline
          title={offlineState.title}
          message={offlineState.message}
          apiBaseUrl={config?.apiBaseUrl ?? ""}
          busy={busy}
          blocking={offlineState.blocking}
          onRetry={() => void boot()}
        />
      ) : null}

      {phase === "welcome" ? (
        <Welcome
          apiBaseUrl={config?.apiBaseUrl ?? ""}
          offline={offlineMode}
          eligibleQuestions={health?.exam.eligibleQuestions ?? 0}
          durationSeconds={attempt?.durationSeconds ?? 3600}
          onContinue={() => {
            setErrorText(null);
            setPhase("instructions");
          }}
          onRetry={() => void boot()}
        />
      ) : null}

      {phase === "instructions" ? (
        <Instructions
          busy={busy}
          offline={offlineMode}
          error={errorText}
          onStart={() => void startExam()}
          onBack={() => setPhase("welcome")}
        />
      ) : null}

      {phase === "exam" && attempt ? (
        <Exam
          attempt={attempt}
          answers={answers}
          offlineMode={offlineMode}
          index={index}
          remainingMs={remainingMs}
          questionActiveMs={questionActiveMs}
          online={connection === "online"}
          synced={synced}
          blocked={blocked}
          submitting={false}
          notice={notice}
          onSelect={choose}
          onNavigate={(nextIndex) => {
            if (connectionRef.current === "offline") return;
            setIndex(Math.max(0, Math.min(attempt.questions.length - 1, nextIndex)));
          }}
          onSubmit={() => setConfirmOpen(true)}
        />
      ) : null}

      {phase === "submitting" ? <Submitting /> : null}

      {phase === "result" && result ? (
        <Result
          result={result}
          offline={offlineMode}
          remainingMs={Math.max(0, Date.parse(result.expiresAt) - Date.now())}
          onRetrieve={() => void fetchResultById(result.resultId)}
          onNewExam={() => {
            void bridge().clearLastResult();
            newExam();
          }}
        />
      ) : null}

      {phase === "expired" ? (
        <Expired offline={offlineMode} onNewExam={newExam} onRetry={() => void loadPersistedResult()} />
      ) : null}

      {confirmOpen && attempt ? (
        <ConfirmSubmit
          answeredCount={Object.keys(answers).length}
          offline={offlineMode}
          unansweredCount={attempt.questions.length - Object.keys(answers).length}
          online={connection === "online"}
          onCancel={() => setConfirmOpen(false)}
          onConfirm={() => void submit()}
        />
      ) : null}
    </div>
  );
}
