export interface DashboardRequest {
  requestId: string;
  command: string;
  payload?: Record<string, unknown>;
}

export interface DashboardResponse {
  requestId: string;
  ok: boolean;
  data?: unknown;
  error?: string;
}

export function isDashboardRequest(value: unknown): value is DashboardRequest {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  const payload = candidate.payload;
  return (
    typeof candidate.requestId === "string" &&
    typeof candidate.command === "string" &&
    (payload === undefined ||
      (typeof payload === "object" &&
        payload !== null &&
        !Array.isArray(payload)))
  );
}
