// @vitest-environment node
import fs from "fs";
import path from "path";

import { getData } from "@/services/getData";

const { headersMock } = vi.hoisted(() => ({ headersMock: vi.fn() }));

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({ headers: headersMock }));

const API_URL = "http://localhost:4000";

const backupData = JSON.parse(
  fs.readFileSync(
    path.join(process.cwd(), "public", "backendBackup.json"),
    "utf-8",
  ),
);

const pageEndpoints = [
  ["homepage", "/api/data/homepage"],
  ["analytics", "/api/data/analytics"],
  ["orders", "/api/data/orders"],
  ["customers", "/api/data/customers"],
  ["products", "/api/data/products"],
  ["events", "/api/data/events"],
] as const;

describe("getData", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    headersMock.mockResolvedValue(new Headers({ cookie: "session=abc" }));
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    fetchMock.mockReset();
    headersMock.mockReset();
  });

  describe("standalone mode", () => {
    beforeEach(() => {
      vi.stubEnv("API_URL", "");
    });

    it.each(pageEndpoints)("returns backup data for %s", async (pageName) => {
      await expect(getData(pageName)).resolves.toEqual(backupData[pageName]);
    });

    it("does not read request headers or call the backend", async () => {
      await getData("orders");

      expect(headersMock).not.toHaveBeenCalled();
      expect(fetchMock).not.toHaveBeenCalled();
    });
  });

  describe("backend mode", () => {
    beforeEach(() => {
      vi.stubEnv("API_URL", API_URL);
    });

    it.each(pageEndpoints)(
      "requests %s from %s",
      async (pageName, endpoint) => {
        fetchMock.mockResolvedValue({
          ok: true,
          status: 200,
          json: vi.fn().mockResolvedValue(backupData[pageName]),
        });

        await expect(getData(pageName)).resolves.toEqual(backupData[pageName]);
        expect(fetchMock).toHaveBeenCalledWith(
          `${API_URL}${endpoint}`,
          expect.any(Object),
        );
      },
    );

    it("forwards the cookie without caching and with a timeout signal", async () => {
      fetchMock.mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue([]),
      });

      await getData("orders");

      const [, options] = fetchMock.mock.calls[0];
      expect(options.headers.cookie).toBe("session=abc");
      expect(options.cache).toBe("no-store");
      expect(options.signal).toBeInstanceOf(AbortSignal);
    });

    it("throws when the backend responds with an error status", async () => {
      fetchMock.mockResolvedValue({
        ok: false,
        status: 500,
        json: vi.fn(),
      });

      await expect(getData("orders")).rejects.toThrow(
        "Request to /api/data/orders failed: 500",
      );
    });
  });
});
