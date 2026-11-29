/**
 * Fire-and-forget JSON POST helper for progressive-enhancement forms and
 * feedback widgets; failures settle cleanly without blocking UI confirmation.
 *
 * @param {string} endpoint
 * @param {Record<string, string>} payload
 */
export const postJson = (endpoint, payload) => {
  if (typeof globalThis.fetch !== "function") return;
  Promise.allSettled([
    globalThis.fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  ]);
};
