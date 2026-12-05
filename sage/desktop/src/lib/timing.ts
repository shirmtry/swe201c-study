import type { QuestionTiming } from "../../../shared/protocol";

interface Record {
  questionId: string;
  firstViewedAt: number | null;
  lastViewedAt: number | null;
  totalActiveTimeMs: number;
  visitCount: number;
  answeredAt: number | null;
  isAnswered: boolean;
}

/**
 * Per-question active timing.
 *
 * Uses performance.now() for monotonic durations and wall-clock Date for the
 * event timestamps reported to the server. Time accrues only while the exam is
 * visible, the window is focused, and the question is on screen; navigation and
 * blur stop the current timer so revisits accumulate without double counting.
 *
 * These client measurements are analytics: the server clock and deadline remain
 * authoritative.
 */
export class TimingTracker {
  private records = new Map<string, Record>();
  private current: string | null = null;
  private running = false;
  private lastTick = performance.now();

  constructor(initial: QuestionTiming[] = []) {
    for (const timing of initial) {
      const first = timing.firstViewedAt === null ? null : Date.parse(timing.firstViewedAt);
      const last = timing.lastViewedAt === null ? null : Date.parse(timing.lastViewedAt);
      const answered = timing.answeredAt === null ? null : Date.parse(timing.answeredAt);
      this.records.set(timing.questionId, {
        questionId: timing.questionId,
        firstViewedAt: Number.isFinite(first) ? first : null,
        lastViewedAt: Number.isFinite(last) ? last : null,
        totalActiveTimeMs: Math.max(0, Math.round(timing.totalActiveTimeMs)),
        visitCount: Math.max(0, Math.round(timing.visitCount)),
        answeredAt: Number.isFinite(answered) ? answered : null,
        isAnswered: Boolean(timing.isAnswered),
      });
    }
  }

  private flush(): void {
    const now = performance.now();
    const delta = now - this.lastTick;
    this.lastTick = now;
    if (!this.running || !this.current || delta <= 0) return;
    const record = this.records.get(this.current);
    if (record) record.totalActiveTimeMs += delta;
  }

  setPaused(paused: boolean): void {
    if (this.running === !paused) return;
    this.flush();
    this.running = !paused;
  }

  setQuestion(questionId: string | null): void {
    if (this.current === questionId) return;
    this.flush();
    this.current = questionId;
    if (!questionId) return;
    const now = Date.now();
    const existing = this.records.get(questionId);
    if (existing) {
      existing.visitCount += 1;
      existing.lastViewedAt = now;
      if (existing.firstViewedAt === null) existing.firstViewedAt = now;
    } else {
      this.records.set(questionId, {
        questionId,
        firstViewedAt: now,
        lastViewedAt: now,
        totalActiveTimeMs: 0,
        visitCount: 1,
        answeredAt: null,
        isAnswered: false,
      });
    }
  }

  markAnswered(questionId: string, answered: boolean): void {
    const record = this.records.get(questionId);
    if (!record) return;
    record.isAnswered = answered;
    record.answeredAt = answered ? Date.now() : null;
  }

  activeMsFor(questionId: string): number {
    this.flush();
    const record = this.records.get(questionId);
    return record ? Math.round(record.totalActiveTimeMs) : 0;
  }

  snapshot(): QuestionTiming[] {
    this.flush();
    return [...this.records.values()].map((record) => ({
      questionId: record.questionId,
      firstViewedAt: record.firstViewedAt === null ? null : new Date(record.firstViewedAt).toISOString(),
      lastViewedAt: record.lastViewedAt === null ? null : new Date(record.lastViewedAt).toISOString(),
      totalActiveTimeMs: Math.max(0, Math.round(record.totalActiveTimeMs)),
      visitCount: record.visitCount,
      answeredAt: record.answeredAt === null ? null : new Date(record.answeredAt).toISOString(),
      isAnswered: record.isAnswered,
    }));
  }

  totalActiveMs(): number {
    this.flush();
    let total = 0;
    for (const record of this.records.values()) total += record.totalActiveTimeMs;
    return Math.round(total);
  }
}
