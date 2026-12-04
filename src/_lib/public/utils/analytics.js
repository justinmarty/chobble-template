/**
 * Lightweight, PII-free Google Analytics 4 custom event helper.
 *
 * @param {string} eventName
 * @param {Record<string, string | boolean | number>} [params]
 */
export const trackEvent = (eventName, params = {}) => {
  const gtag = /** @type {{ gtag?: (...args: unknown[]) => void }} */ (window)
    .gtag;
  if (typeof gtag !== "function") return;
  gtag("event", eventName, params);
};
