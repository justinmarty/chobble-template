/**
 * Client-side ?sender= URL parameter validation, link propagation,
 * placeholder replacement, and accessible click-to-copy badges.
 */
import { trackEvent } from "#public/utils/analytics.js";
import { bindCustomCommand } from "#public/utils/command.js";
import { createElement } from "#public/utils/dom.js";

const MAX_SENDER_LENGTH = 254;
const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
const DOMAIN_PATTERN =
  /^\*?@?[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

let lastCopyMessage = null;
const copyTimers = new WeakMap();

const reportCopy = (button, ok) => {
  const tip = button.nextElementSibling;
  if (!tip) return;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");
  const raw = ok ? "Copied" : "Copy failed";
  const message = raw === lastCopyMessage ? `${raw}\u00A0` : raw;
  lastCopyMessage = message;
  tip.textContent = "";
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");
  requestAnimationFrame(() => {
    tip.textContent = message;
  });
  copyTimers.set(
    button,
    setTimeout(() => {
      button.removeAttribute("data-copied");
      button.removeAttribute("data-failed");
      tip.textContent = "";
    }, 2000),
  );
};

const copyTargetText = async (button, target) => {
  const text = target?.textContent?.trim();
  if (!text || !navigator.clipboard?.writeText) {
    reportCopy(button, false);
    trackEvent("copy_sender", { copy_ok: false });
    return;
  }
  const settled = await Promise.allSettled([
    navigator.clipboard.writeText(text),
  ]);
  const ok = settled[0].status === "fulfilled";
  reportCopy(button, ok);
  trackEvent("copy_sender", { copy_ok: ok });
};

export const initSenderParam = () => {
  const validateSender = (raw) => {
    const trimmed = typeof raw === "string" ? raw.trim() : "";
    const valid =
      trimmed.length > 0 &&
      trimmed.length <= MAX_SENDER_LENGTH &&
      (EMAIL_PATTERN.test(trimmed) || DOMAIN_PATTERN.test(trimmed));
    return valid ? trimmed : null;
  };

  const rewriteLink = (link, sender) => {
    const rawHref = link.getAttribute("href");
    const isCandidate =
      Boolean(rawHref) &&
      !rawHref.startsWith("#") &&
      URL.canParse(rawHref, window.location.href);
    if (!isCandidate) return;
    const url = new URL(rawHref, window.location.href);
    const sameOrigin = url.origin === window.location.origin;
    if (!sameOrigin || url.searchParams.has("sender")) return;
    url.searchParams.set("sender", sender);
    link.setAttribute("href", `${url.pathname}${url.search}${url.hash}`);
  };

  const propagateSenderToLinks = (sender) => {
    for (const link of document.querySelectorAll("main a[href]")) {
      rewriteLink(link, sender);
    }
  };

  const buildSenderChip = (sender, index) => {
    const valueId = `sender-value-${index}`;
    const chip = createElement("span", "sender-chip");
    const code = createElement("code", "sender-chip__address");
    code.id = valueId;
    code.textContent = sender;

    const copyWrap = createElement("span", "sender-copy");
    const button = createElement("button", "sender-chip__copy");
    button.type = "button";
    button.setAttribute("command", "--copy");
    button.setAttribute("commandfor", valueId);
    button.setAttribute("aria-label", `Copy ${sender}`);
    button.textContent = "Copy";

    const tip = createElement("span", "sender-chip__tip");
    tip.setAttribute("role", "status");

    copyWrap.replaceChildren(button, tip);
    chip.replaceChildren(code, copyWrap);
    return chip;
  };

  const rawSender = new URLSearchParams(window.location.search).get("sender");
  const sender = validateSender(rawSender);
  if (!sender) return;

  bindCustomCommand("--copy", copyTargetText);
  propagateSenderToLinks(sender);

  const placeholders = document.querySelectorAll("[data-sender-placeholder]");
  for (const [index, el] of [...placeholders].entries()) {
    el.replaceChildren(buildSenderChip(sender, index));
  }

  const banner = document.querySelector("[data-sender-banner]");
  const bannerValue = banner?.querySelector("[data-sender-banner-value]");
  if (banner && bannerValue) {
    bannerValue.textContent = sender;
    banner.hidden = false;
  }
};
