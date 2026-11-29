/**
 * Instant client-side filtering for the homepage email provider directory,
 * matching visible provider names, brand aliases, and common email domains.
 */
import { frozenObject } from "#utils/fp/object.js";

const PROVIDER_KEYWORDS = frozenObject({
  "/aol/": "aol.com aim.com verizon.net",
  "/att/": "att.net sbcglobal.net bellsouth.net pacbell.net swbell.net",
  "/bell-canada/": "bell.net sympatico.ca",
  "/bt-email/": "btinternet.com btopenworld.com talk21.com",
  "/centurylink/": "centurylink.net q.com embarqmail.com",
  "/charter/": "charter.net spectrum.net rr.com roadrunner.com twc.com",
  "/cox/": "cox.net",
  "/earthlink/": "earthlink.net mindspring.com",
  "/fastmail/": "fastmail.com fastmail.fm",
  "/gmail/": "gmail.com googlemail.com telus.net google",
  "/icloud/": "icloud.com me.com mac.com apple",
  "/iinet/": "iinet.net.au westnet.com.au",
  "/juno/": "juno.com netzero.net",
  "/mail-com/": "mail.com email.com usa.com",
  "/optimum/": "optonline.net optimum.net",
  "/outlook/":
    "outlook.com hotmail.com live.com msn.com passport.com microsoft",
  "/outlook-ios/": "outlook iphone ipad ios microsoft",
  "/outlook2007/": "outlook 2007 windows mac desktop",
  "/private-email/": "namecheap privateemail.com",
  "/protonmail/": "proton.me protonmail.com pm.me proton",
  "/ptd/": "ptd.net penteldata",
  "/reagan/": "reagan.com",
  "/seznam-en/": "seznam.cz email.cz post.cz",
  "/seznam/": "seznam.cz email.cz post.cz",
  "/shaw/": "shaw.ca",
  "/sonic/": "sonic.net",
  "/talktalk/": "talktalk.net tiscali.co.uk lineone.net",
  "/thunderbird/": "mozilla thunderbird desktop",
  "/windstream/": "windstream.net kinetic",
  "/xfinity/": "comcast.net xfinity.com",
  "/yahoo/": "yahoo.com ymail.com rocketmail.com att.net sbcglobal.net",
  "/zimbra/": "zimbra",
  "/zoho/": "zoho.com zohomail.com",
});

export const initProviderFilter = () => {
  const normalizeQuery = (raw) => {
    const lower = raw.trim().toLowerCase();
    if (!lower.includes("@")) return lower;
    const parts = lower.split("@");
    return parts[parts.length - 1];
  };

  const cardSearchIndex = (card) => {
    const link =
      card.querySelector("h3 a[href]") || card.querySelector("a[href]");
    const rawHref = link?.getAttribute("href") || "";
    const pathname = rawHref.split("?")[0];
    const aliases = PROVIDER_KEYWORDS[pathname] || "";
    return `${card.textContent} ${aliases}`.toLowerCase();
  };

  const container = document.querySelector("[data-provider-filter]");
  if (!container) return;

  const input = container.querySelector("input[type='search']");
  const statusEl = container.querySelector("[data-provider-filter-status]");
  const emptyEl = container.querySelector("[data-provider-filter-empty]");
  const list = document.querySelector("main ul.items");
  if (!input || !list) return;

  const entries = [...list.querySelectorAll(":scope > li")].map((card) => ({
    card,
    searchable: cardSearchIndex(card),
  }));

  const applyFilter = () => {
    const query = normalizeQuery(input.value);
    const matches = entries.filter(({ card, searchable }) => {
      const visible = !query || searchable.includes(query);
      card.hidden = !visible;
      return visible;
    });

    if (emptyEl) emptyEl.hidden = matches.length > 0;
    if (!statusEl) return;
    statusEl.textContent = query
      ? `Showing ${matches.length} of ${entries.length} email providers`
      : "";
  };

  input.addEventListener("input", applyFilter);
};
