import "server-only";

import { headers } from "next/headers";

const REQUEST_TIMEOUT_MS = 10_000;

/**
 * Server-side GET request to the backend REST API.
 * Forwards the session cookie and throws on any non-2xx response.
 */
export const apiFetch = async <T>(endpoint: string): Promise<T> => {
  const headersList = await headers();
  const cookie = headersList.get("cookie") || "";

  const response = await fetch(`${process.env.API_URL}${endpoint}`, {
    headers: { cookie, accept: "application/json" },
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Request to ${endpoint} failed: ${response.status}`);
  }

  return (await response.json()) as T;
};
