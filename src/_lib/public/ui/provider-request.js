/**
 * Single-line email provider request form with post-interaction validation
 * and one-tap visual confirmation, persisted to POST /api/provider-request.
 */
import { trackEvent } from "#public/utils/analytics.js";
import { postJson } from "#public/utils/api.js";

export const initProviderRequest = () => {
  const form = document.querySelector("[data-provider-request]");
  const input = form?.querySelector("[data-provider-request-input]");
  if (!(form && input)) return;

  const describeValidity = () => {
    if (input.validity.valueMissing || input.validity.patternMismatch) {
      return "Please enter your email provider's name or domain.";
    }
    if (input.validity.tooShort) {
      return "Please enter at least 2 characters.";
    }
    return "Please enter a valid provider name or domain.";
  };

  const setDescribedBy = (errorId, invalid) => {
    const hintId = input.dataset.hint;
    const parts = [hintId, invalid ? errorId : null].filter(Boolean);
    if (parts.length > 0) {
      input.setAttribute("aria-describedby", parts.join(" "));
    }
  };

  const syncValidation = (touched) => {
    const errorId = input.dataset.error;
    const errorEl = errorId ? document.getElementById(errorId) : null;
    if (!errorEl) return;
    const invalid = touched && !input.checkValidity();
    errorEl.textContent = invalid ? describeValidity() : "";
    input.classList.toggle("user-invalid-fallback", invalid);
    input.setAttribute("aria-invalid", String(invalid));
    setDescribedBy(errorEl.id, invalid);
  };

  const markSubmitted = (provider) => {
    const button = form.querySelector("[data-provider-request-submit]");
    const status = form.querySelector("[data-provider-request-status]");
    input.readOnly = true;
    button?.setAttribute("aria-disabled", "true");
    if (button) button.textContent = "✓ Submitted";
    if (status) {
      status.textContent = `Thanks! We saved "${provider}" for review.`;
    }
    form.setAttribute("data-submitted", "true");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const button = form.querySelector("[data-provider-request-submit]");
    if (button?.getAttribute("aria-disabled") === "true") return;
    if (!input.checkValidity()) {
      syncValidation(true);
      input.focus();
      return;
    }
    const provider = input.value.trim();
    const trap = form.querySelector('[name="website"]');
    const website = trap instanceof HTMLInputElement ? trap.value.trim() : "";
    syncValidation(false);
    markSubmitted(provider);
    postJson("/api/provider-request", { provider, website });
    trackEvent("provider_request");
  };

  input.addEventListener("blur", () => syncValidation(true));
  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") {
      syncValidation(true);
    }
  });
  form.addEventListener("submit", handleSubmit);
};
