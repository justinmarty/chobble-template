import { afterEach, describe, expect, test, vi } from "vitest";
import { initGuideFeedback } from "#public/ui/guide-feedback.js";
import { initProviderFilter } from "#public/ui/provider-filter.js";
import { initProviderRequest } from "#public/ui/provider-request.js";
import { initSenderParam } from "#public/ui/sender-param.js";
import { trackEvent } from "#public/utils/analytics.js";
import { bindCustomCommand } from "#public/utils/command.js";

const GUIDE_HTML = `
  <main class="design-system">
    <aside class="sender-banner" data-sender-banner hidden aria-label="Customized sender notice">
      <p class="sender-banner__text">These guides have been customized for <code class="sender-chip__address" data-sender-banner-value></code> for your convenience.</p>
    </aside>
    <p>Enter <strong data-sender-placeholder>the sender email address</strong> below.</p>
    <a id="internal-link" href="/outlook/">Outlook</a>
    <a id="already-set-link" href="/gmail/?sender=sender@domain.com">Example</a>
    <a id="hash-link" href="#filter">Jump</a>
    <a id="external-link" href="https://example.org/">External</a>
  </main>
`;

const DIRECTORY_HTML = `
  <main class="design-system">
    <search class="provider-filter" data-provider-filter>
      <label for="provider-filter-input">Find your email service or domain</label>
      <input type="search" id="provider-filter-input">
      <p class="provider-filter__status" data-provider-filter-status role="status" aria-live="polite"></p>
      <p class="provider-filter__empty" data-provider-filter-empty hidden>No match</p>
    </search>
    <ul class="items">
      <li><h3><a href="/gmail/">Gmail Email</a></h3></li>
      <li><h3><a href="/outlook/">Outlook (Live Mail, Hotmail)</a></h3></li>
      <li><h3><a href="/yahoo/">Yahoo mail</a></h3></li>
    </ul>
  </main>
`;

const FEEDBACK_HTML = `
  <main class="design-system">
    <aside class="callout callout--info guide-feedback" id="guide-feedback-callout" data-guide-feedback>
      <div class="callout__content prose">
        <strong class="callout__title">Did this guide work for you?</strong>
        <div class="guide-feedback__actions">
          <button type="button" class="btn btn--secondary btn--sm guide-feedback__btn" command="--report-guide" commandfor="guide-feedback-callout" data-guide-report-btn>Report outdated guide</button>
        </div>
        <p class="guide-feedback__status" role="status" data-guide-feedback-status></p>
      </div>
    </aside>
  </main>
`;

const REQUEST_HTML = `
  <main class="design-system">
    <form class="provider-request" data-provider-request novalidate>
      <label class="provider-request__label" for="provider-request-input">What email provider or domain do you use?</label>
      <p class="provider-request__hint" id="provider-request-hint">Enter the service name or domain.</p>
      <div class="provider-request__hp" aria-hidden="true">
        <input id="provider-request-website" name="website" type="text" tabindex="-1" autocomplete="off">
      </div>
      <div class="provider-request__row">
        <input
          id="provider-request-input"
          name="provider"
          type="text"
          class="provider-request__input"
          required
          minlength="2"
          maxlength="120"
          pattern=".*\\S.*"
          aria-invalid="false"
          aria-describedby="provider-request-hint"
          data-hint="provider-request-hint"
          data-error="provider-request-error"
          data-provider-request-input
        >
        <button type="submit" class="provider-request__btn" data-provider-request-submit>Submit provider</button>
      </div>
      <p class="provider-request__error" id="provider-request-error"></p>
      <p class="provider-request__status" role="status" data-provider-request-status></p>
    </form>
  </main>
`;

const setPathAndQuery = (pathWithQuery) => {
  window.history.replaceState(null, "", pathWithQuery);
};

const stubOkFetch = () => {
  const fetchMock = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  delete window.CommandEvent;
  delete window.gtag;
  document.body.innerHTML = "";
  setPathAndQuery("/");
});

