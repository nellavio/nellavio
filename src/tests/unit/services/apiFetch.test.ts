// @vitest-environment node
import { apiFetch } from "@/services/apiFetch";

const { headersMock } = vi.hoisted(() => ({ headersMock: vi.fn() }));

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({ headers: headersMock }));

const API_URL = "http://localhost:4000";

const mockResponse = (
  body: unknown,
  init: { ok?: boolean; status?: number } = {},
) => ({
  ok: init.ok ?? true,
  status: init.status ?? 200,
  json: vi.fn().mockResolvedValue(body),
});

describe("apiFetch", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubEnv("API_URL", API_URL);
    vi.stubGlobal("fetch", fetchMock);
    headersMock.mockResolvedValue(new Headers({ cookie: "session=abc" }));
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    fetchMock.mockReset();
    headersMock.mockReset();
  });

  it("requests the endpoint on the configured API_URL", async () => {
    fetchMock.mockResolvedValue(mockResponse([]));

    await apiFetch("/api/data/orders");

    expect(fetchMock).toHaveBeenCalledWith(
      `${API_URL}/api/data/orders`,
      expect.any(Object),
    );
  });

  it("forwards the session cookie and asks for JSON", async () => {
    fetchMock.mockResolvedValue(mockResponse([]));

    await apiFetch("/api/data/orders");

    const [, options] = fetchMock.mock.calls[0];
    expect(options.headers).toEqual({
      cookie: "session=abc",
      accept: "application/json",
    });
  });

  it("sends an empty cookie when the request has none", async () => {
    headersMock.mockResolvedValue(new Headers());
    fetchMock.mockResolvedValue(mockResponse([]));

    await apiFetch("/api/data/orders");

    const [, options] = fetchMock.mock.calls[0];
    expect(options.headers.cookie).toBe("");
  });

  it("disables caching and refuses redirects", async () => {
    fetchMock.mockResolvedValue(mockResponse([]));

    await apiFetch("/api/data/orders");

    const [, options] = fetchMock.mock.calls[0];
    expect(options.cache).toBe("no-store");
    expect(options.redirect).toBe("error");
  });

  it("aborts the request after 10 seconds", async () => {
    const signal = new AbortController().signal;
    const timeoutSpy = vi.spyOn(AbortSignal, "timeout").mockReturnValue(signal);
    fetchMock.mockResolvedValue(mockResponse([]));

    await apiFetch("/api/data/orders");

    expect(timeoutSpy).toHaveBeenCalledWith(10_000);
    const [, options] = fetchMock.mock.calls[0];
    expect(options.signal).toBe(signal);
  });

  it("returns the parsed JSON body", async () => {
    const body = [{ orderId: 1 }];
    fetchMock.mockResolvedValue(mockResponse(body));

    await expect(apiFetch("/api/data/orders")).resolves.toEqual(body);
  });

  it("throws when the response is not ok", async () => {
    fetchMock.mockResolvedValue(mockResponse(null, { ok: false, status: 401 }));

    await expect(apiFetch("/api/data/orders")).rejects.toThrow(
      "Request to /api/data/orders failed: 401",
    );
  });

  it("propagates network errors", async () => {
    fetchMock.mockRejectedValue(new TypeError("fetch failed"));

    await expect(apiFetch("/api/data/orders")).rejects.toThrow("fetch failed");
  });
});
