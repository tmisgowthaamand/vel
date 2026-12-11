const rawApiUrl = import.meta.env.VITE_API_URL as string | undefined;

export const API_BASE_URL = rawApiUrl ? rawApiUrl.replace(/\/+$/, "") : "";

export function hasApiUrl(): boolean {
  return API_BASE_URL.length > 0;
}

export async function apiPost<TResponse>(path: string, body: unknown): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload?.success === false) {
    throw new Error(payload?.message || payload?.error || `Request failed (${response.status})`);
  }

  return payload as TResponse;
}