describe("bindCustomCommand", () => {
  test("supports native CommandEvent, click filtering, and duplicate bind guard", () => {
    window.CommandEvent = class CommandEvent extends Event {};
    const onNative = vi.fn();
    bindCustomCommand("--native-action", onNative);
    bindCustomCommand("--native-action", onNative);

    const nativeEvt = new window.CommandEvent("command");
    nativeEvt.command = "--other";
    nativeEvt.source = document.createElement("button");
    document.dispatchEvent(nativeEvt);
    expect(onNative).not.toHaveBeenCalled();

    nativeEvt.command = "--native-action";
    document.dispatchEvent(nativeEvt);
    expect(onNative).toHaveBeenCalledTimes(1);

    delete window.CommandEvent;
    const onFallback = vi.fn();
    bindCustomCommand("--fallback-action", onFallback);

    const span = document.createElement("span");
    document.body.appendChild(span);
    span.click();
    expect(onFallback).not.toHaveBeenCalled();

    const btn = document.createElement("button");
    btn.setAttribute("command", "--fallback-action");
    document.body.appendChild(btn);
    btn.addEventListener("click", (e) => e.preventDefault(), { once: true });
    btn.click();
    expect(onFallback).not.toHaveBeenCalled();
  });
});

describe("initSenderParam", () => {
  test("no-ops when ?sender= is absent", () => {
    document.body.innerHTML = GUIDE_HTML;
    setPathAndQuery("/");
    initSenderParam();
    expect(document.querySelector("[data-sender-banner]").hidden).toBe(true);
  });

  test("replaces placeholders, reveals banner, and propagates valid sender to internal links", () => {
    document.body.innerHTML = GUIDE_HTML;
    setPathAndQuery("/?sender=news@example.com");

    initSenderParam();

    const banner = document.querySelector("[data-sender-banner]");
    expect(banner.hidden).toBe(false);
    expect(banner.querySelector("[data-copy-sender]")).toBeNull();
    expect(
      document.querySelector("[data-sender-banner-value]").textContent,
    ).toBe("news@example.com");

    const chipCode = document.querySelector(
      "[data-sender-placeholder] .sender-chip__address",
    );
    expect(chipCode.textContent).toBe("news@example.com");
    expect(
      document
        .querySelector("[data-sender-placeholder] .sender-chip__copy")
        .getAttribute("aria-label"),
    ).toBe("Copy news@example.com");

    expect(document.getElementById("internal-link").getAttribute("href")).toBe(
      "/outlook/?sender=news%40example.com",
    );
    expect(
      document.getElementById("already-set-link").getAttribute("href"),
    ).toBe("/gmail/?sender=sender@domain.com");
    expect(document.getElementById("hash-link").getAttribute("href")).toBe(
      "#filter",
    );
    expect(document.getElementById("external-link").getAttribute("href")).toBe(
      "https://example.org/",
    );
  });

  test("accepts domain-only and wildcard safe-sender values", () => {
    document.body.innerHTML = GUIDE_HTML;
    setPathAndQuery("/?sender=*@example.com");

    initSenderParam();

    expect(
      document.querySelector("[data-sender-banner-value]").textContent,
    ).toBe("*@example.com");
  });

  test("rejects XSS or phishing text and preserves default fallback text", () => {
    document.body.innerHTML = GUIDE_HTML;
    setPathAndQuery("/?sender=%3Cscript%3Ealert(1)%3C/script%3E");

    initSenderParam();

    expect(document.querySelector("[data-sender-banner]").hidden).toBe(true);
    expect(
      document.querySelector("[data-sender-placeholder]").textContent,
    ).toBe("the sender email address");
    expect(document.getElementById("internal-link").getAttribute("href")).toBe(
      "/outlook/",
    );
  });

  test("handles clipboard copy success, repeat toggle, timer reset, failure, and missing tip", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.stubGlobal("requestAnimationFrame", (cb) => cb());
    const gtagMock = vi.fn();
    window.gtag = gtagMock;
    const writeText = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("denied"));
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    document.body.innerHTML = GUIDE_HTML;
    setPathAndQuery("/?sender=team@example.com");

    initSenderParam();
    const copyBtn = document.querySelector(
      "[data-sender-placeholder] .sender-chip__copy",
    );
    const tip = copyBtn.nextElementSibling;

    copyBtn.click();
    await vi.waitFor(() => {
      expect(writeText).toHaveBeenCalledWith("team@example.com");
      expect(tip.textContent).toBe("Copied");
    });
    expect(gtagMock).toHaveBeenCalledWith("event", "copy_sender", {
      copy_ok: true,
    });

    copyBtn.click();
    await vi.waitFor(() => {
      expect(tip.textContent).toBe("Copied\u00A0");
    });

    copyBtn.click();
    await vi.waitFor(() => {
      expect(copyBtn.hasAttribute("data-failed")).toBe(true);
      expect(tip.textContent).toBe("Copy failed");
    });
    expect(gtagMock).toHaveBeenCalledWith("event", "copy_sender", {
      copy_ok: false,
    });

    vi.advanceTimersByTime(2000);
    expect(copyBtn.hasAttribute("data-failed")).toBe(false);
    expect(tip.textContent).toBe("");

    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });
    copyBtn.click();
    expect(copyBtn.hasAttribute("data-failed")).toBe(true);

    tip.remove();
    copyBtn.click();
  });
});

