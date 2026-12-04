/**
 * One-tap visual confirmation for reporting an outdated guide,
 * persisting anonymous slug counts to POST /api/guide-report.
 */
import { trackEvent } from "#public/utils/analytics.js";
import { postJson } from "#public/utils/api.js";
import { bindCustomCommand } from "#public/utils/command.js";

export const initGuideFeedback = () => {
  if (!document.querySelector("[data-guide-feedback]")) return;

  const markGuideReported = (button, callout) => {
    if (
      !button ||
      !callout ||
      button.getAttribute("aria-disabled") === "true"
    ) {
      return;
    }
    button.setAttribute("aria-disabled", "true");
    button.textContent = "✓ Reported";
    callout.classList.remove("callout--info");
    callout.classList.add("callout--success");
    callout.setAttribute("data-reported", "true");
    const status = callout.querySelector("[data-guide-feedback-status]");
    if (status) {
      status.textContent =
        "Thanks for letting us know — this guide has been flagged for review.";
    }
    const slug = window.location.pathname.replace(/^\/+|\/+$/g, "");
    if (slug) {
      postJson("/api/guide-report", { slug });
      trackEvent("guide_report", { guide_slug: slug });
    }
  };

  bindCustomCommand("--report-guide", markGuideReported);
};
