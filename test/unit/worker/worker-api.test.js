// @vitest-environment node
import { describe, expect, test } from "vitest";
import worker from "../../../worker/index.js";

const BASE_ORIGIN = "https://whitelist.guide";

const createMockEnv = (shouldFail = false) => {
  const queries = { items: [] };
  return {
    queries: queries.items,
    DB: {
      prepare: (sql) => ({
        bind: (...params) => ({
          run: async () => {
            if (shouldFail) throw new Error("D1 error");
            queries.items.push({ sql, params });
            return { success: true };
          },
        }),
      }),
    },
  };
};

const makeRequest = (path, init = {}) =>
  new Request(`${BASE_ORIGIN}${path}`, {
    method: init.method ?? "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: BASE_ORIGIN,
      "Sec-Fetch-Site": "same-origin",
      ...init.headers,
    },
    body: init.body,
  });

describe("worker API", () => {
  test("rejects unknown paths and non-POST methods", async () => {
    const env = createMockEnv();
    const notFound = await worker.fetch(
      new Request(`${BASE_ORIGIN}/api/unknown`),
      env,
    );
    expect(notFound.status).toBe(404);

    const methodNotAllowed = await worker.fetch(
      new Request(`${BASE_ORIGIN}/api/guide-report`, { method: "GET" }),
      env,
    );
    expect(methodNotAllowed.status).toBe(405);
    expect(methodNotAllowed.headers.get("Allow")).toBe("POST");
  });

  test("rejects cross-site requests and malformed payloads", async () => {
    const env = createMockEnv();

    const crossSite = await worker.fetch(
      makeRequest("/api/guide-report", {
        headers: { "Sec-Fetch-Site": "cross-site" },
        body: JSON.stringify({ slug: "gmail" }),
      }),
      env,
    );
    expect(crossSite.status).toBe(403);

    const wrongOrigin = await worker.fetch(
      makeRequest("/api/guide-report", {
        headers: { Origin: "https://evil.example" },
        body: JSON.stringify({ slug: "gmail" }),
      }),
      env,
    );
    expect(wrongOrigin.status).toBe(403);

    const wrongType = await worker.fetch(
      makeRequest("/api/guide-report", {
        headers: { "Content-Type": "text/plain" },
        body: "slug=gmail",
      }),
      env,
    );
    expect(wrongType.status).toBe(400);

    const badLengthHeader = await worker.fetch(
      makeRequest("/api/guide-report", {
        headers: { "Content-Length": "5000" },
        body: JSON.stringify({ slug: "gmail" }),
      }),
      env,
    );
    expect(badLengthHeader.status).toBe(400);

    const hugeBody = await worker.fetch(
      makeRequest("/api/guide-report", {
        body: JSON.stringify({ slug: "a".repeat(2500) }),
      }),
      env,
    );
    expect(hugeBody.status).toBe(400);

    const badJson = await worker.fetch(
      makeRequest("/api/guide-report", { body: "{bad" }),
      env,
    );
    expect(badJson.status).toBe(400);

    const nanLengthHeader = await worker.fetch(
      makeRequest("/api/guide-report", {
        headers: { "Content-Length": "abc" },
        body: JSON.stringify({ slug: "gmail" }),
      }),
      env,
    );
    expect(nanLengthHeader.status).toBe(400);

    const emptyBody = await worker.fetch(
      makeRequest("/api/guide-report", { body: "" }),
      env,
    );
    expect(emptyBody.status).toBe(400);

    const arrayBody = await worker.fetch(
      makeRequest("/api/guide-report", { body: "[1,2]" }),
      env,
    );
    expect(arrayBody.status).toBe(400);
  });

  test("validates and stores guide reports in D1", async () => {
    const env = createMockEnv();

    const badSlug = await worker.fetch(
      makeRequest("/api/guide-report", {
        body: JSON.stringify({ slug: "Bad Slug!" }),
      }),
      env,
    );
    expect(badSlug.status).toBe(400);

    const nonStringSlug = await worker.fetch(
      makeRequest("/api/guide-report", { body: JSON.stringify({ slug: 42 }) }),
      env,
    );
    expect(nonStringSlug.status).toBe(400);

    const ok = await worker.fetch(
      makeRequest("/api/guide-report", {
        body: JSON.stringify({ slug: "  Gmail  " }),
      }),
      env,
    );
    expect(ok.status).toBe(202);
    expect(await ok.json()).toEqual({ ok: true });
    expect(env.queries).toHaveLength(1);
    expect(env.queries[0].params).toEqual(["gmail"]);

    const failingEnv = createMockEnv(true);
    const dbFailure = await worker.fetch(
      makeRequest("/api/guide-report", {
        body: JSON.stringify({ slug: "gmail" }),
      }),
      failingEnv,
    );
    expect(dbFailure.status).toBe(500);
  });

  test("validates provider requests, discards honeypot spam, and writes sanitized D1 rows", async () => {
    const env = createMockEnv();

    const honeypot = await worker.fetch(
      makeRequest("/api/provider-request", {
        body: JSON.stringify({
          provider: "SpamMail",
          website: "http://spam.example",
        }),
      }),
      env,
    );
    expect(honeypot.status).toBe(202);
    expect(env.queries).toHaveLength(0);

    const tooShort = await worker.fetch(
      makeRequest("/api/provider-request", {
        body: JSON.stringify({ provider: "a" }),
      }),
      env,
    );
    expect(tooShort.status).toBe(400);

    const nonString = await worker.fetch(
      makeRequest("/api/provider-request", {
        body: JSON.stringify({ provider: 123 }),
      }),
      env,
    );
    expect(nonString.status).toBe(400);

    const ok = await worker.fetch(
      makeRequest("/api/provider-request", {
        body: JSON.stringify({
          provider: "  Fast\u0007mail\n  Pro  ",
          website: "",
        }),
      }),
      env,
    );
    expect(ok.status).toBe(202);
    expect(env.queries).toHaveLength(1);
    expect(env.queries[0].params).toEqual(["Fast mail Pro", "fast mail pro"]);

    const failingEnv = createMockEnv(true);
    const dbFailure = await worker.fetch(
      makeRequest("/api/provider-request", {
        body: JSON.stringify({ provider: "Fastmail", website: "" }),
      }),
      failingEnv,
    );
    expect(dbFailure.status).toBe(500);
  });
});