describe("initProviderFilter", () => {
  const filterBy = (value) => {
    const input = document.getElementById("provider-filter-input");
    input.value = value;
    input.dispatchEvent(new Event("input"));
  };

  test("handles missing filter elements gracefully", () => {
    document.body.innerHTML = "<main></main>";
    initProviderFilter();

    document.body.innerHTML =
      "<main><search data-provider-filter></search></main>";
    initProviderFilter();
  });

  test("filters cards by provider name, alias domain, full email, and tolerates plain cards", () => {
    document.body.innerHTML = DIRECTORY_HTML;
    const extraCard = document.createElement("li");
    extraCard.textContent = "Custom Service";
    document.querySelector("ul.items").appendChild(extraCard);

    initProviderFilter();

    filterBy("@sbcglobal.net");
    const cards = [...document.querySelectorAll("ul.items > li")];
    expect(cards.map((c) => c.hidden)).toEqual([true, true, false, true]);
    expect(
      document.querySelector("[data-provider-filter-status]").textContent,
    ).toBe("Showing 1 of 4 email providers");

    filterBy("person@hotmail.com");
    expect(cards.map((c) => c.hidden)).toEqual([true, false, true, true]);

    filterBy("unknown-provider");
    expect(cards.map((c) => c.hidden)).toEqual([true, true, true, true]);
    expect(document.querySelector("[data-provider-filter-empty]").hidden).toBe(
      false,
    );

    filterBy("");
    expect(cards.map((c) => c.hidden)).toEqual([false, false, false, false]);
    expect(document.querySelector("[data-provider-filter-empty]").hidden).toBe(
      true,
    );
  });

  test("matches aliases for Optimum/Suddenlink, Phone Co-op, AT&T, Tuta, and Virgin Media", () => {
    document.body.innerHTML = `
      <main class="design-system">
        <search class="provider-filter" data-provider-filter>
          <input type="search" id="provider-filter-input">
          <p data-provider-filter-status></p>
          <p data-provider-filter-empty hidden></p>
        </search>
        <ul class="items">
          <li><h3><a href="/optimum/">Optimum Email</a></h3></li>
          <li><h3><a href="/phone-co-op/">The Phone Co-Op</a></h3></li>
          <li><h3><a href="/att/">AT&T Yahoo Email</a></h3></li>
          <li><h3><a href="/tuta/">Tuta Mail</a></h3></li>
          <li><h3><a href="/virgin-media/">Virgin Media Mail</a></h3></li>
        </ul>
      </main>
    `;
    initProviderFilter();

    const hiddenFlags = () =>
      [...document.querySelectorAll("ul.items > li")].map((c) => c.hidden);

    filterBy("@suddenlink.net");
    expect(hiddenFlags()).toEqual([false, true, true, true, true]);

    filterBy("@myphone.coop");
    expect(hiddenFlags()).toEqual([true, false, true, true, true]);

    filterBy("@bellsouth.net");
    expect(hiddenFlags()).toEqual([true, true, false, true, true]);

    filterBy("@tutamail.com");
    expect(hiddenFlags()).toEqual([true, true, true, false, true]);

    filterBy("@blueyonder.co.uk");
    expect(hiddenFlags()).toEqual([true, true, true, true, false]);
  });
});

