// @vitest-environment node
import fs from "fs";
import path from "path";

import { GET } from "@/app/api/notifications/route";

const { headersMock } = vi.hoisted(() => ({ headersMock: vi.fn() }));

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({ headers: headersMock }));

const API_URL = "http://localhost:4000";

const backupNotifications = JSON.parse(
  fs.readFileSync(
    path.join(process.cwd(), "public", "backendBackup.json"),
    "utf-8",
  ),
).notifications;

describe("GET /api/notifications", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    headersMock.mockResolvedValue(new Headers({ cookie: "session=abc" }));
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    fetchMock.mockReset();
    headersMock.mockReset();
  });

  it("returns backup notifications in standalone mode", async () => {
    vi.stubEnv("API_URL", "");

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual(backupNotifications);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  describe("backend mode", () => {
    beforeEach(() => {
      vi.stubEnv("API_URL", API_URL);
    });

    it("returns notifications from the backend", async () => {
      fetchMock.mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue(backupNotifications),
      });

      const response = await GET();

      expect(fetchMock).toHaveBeenCalledWith(
        `${API_URL}/api/data/notifications`,
        expect.any(Object),
      );
      expect(response.status).toBe(200);
      await expect(response.json()).resolves.toEqual(backupNotifications);
    });

    it("returns an empty list when the backend responds with an error status", async () => {
      fetchMock.mockResolvedValue({ ok: false, status: 401, json: vi.fn() });

      const response = await GET();

      expect(response.status).toBe(200);
      await expect(response.json()).resolves.toEqual([]);
      expect(console.warn).toHaveBeenCalled();
    });

    it("returns an empty list on a network error", async () => {
      fetchMock.mockRejectedValue(new TypeError("fetch failed"));

      const response = await GET();

      expect(response.status).toBe(200);
      await expect(response.json()).resolves.toEqual([]);
    });

    it("returns an empty list when the request times out", async () => {
      fetchMock.mockRejectedValue(
        new DOMException(
          "The operation was aborted due to timeout",
          "TimeoutError",
        ),
      );

      const response = await GET();

      expect(response.status).toBe(200);
      await expect(response.json()).resolves.toEqual([]);
    });
  });
});
