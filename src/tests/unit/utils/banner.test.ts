// @vitest-environment node
vi.mock("node:fs", () => ({
  readFileSync: () => {
    throw new Error("ENOENT");
  },
}));

const API_URL = "http://localhost:4000";

const runBanner = async (): Promise<string> => {
  const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  vi.resetModules();
  await import("@/utils/banner");
  await vi.waitFor(() => expect(logSpy).toHaveBeenCalled());
  return String(logSpy.mock.calls[0][0]);
};

describe("startup banner", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("NEXT_PUBLIC_AUTH_URL", `${API_URL}/api/auth`);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    fetchMock.mockReset();
  });

  it("pings the /health endpoint of API_URL", async () => {
    vi.stubEnv("API_URL", API_URL);
    fetchMock.mockResolvedValue({ ok: true });

    const output = await runBanner();

    expect(fetchMock).toHaveBeenCalledWith(
      `${API_URL}/health`,
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    expect(output).toContain("Mode: Backend online");
  });

  it("reports an unreachable backend with its API_URL", async () => {
    vi.stubEnv("API_URL", API_URL);
    fetchMock.mockRejectedValue(new TypeError("fetch failed"));

    const output = await runBanner();

    expect(output).toContain(`Backend unreachable at ${API_URL}`);
  });

  it("skips the health check in standalone mode", async () => {
    vi.stubEnv("API_URL", "");

    const output = await runBanner();

    expect(fetchMock).not.toHaveBeenCalled();
    expect(output).toContain("Mode: Standalone");
  });
});