describe("initGuideFeedback", () => {
  test("no-ops when guide feedback callout is absent", () => {
    document.body.innerHTML = "<main></main>";
    initGuideFeedback();
  });

  test("marks callout reported once, posts slug to /api/guide-report, and handles missing status or root path", () => {
    const fetchMock = stubOkFetch();
    const gtagMock = vi.fn();
    window.gtag = gtagMock;
    setPathAndQuery("/gmail/");
    document.body.innerHTML = FEEDBACK_HTML;
    initGuideFeedback();

    const button = document.querySelector("[data-guide-report-btn]");
    const callout = document.querySelector("[data-guide-feedback]");
    const status = document.querySelector("[data-guide-feedback-status]");

    button.click();

    expect(button.getAttribute("aria-disabled")).toBe("true");
    expect(button.textContent).toBe("✓ Reported");
    expect(callout.classList.contains("callout--info")).toBe(false);
    expect(callout.classList.contains("callout--success")).toBe(true);
    expect(callout.getAttribute("data-reported")).toBe("true");
    expect(status.textContent).toBe(
      "Thanks for letting us know — this guide has been flagged for review.",
    );
    expect(fetchMock).toHaveBeenCalledWith("/api/guide-report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: "gmail" }),
    });
    expect(gtagMock).toHaveBeenCalledWith("event", "guide_report", {
      guide_slug: "gmail",
    });

    status.textContent = "Keep existing confirmation";
    button.click();
    expect(status.textContent).toBe("Keep existing confirmation");
    expect(fetchMock).toHaveBeenCalledTimes(1);

    setPathAndQuery("/");
    button.removeAttribute("aria-disabled");
    status.remove();
    button.click();
    expect(fetchMock).toHaveBeenCalledTimes(1);

    vi.stubGlobal("fetch", undefined);
    setPathAndQuery("/outlook/");
    button.removeAttribute("aria-disabled");
    button.click();

    button.removeAttribute("aria-disabled");
    button.setAttribute("commandfor", "nonexistent-id");
    button.click();
  });
});

describe("initProviderRequest", () => {
  test("no-ops when request form is absent", () => {
    document.body.innerHTML = "<main></main>";
    initProviderRequest();
  });

  test("validates blur/tooShort/customError/invalid submit, submits with honeypot, and ignores repeats", () => {
    const fetchMock = stubOkFetch();
    const gtagMock = vi.fn();
    window.gtag = gtagMock;
    document.body.innerHTML = REQUEST_HTML;
    initProviderRequest();

    const form = document.querySelector("[data-provider-request]");
    const input = document.querySelector("[data-provider-request-input]");
    const trap = document.getElementById("provider-request-website");
    const button = document.querySelector("[data-provider-request-submit]");
    const error = document.getElementById("provider-request-error");
    const status = document.querySelector("[data-provider-request-status]");

    input.dispatchEvent(new Event("blur"));
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(
      "provider-request-hint provider-request-error",
    );
    expect(error.textContent).not.toBe("");

    input.value = "a";
    input.dispatchEvent(new Event("input"));
    expect(error.textContent).toBe("Please enter at least 2 characters.");

    input.value = "Fastmail";
    input.setCustomValidity("custom error");
    input.dispatchEvent(new Event("blur"));
    expect(error.textContent).toBe(
      "Please enter a valid provider name or domain.",
    );

    const focusSpy = vi.spyOn(input, "focus");
    form.dispatchEvent(new Event("submit", { cancelable: true }));
    expect(focusSpy).toHaveBeenCalledTimes(1);

    input.setCustomValidity("");
    input.value = "Fastmail";
    trap.value = "https://bot.invalid";
    input.dispatchEvent(new Event("input"));
    expect(input.getAttribute("aria-invalid")).toBe("false");
    expect(error.textContent).toBe("");

    form.dispatchEvent(new Event("submit", { cancelable: true }));
    expect(input.readOnly).toBe(true);
    expect(button.getAttribute("aria-disabled")).toBe("true");
    expect(button.textContent).toBe("✓ Submitted");
    expect(status.textContent).toBe('Thanks! We saved "Fastmail" for review.');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("/api/provider-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        provider: "Fastmail",
        website: "https://bot.invalid",
      }),
    });
    expect(gtagMock).toHaveBeenCalledWith("event", "provider_request", {});

    form.dispatchEvent(new Event("submit", { cancelable: true }));
    expect(fetchMock).toHaveBeenCalledTimes(1);

    error.remove();
    input.dispatchEvent(new Event("blur"));
  });
});

describe("trackEvent", () => {
  test("no-ops when window.gtag is unavailable and forwards events with optional params", () => {
    delete window.gtag;
    trackEvent("copy_sender", { copy_ok: true });

    const gtagMock = vi.fn();
    window.gtag = gtagMock;
    trackEvent("provider_request");
    trackEvent("guide_report", { guide_slug: "gmail" });

    expect(gtagMock).toHaveBeenNthCalledWith(
      1,
      "event",
      "provider_request",
      {},
    );
    expect(gtagMock).toHaveBeenNthCalledWith(2, "event", "guide_report", {
      guide_slug: "gmail",
    });
  });
});
