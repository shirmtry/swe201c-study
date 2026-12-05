import type { ClientAttempt, ExamResult, HeartbeatResponse, ResultRetrieval, SyncResponse } from "../../../shared/protocol";

export interface DesktopConfig {
  apiBaseUrl: string;
  heartbeatIntervalMs: number;
  configError: string | null;
  appVersion: string;
  isDevelopment: boolean;
  /** True when the renderer is backed by the bundled offline engine. */
  offline?: boolean;
}

export type ApiResult<T = unknown> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; networkError: string; data?: unknown };

export interface ResumeResult {
  present: boolean;
  offline?: boolean;
  attempt?: ClientAttempt;
  state?: HeartbeatResponse;
  finalized?: boolean;
  details?: Record<string, unknown> | null;
}

export interface LastResult {
  present: boolean;
  expired?: boolean;
  result?: ApiResult<ResultRetrieval>;
}

export interface DwpBridge {
  getConfig(): Promise<DesktopConfig>;
  getIdentity(): Promise<{ clientId: string }>;
  health(): Promise<ApiResult<{ status: string; serverTime: string; storage: { configured: boolean; reachable: boolean }; exam: { enabled: boolean; requiredQuestions: number; eligibleQuestions: number } }>>;
  start(): Promise<ApiResult<ClientAttempt>>;
  heartbeat(attemptId: string): Promise<ApiResult<HeartbeatResponse>>;
  sync(payload: {
    attemptId: string;
    seq: number;
    answers: { questionId: string; selectedOptionIds: string[] }[];
    timings: unknown[];
  }): Promise<ApiResult<SyncResponse>>;
  submit(payload: {
    attemptId: string;
    idempotencyKey: string;
    seq: number;
    answers: { questionId: string; selectedOptionIds: string[] }[];
    timings: unknown[];
    clientReportedTotalMs: number;
  }): Promise<ApiResult<ExamResult>>;
  result(resultId: string): Promise<ApiResult<ResultRetrieval>>;
  resume(): Promise<ResumeResult>;
  lastResult(): Promise<LastResult>;
  clearLastResult(): Promise<{ ok: boolean }>;
  persist(payload: {
    attemptId: string;
    answers: { questionId: string; selectedOptionIds: string[] }[];
    timings: unknown[];
    idempotencyKey: string;
  }): Promise<{ ok: boolean }>;
}

declare global {
  interface Window {
    dwp: DwpBridge;
  }
}

export function bridge(): DwpBridge {
  if (typeof window === "undefined" || !window.dwp) {
    throw new Error("The secure desktop bridge is unavailable.");
  }
  return window.dwp;
}

export function errorInfo(data: unknown): { code: string; message: string; details?: Record<string, unknown> } | null {
  if (!data || typeof data !== "object") return null;
  const error = (data as { error?: { code?: unknown; message?: unknown; details?: unknown } }).error;
  if (!error || typeof error.code !== "string") return null;
  return {
    code: error.code,
    message: typeof error.message === "string" ? error.message : "The examination service rejected the request.",
    ...(error.details && typeof error.details === "object" ? { details: error.details as Record<string, unknown> } : {}),
  };
}
