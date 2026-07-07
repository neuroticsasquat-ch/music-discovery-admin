import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiFetch, ApiError, clearToken, getToken, setToken } from "./client";

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("token storage", () => {
  afterEach(() => clearToken());

  it("round-trips through localStorage", () => {
    expect(getToken()).toBeNull();
    setToken("abc123");
    expect(getToken()).toBe("abc123");
    clearToken();
    expect(getToken()).toBeNull();
  });
});

describe("apiFetch", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    clearToken();
  });

  it("attaches the bearer token when one is stored", async () => {
    setToken("my-token");
    vi.mocked(fetch).mockResolvedValue(jsonResponse(200, { ok: true }));

    await apiFetch("/account");

    const [, init] = vi.mocked(fetch).mock.calls[0];
    const headers = init!.headers as Record<string, string>;
    expect(headers.Authorization).toBe("Bearer my-token");
  });

  it("omits the Authorization header when auth: false", async () => {
    setToken("my-token");
    vi.mocked(fetch).mockResolvedValue(jsonResponse(200, { ok: true }));

    await apiFetch("/auth/jwt/login", { auth: false });

    const [, init] = vi.mocked(fetch).mock.calls[0];
    const headers = init!.headers as Record<string, string>;
    expect(headers.Authorization).toBeUndefined();
  });

  it("raises an ApiError using the {error} field on router failures", async () => {
    vi.mocked(fetch).mockResolvedValue(jsonResponse(404, { error: "not found" }));

    await expect(apiFetch("/feedback/123", { method: "DELETE" })).rejects.toMatchObject({
      status: 404,
      message: "not found",
    });
  });

  it("raises an ApiError using the {detail} field on fastapi-users failures", async () => {
    vi.mocked(fetch).mockResolvedValue(
      jsonResponse(400, { detail: "LOGIN_BAD_CREDENTIALS" }),
    );

    let caught: unknown;
    try {
      await apiFetch("/auth/jwt/login", { method: "POST", auth: false });
    } catch (err) {
      caught = err;
    }

    expect(caught).toBeInstanceOf(ApiError);
    expect((caught as ApiError).message).toBe("LOGIN_BAD_CREDENTIALS");
  });

  it("returns undefined for empty 204 responses instead of parsing JSON", async () => {
    vi.mocked(fetch).mockResolvedValue(new Response(null, { status: 204 }));

    await expect(apiFetch("/auth/jwt/logout", { method: "POST" })).resolves.toBeUndefined();
  });
});
