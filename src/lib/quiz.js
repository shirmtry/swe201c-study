import { useCallback, useEffect, useMemo, useState } from 'react';

const QUIZ_KEY = 'swe201c:quiz';

function readAll() {
  try {
    const raw = JSON.parse(localStorage.getItem(QUIZ_KEY) || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

function writeAll(map) {
  try {
    localStorage.setItem(QUIZ_KEY, JSON.stringify(map));
  } catch {
    /* ignore storage errors (private mode / quota) */
  }
}

export function makeSession() {
  return { startedAt: new Date().toISOString(), answers: {}, starts: {} };
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.round(seconds || 0));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}

export function questionSeconds(session, number, now = Date.now()) {
  const entry = session?.answers?.[number];
  if (entry) return entry.seconds || 0;
  const startedAt = session?.starts?.[number];
  if (!startedAt) return 0;
  return Math.max(0, Math.round((now - startedAt) / 1000));
}

export function useQuizSession(slug, active) {
  const [all, setAll] = useState(readAll);
  const [now, setNow] = useState(() => Date.now());
  const session = all[slug] || null;

  const update = useCallback(
    (fn) => {
      setAll((prev) => {
        const next = { ...prev };
        const current = { ...(next[slug] || makeSession()) };
        current.answers = { ...(current.answers || {}) };
        current.starts = { ...(current.starts || {}) };
        fn(current);
        next[slug] = current;
        writeAll(next);
        return next;
      });
    },
    [slug],
  );

  const ensure = useCallback(() => {
    update((s) => {
      if (!s.startedAt) Object.assign(s, makeSession());
    });
  }, [update]);

  const startQuestion = useCallback(
    (number) => {
      update((s) => {
        if (s.answers[number] || s.starts[number]) return;
        s.starts[number] = Date.now();
      });
    },
    [update],
  );

  const answerQuestion = useCallback(
    (number, selected) => {
      update((s) => {
        if (s.answers[number]) return;
        const startedAt = s.starts[number] || Date.now();
        s.answers[number] = {
          selected,
          seconds: Math.max(0, Math.round((Date.now() - startedAt) / 1000)),
          at: new Date().toISOString(),
        };
      });
    },
    [update],
  );

  const undoAnswer = useCallback(
    (number) => {
      update((s) => {
        delete s.answers[number];
        delete s.starts[number];
      });
    },
    [update],
  );

  const resetSession = useCallback(() => {
    update((s) => Object.assign(s, makeSession()));
  }, [update]);

  const pending = useMemo(() => {
    if (!session) return false;
    const answers = session.answers || {};
    return Object.keys(session.starts || {}).some((n) => !answers[n]);
  }, [session]);

  useEffect(() => {
    if (!active || !pending) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [active, pending]);

  return { session, now, ensure, startQuestion, answerQuestion, undoAnswer, resetSession };
}

export function summarize(exam, session, now = Date.now()) {
  const total = exam.questions.length;
  const list = exam.questions.map((q) => {
    const entry = session?.answers?.[q.number] || null;
    return {
      q,
      entry,
      seconds: entry ? entry.seconds || 0 : questionSeconds(session, q.number, now),
      isCorrect: Boolean(entry) && entry.selected === q.correctAnswer,
    };
  });
  const answeredList = list.filter((r) => r.entry);
  const correct = answeredList.filter((r) => r.isCorrect).length;
  const totalSeconds = answeredList.reduce((sum, r) => sum + r.seconds, 0);
  const startedAt = session?.startedAt ? new Date(session.startedAt).getTime() : null;
  return {
    total,
    list,
    answered: answeredList.length,
    correct,
    incorrect: answeredList.length - correct,
    percentCorrect: answeredList.length ? Math.round((correct / answeredList.length) * 100) : 0,
    percentOfExam: total ? Math.round((correct / total) * 100) : 0,
    totalSeconds,
    averageSeconds: answeredList.length ? Math.round(totalSeconds / answeredList.length) : 0,
    durationSeconds: startedAt ? Math.max(0, Math.round((now - startedAt) / 1000)) : 0,
  };
}

export function buildSessionFile(exam, session, now = Date.now()) {
  const summary = summarize(exam, session, now);
  const questions = summary.list.map(({ q, entry, seconds, isCorrect }) => ({
    number: q.number,
    question: String(q.content || '').replace(/\s+/g, ' ').trim(),
    options: (q.options || []).map((o) => `${o.label}. ${o.text}`),
    selected: entry?.selected ?? null,
    correctAnswer: q.correctAnswer ?? null,
    result: entry ? (isCorrect ? 'correct' : 'wrong') : 'unanswered',
    seconds,
    answeredAt: entry?.at ?? null,
  }));

  return {
    app: 'SWE201C Study',
    exportedAt: new Date().toISOString(),
    exam: {
      slug: exam.slug,
      title: exam.title,
      group: exam.group,
      totalQuestions: summary.total,
    },
    session: {
      startedAt: session?.startedAt ?? null,
      durationSeconds: summary.durationSeconds,
      totalQuestions: summary.total,
      answered: summary.answered,
      correct: summary.correct,
      incorrect: summary.incorrect,
      percentCorrect: summary.percentCorrect,
      percentOfExam: summary.percentOfExam,
      answeredSeconds: summary.totalSeconds,
      averageSeconds: summary.averageSeconds,
    },
    questions,
  };
}

export function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
