/**
 * Instant client-side filtering for the homepage email provider directory,
 * matching visible provider names, brand aliases, and common email domains.
 */
import { frozenObject } from "#utils/fp/object.js";

const PROVIDER_KEYWORDS = frozenObject({
  "/aol/": "aol.com aim.com verizon.net",
  "/att/":
    "att.net sbcglobal.net bellsouth.net pacbell.net ameritech.net swbell.net prodigy.net flash.net nvbell.net snet.net wans.net currently.com currently att",
  "/bell-canada/": "bell.net sympatico.ca",
  "/bt-email/": "btinternet.com btopenworld.com talk21.com",
  "/centurylink/":
    "centurylink.net centurytel.net myctl.net q.com embarqmail.com embarq qwest brightspeed",
  "/charter/":
    "charter.net spectrum.net rr.com roadrunner.com twc.com time warner brighthouse.com bright house bresnan.net",
  "/cox/": "cox.net",
  "/dreamhost/": "dreamhost.com webmail.dreamhost.com roundcube",
  "/earthlink/": "earthlink.net mindspring.com peoplepc.com",
  "/fastmail/": "fastmail.com fastmail.fm",
  "/gmail/": "gmail.com googlemail.com telus.net telus google workspace",
  "/godaddy/": "godaddy.com secureserver.net microsoft 365 office 365",
  "/hevanet/": "hevanet.com emailmaniacs.com",
  "/hover/": "hover.com hover mail tucows opensrs hostedemail.com",
  "/icloud/": "icloud.com me.com mac.com apple",
  "/iinet/":
    "iinet.net.au westnet.com.au internode.on.net ozemail.com.au themessaging.co themessagingco.com.au the messaging company",
  "/juno/": "juno.com netzero.net netzero.com netzero united online",
  "/mail-com/": "mail.com email.com usa.com gmx.com gmx.de gmx.net gmx",
  "/optimum/":
    "optonline.net optimum.net suddenlink suddenlink.net cablevision",
  "/outlook/":
    "outlook.com hotmail.com live.com msn.com passport.com microsoft",
  "/outlook-ios/":
    "outlook iphone ipad ios android outlook.office.com microsoft 365 office 365 mobile microsoft",
  "/outlook2007/": "outlook 2007 windows mac desktop",
  "/phone-co-op/":
    "phonecoop.coop myphone.coop cooptel.net 3-c.coop good.co.uk poptel.org mail.coop yourcoop.coop your co-op phone coop coop webmail",
  "/private-email/": "namecheap privateemail.com",
  "/protonmail/": "proton.me protonmail.com pm.me proton",
  "/ptd/": "ptd.net penteledata penteldata",
  "/qq/": "qq.com qq mail tencent vip.qq.com foxmail.com",
  "/reagan/": "reagan.com",
  "/seznam-en/": "seznam.cz email.cz post.cz",
  "/seznam/": "seznam.cz email.cz post.cz",
  "/shaw/": "shaw.ca rogers.com",
  "/sonic/": "sonic.net",
  "/talktalk/": "talktalk.net tiscali.co.uk lineone.net",
  "/thunderbird/": "mozilla thunderbird desktop",
  "/tuta/":
    "tuta.com tutanota.com tutanota.de tutamail.com tuta.io keemail.me tutanota tutamail",
  "/virgin-media/":
    "virginmedia.com virginmedia.co.uk blueyonder.co.uk ntlworld.com virgin.net virgin media blueyonder ntlworld",
  "/windstream/": "windstream.net kinetic",
  "/xfinity/": "comcast.net xfinity.com",
  "/yahoo/":
    "yahoo.com ymail.com rocketmail.com att.net sbcglobal.net bellsouth.net pacbell.net swbell.net frontier.com frontiernet.net",
  "/zimbra/":
    "zimbra dslextreme.com dslextreme dsl extreme peak.org peak internet truvista.net truvista hartcom.net hartcom hartwell htc",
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
