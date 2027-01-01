/* ============================================================
   PLUSWIN — shared behaviour for the 4-page site
   (data.js: content + translations, i18n-extra.js: extra strings)
   ============================================================ */

let lang = "ja";
const state = { openId: null, pastYear: "all" };

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function dictLookup(dict, key) {
  if (dict[key] !== undefined) return dict[key];
  if (key.indexOf(".") !== -1) {
    const parts = key.split(".");
    let cur = dict;
    for (const p of parts) {
      if (cur == null) return undefined;
      cur = cur[p];
    }
    if (cur !== undefined) return cur;
  }
  return undefined;
}

const t = (key) => {
  const v = dictLookup(T[lang], key);
  if (v !== undefined) return v;
  const fallback = dictLookup(T.ja, key);
  return fallback !== undefined ? fallback : key;
};

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* escape, then keep times (19:00), dates (11/30, 01.11 (월·공휴일)) and short
   brackets ((사인회 없음)) on one line so they never split across lines */
const escNw = (s) =>
  esc(s).replace(/(\d{1,4}[:\/.]\d{1,2}(?:[:\/.]\d{1,2})?(?:\s?[（(][^()（）]{1,10}[)）])?(?:\s\d{1,2}:\d{2})?(?:\s?[~〜–-](?:\s?\d{1,2}:\d{2})?)?|【[^【】]{1,24}】|[（(][^()（）]{1,16}[)）])/g, '<span class="nw">$1</span>').replace(/([·・])(?=<span class="nw">)/g, "$1<wbr>");

/* "17:30 / 18:30" + "18:00 / 19:00" → one readable pair per show time */
function sessionTime(s) {
  const o = String(s.open).split(/\s*\/\s*/), st = String(s.start).split(/\s*\/\s*/);
  return st.map((v, i) => `<span class="nw"><b>${esc(v)}</b> ${t("labels.start")}<i>${t("labels.open")} ${esc(o[i] || o[0])}</i></span>`).join("");
}

/* every poster file carries the build tag, so a browser that kept an older
   copy of a poster (the earlier cropped ones) asks for the new file instead */
const ASSET_V = "20261221a";
const vurl = (u) => (u ? u + (u.indexOf("?") === -1 ? "?" : "&") + "v=" + ASSET_V : u);

/* every poster has a WebP sibling (<=80KB each). <picture> serves that with
   the JPEG as the fallback, and width/height (POSTER_SIZE in data.js) reserve
   the box so the picture never shifts while it loads. */
function posterWebp(u) {
  return /\.jpe?g$/i.test(u) && /^assets\/img\/(event-|past\/|klovers\/)/.test(u) ? u.replace(/\.jpe?g$/i, ".webp") : "";
}
function posterBg(u) {
  const w = posterWebp(u);
  return vurl(w || u);
}
function posterPic(u, alt, attr) {
  const dim = (typeof POSTER_SIZE !== "undefined" && POSTER_SIZE[u]) || null;
  const size = dim ? ` width="${dim[0]}" height="${dim[1]}"` : "";
  const img = `<img src="${vurl(u)}" alt="${esc(alt)}"${size}${attr ? " " + attr : ""}>`;
  const webp = posterWebp(u);
  return webp ? `<picture><source type="image/webp" srcset="${vurl(webp)}">${img}</picture>` : img;
}

function monthName(m) {
  return ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"][m - 1];
}

const pageKey = () => (document.body && document.body.dataset.page) || "home";

/* ---------- schedule: today in Japan, and what that does to the shows ----------
   A show stays in the UPCOMING grid until its last date has passed; from the
   next day (Japan time, no DST) it leaves the grid on its own and drops to the
   top of the past archive with the other archive entries. Nothing has to be
   edited by hand when a run finishes — only `endDate` on the event matters. */
function tokyoToday(now) {
  // ?today=YYYY-MM-DD previews the site as it will look on another day
  // (e.g. ?today=2026-12-21 shows KEN already moved to the archive).
  // Visitors without the parameter always get the real date in Japan.
  if (!now) {
    try {
      const q = new URLSearchParams(window.location.search).get("today");
      if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    } catch (err) { /* ignore */ }
  }
  const d = now || new Date();
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(d);
    const pick = (type) => (parts.find((p) => p.type === type) || {}).value;
    const y = pick("year"), m = pick("month"), day = pick("day");
    if (y && m && day) return `${y}-${m}-${day}`;
  } catch (err) { /* fall through to the fixed offset */ }
  const jst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
  return jst.toISOString().slice(0, 10);
}

/* a show is over once its last date has passed (Japan time) or the data marks
   it "ended". A finished show must never show a ticket button or keep a link
   to a closed sales page, whatever ticket field the data still carries. */
function isPastShow(e) {
  if (!e) return true;
  if (e.status === "ended") return true;
  return !!(e.endDate && e.endDate < tokyoToday());
}

function canShowTicket(e) {
  return !isPastShow(e) && ((e.tickets || []).length > 0 || !!e.ticket);
}

function toArchiveItem(e) {
  const end = e.endDate || "";
  return {
    key: "auto-" + e.id,
    artist: e.artist || e.title,
    title: e.title,
    date: e.archiveDate || end.replace(/-/g, "."),
    sort: e.sort || end,
    year: end.slice(0, 4),
    venue: e.archiveVenue || (e.venues || []).map((v) => v.name).join(" / "),
    poster: e.poster || "",
    url: isPastShow(e) ? "" : (e.ticket || ""),
    archive: e.archive,
    page: e.page || ""
  };
}

/* ---------- sale opening: "soon" turns into "on sale" on its own ----------
   Give an event `saleStart` (Japan time, with +09:00) and its badge switches
   by itself at that moment. `onSaleNote` replaces the ticket line from
   `saleNoteFrom` (or saleStart), e.g. once the later of two sales has opened. */
(function applySaleStart() {
  const now = Date.now();
  EVENTS.forEach((e) => {
    if (e.status !== "soon" || !e.saleStart || !(now >= Date.parse(e.saleStart))) return;
    e.status = "onsale";
    if (e.onSaleNote && now >= Date.parse(e.saleNoteFrom || e.saleStart)) e.ticketNote = e.onSaleNote;
  });
  /* `later: [{ from: "2026-12-14T18:00:00+09:00", set: { ticketNote, dates, sessions } }]`
     swaps those fields in by itself once the time has passed (e.g. a second
     sale of an event that is already on sale opens). */
  EVENTS.forEach((e) => {
    (e.later || []).forEach((u) => { if (now >= Date.parse(u.from)) Object.assign(e, u.set); });
  });
})();

/* ---------- runs with several show days ----------
   An event with `showDates` (e.g. a monthly series) or `standDays` stays as ONE
   card for the whole run. Its date
   stamp moves to the next show still ahead (Japan time), and `posters` swaps
   the artwork when a new month starts — so nothing is edited by hand between
   months. The card leaves the grid after the last date, like any other show. */
(function applyNextShow() {
  const today = tokyoToday();
  const WD = { ja: "日月火水木金土", ko: "일월화수목금토", en: ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"] };
  EVENTS.forEach((e) => {
    const days = e.showDates || (e.standDays || []).map((x) => x.d);
    if (!days.length) return;
    const list = days.slice().sort();
    const next = list.find((d) => d >= today) || list[list.length - 1];
    const [y, m, d] = next.split("-").map(Number);
    const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    e.year = y; e.month = m; e.day = d;
    e.dateShort = String(m).padStart(2, "0") + "." + String(d).padStart(2, "0");
    e.weekday = { ja: WD.ja[wd], ko: WD.ko[wd], en: WD.en[wd] };
    e.startDate = next;
    if (Array.isArray(e.posters)) {
      e.posters.forEach((p) => { if (p.from <= next) e.poster = p.src; });
    }
  });
})();

const SCHEDULE = (() => {
  const today = tokyoToday();
  const active = [];
  const finished = [];
  EVENTS.forEach((e) => {
    const end = e.endDate || "";
    if (end && end < today) finished.push(e);
    else active.push(e);
  });
  active.sort((a, b) => ((a.startDate || "") < (b.startDate || "") ? -1 : (a.startDate || "") > (b.startDate || "") ? 1 : 0));
  return { today: today, active: active, finished: finished };
})();

const ACTIVE_EVENTS = SCHEDULE.active;

/* shows run by DMJK (디엠제이케이): only these carry the common guide accordion
   and the flower/gift support box, and only these appear in the flower form */
const DMJK_EVENTS = ACTIVE_EVENTS.filter((e) => e.dmjk);
/* shows that can be picked in the flower/gift form: DMJK shows, plus any show
   whose page invites applications (`stand: true`, e.g. EHJM 2027) */
const STAND_EVENTS = ACTIVE_EVENTS.filter((e) => e.dmjk || e.stand);

/* past archive = the hand-kept list, plus every show whose last date has passed.
   One tour can be split in two: its earlier part already in PAST (e.g. DAEHAN
   November, key "daehan-2026") and its later part still in EVENTS. An event with
   `archiveMerge: "<PAST key>"` becomes ONE card once it has ended: it takes that
   card's place and key (so old #p-<key> links still land on it) and shows
   `archiveMergeDate` for the whole run. Until then the earlier card stays as it is. */
const FINISHED_ITEMS = SCHEDULE.finished.map((e) => {
  const it = toArchiveItem(e);
  if (e.archiveMerge) {
    it.key = e.archiveMerge;
    it.mergedFrom = "auto-" + e.id;
    if (e.archiveMergeDate) it.date = e.archiveMergeDate;
  }
  return it;
});
const MERGED_KEYS = FINISHED_ITEMS.filter((p) => p.mergedFrom).map((p) => p.key);
const ARCHIVE = PAST.filter((q) => MERGED_KEYS.indexOf(q.key) === -1).concat(
  FINISHED_ITEMS
    .filter((p) => p.mergedFrom || !PAST.some((q) => q.key === p.key || (q.sort === p.sort && q.title === p.title)))
);

/* ---------- static translation pass ---------- */
function applyStatic() {
  const dict = T[lang];

  $$("[data-i18n]").forEach((el) => {
    const val = dictLookup(dict, el.getAttribute("data-i18n"));
    if (val === undefined) return;
    if (val.indexOf("<") !== -1) el.innerHTML = val;
    else el.textContent = val;
  });
  $$("[data-i18n-ph]").forEach((el) => {
    const val = dictLookup(dict, el.getAttribute("data-i18n-ph"));
    if (val !== undefined) el.setAttribute("placeholder", val);
  });
  // labels that live in attributes (theme switch, icon-only controls)
  $$("[data-i18n-aria]").forEach((el) => {
    const val = dictLookup(dict, el.getAttribute("data-i18n-aria"));
    if (val !== undefined) el.setAttribute("aria-label", val);
  });
  $$("[data-i18n-alt]").forEach((el) => {
    const val = dictLookup(dict, el.getAttribute("data-i18n-alt"));
    if (val !== undefined) el.setAttribute("alt", val);
  });
  // poster wall: "<artist> 公演ポスター" keeps the artist name, the word follows the page language
  $$(".pw-col img").forEach((el) => {
    if (!el.dataset.artist) el.dataset.artist = el.getAttribute("alt").replace(/\s*公演ポスター$/, "");
    el.setAttribute("alt", el.dataset.artist + " " + t("a11y.posterSuffix"));
  });
  $$("[data-i18n-title]").forEach((el) => {
    const val = dictLookup(dict, el.getAttribute("data-i18n-title"));
    if (val !== undefined) el.setAttribute("title", val);
  });

  const key = pageKey();
  document.title = t("meta." + key + "Title");
  const meta = $('meta[name="description"]');
  if (meta) meta.setAttribute("content", t("meta." + key + "Desc"));
  const ogT = $('meta[property="og:title"]');
  if (ogT) ogT.setAttribute("content", document.title);
  const ogD = $('meta[property="og:description"]');
  if (ogD) ogD.setAttribute("content", t("meta." + key + "Desc"));
  const twT = $('meta[name="twitter:title"]');
  if (twT) twT.setAttribute("content", document.title);
  const twD = $('meta[name="twitter:description"]');
  if (twD) twD.setAttribute("content", t("meta." + key + "Desc"));
  const ogL = $('meta[property="og:locale"]');
  if (ogL) ogL.setAttribute("content", lang === "ko" ? "ko_KR" : lang === "en" ? "en_US" : "ja_JP");

  $$("[data-lang-btn]").forEach((b) => {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang-btn") === lang ? "true" : "false");
  });
  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("data-lang", lang);
  renderArchiveFilters();
}

/* ---------- internal links keep the selected language ----------
   The chosen language is kept in localStorage, so links and the address bar
   stay clean (no ?lang=) — the owner's choice (2026-12-16, again 2026-12-27).
   Only when the browser cannot store anything (some private modes) do links
   carry ?lang= so the next page opens in the same language. Old links and
   hreflang addresses with ?lang= still open in that language (initialLang). */
const LANG_STORE_OK = (() => {
  try { localStorage.setItem("pluswin.t", "1"); localStorage.removeItem("pluswin.t"); return true; }
  catch (e) { return false; }
})();

function langHref(href) {
  if (!href || /^(mailto:|tel:|https?:|javascript:|#)/i.test(href)) return null;
  if (!/^[a-z0-9_-]+\.html([?#]|$)/i.test(href) && !/^events\/[a-z0-9_-]+\/([?#]|$)/i.test(href) && !/^\.?\/?(index\.html)?([?#]|$)/i.test(href)) return null;
  if (/[?&]lang=/.test(href)) {
    if (lang === "ja" || LANG_STORE_OK) return href.replace(/([?&])lang=[a-z]{2}&?/, "$1").replace(/[?&](#|$)/, "$1");
    return href.replace(/([?&])lang=[a-z]{2}/, "$1lang=" + lang);
  }
  if (lang === "ja" || LANG_STORE_OK) return null;
  const hashAt = href.indexOf("#");
  const hash = hashAt === -1 ? "" : href.slice(hashAt);
  let path = hashAt === -1 ? href : href.slice(0, hashAt);
  if (!path) path = "index.html";
  const sep = path.indexOf("?") === -1 ? "?" : "&";
  return path + sep + "lang=" + lang + hash;
}

function localizeLinks() {
  $$("a[href]").forEach((a) => {
    const next = langHref(a.getAttribute("href"));
    if (next) a.setAttribute("href", next);
  });
}

/* ---------- renderers: home ---------- */
/* card: each venue's address under the venue line (name first when a show has two venues) */
/* address: break only between its parts ("〒542-0084" / "大阪市…2-3" / "美松ビル" / "B1"), never inside "2-3" */
const addrNw = (a) => String(a).split(/\s+/).map((w) => `<span class="nw">${esc(w)}</span>`).join(" ");

function evcAddr(e) {
  const k = lang === "ko" ? "addrKo" : lang === "en" ? "addrEn" : "addrJa";
  const vs = (e.venues || []).filter((v) => v[k]);
  if (!vs.length) return "";
  return `<ul class="evc-addr">${vs.map((v) => `<li>${vs.length > 1 ? `<b>${esc(v.name)}</b>` : ""}${addrNw(v[k])}</li>`).join("")}</ul>`;
}

function eventCard(e) {
  const soon = e.status === "soon";
  const cancel = e.cancelBadge ? `<span class="evc-cancel">${esc(e.cancelBadge[lang])}</span>` : "";
  const inBody = true; // every card shows its date below the poster
  const stamp = `<span class="evc-stamp${inBody ? " is-body" : ""}"><b>${monthName(e.month)}</b><i>${String(e.day).padStart(2, "0")}</i><em>${esc(e.weekday[lang])}</em></span>`;
  /* the sale badge sits in the card's text row, not on the poster: on some
     posters (JINHO's departure board) it covered the artwork's own lettering,
     and over a bright poster it could all but disappear. In the body it is
     always in the same place and always readable. */
  const status = `<span class="evc-status${inBody ? " is-inline" : ""}${soon ? " is-soon" : ""}">${soon ? t("events.soon") : t("events.onsale")}</span>`;
  const ticketBtn = !canShowTicket(e) ? ""
    : (e.tickets || []).length > 1 ? `<button class="evc-btn is-solid" type="button" data-open="${e.id}">${t("events.ticket")}</button>`
    : `<a class="evc-btn is-solid" href="${e.ticket}" target="_blank" rel="noopener">${t("events.ticket")}</a>`;
  /* DMJK shows have their own page (/events/<slug>/): the card, the poster and
     the 詳細 button go straight to it. Other shows keep the in-page drawer. */
  const pg = e.page || "";
  const mediaTag = pg ? "a" : "button";
  const mediaAttrs = pg ? `href="${esc(pg)}"` : `type="button" data-open="${e.id}"`;
  const titleInner = pg ? `<a href="${esc(pg)}">${esc(e.title)}</a>` : `<button type="button" data-open="${e.id}">${esc(e.title)}</button>`;
  const detailBtn = pg
    ? `<a class="evc-btn" href="${esc(pg)}">${t("events.detail")}</a>`
    : `<button class="evc-btn" type="button" data-open="${e.id}">${t("events.detail")}</button>`;
  return `
    <article class="evc" data-id="${e.id}">
      <${mediaTag} class="evc-media${e.stampPos && !inBody ? " is-stamp-" + e.stampPos : ""}" ${mediaAttrs} style="--poster:url('${posterBg(e.poster)}');aspect-ratio:4/5" aria-label="${esc(e.title)} — ${t("events.detail")}">
        ${posterPic(e.poster, e.title, 'loading="lazy" decoding="async" style="object-fit:contain"')}
        ${inBody ? "" : status}
        ${cancel}
        ${inBody ? "" : stamp}
      </${mediaTag}>
      <div class="evc-body">
        ${inBody ? `<div class="evc-meta">${stamp}${status}</div>` : ""}
        <p class="evc-city">${esc(e.cityLabel)}</p>
        <h3 class="evc-title">${titleInner}</h3>
        ${(e.venues || []).length > 1 ? "" : `<p class="evc-venue">${esc(e.venueShort[lang])}</p>`}
        ${evcAddr(e)}
        <p class="evc-price">${esc(e.priceLabel[lang])}</p>
        <div class="evc-actions">
          ${ticketBtn}
          ${detailBtn}
        </div>
      </div>
    </article>`;
}

function renderEvents() {
  const grid = $("#eventGrid");
  if (!grid) return;
  if (!ACTIVE_EVENTS.length) {
    grid.innerHTML = `<p class="sec-desc evc-empty" style="grid-column:1 / -1;text-align:center;margin:0 auto;padding:40px 16px 32px">${esc(t("events.empty"))}</p>`;
    return;
  }
  grid.innerHTML = ACTIVE_EVENTS.map(eventCard).join("");
  /* desktop columns: 3, 4 or 5, whichever leaves the fewest empty slots (ties → 4) */
  const n = ACTIVE_EVENTS.length;
  const cols = n <= 5 ? Math.max(n, 3) : [4, 3, 5].reduce((best, c) => ((c - n % c) % c < (best - n % best) % best ? c : best), 4);
  grid.style.setProperty("--evc-cols", cols);
}

/* the newest archive posters as one small strip under the events grid, so the
   past shows are visible on the home page; it follows the archive by itself */
function renderArchiveStrip() {
  const wrap = $("#archiveThumbs");
  if (!wrap) return;
  const newest = ARCHIVE_LIST
    .filter((p) => p.poster)
    .slice()
    .sort((a, b) => (a.sort < b.sort ? 1 : a.sort > b.sort ? -1 : 0))
    .slice(0, 5);
  wrap.innerHTML = newest
    .map((p) => posterPic(p.poster, p.artist + " — " + p.title, `title="${esc(p.artist)} — ${esc(p.title)}" loading="lazy" decoding="async"`))
    .join("");
}

function renderPillars() {
  const wrap = $("#pillars");
  if (!wrap) return;
  wrap.innerHTML = PILLARS.map((p) => `
    <article class="pillar is-compact">
      <span class="pillar-num">${p.num}</span>
      <h3>${esc(p.en)}<span>${esc(p.title[lang])}</span></h3>
      <p>${esc(p.desc[lang])}</p>
      <div class="pillar-tags">${p.tags[lang].map((x) => `<span>${esc(x)}</span>`).join("")}</div>
    </article>`).join("");
}

/* ---------- media / press coverage (home #press, data from PRESS) ----------
   The artist chips are tabs (role="tab"). The first tab "all" shows the six
   newest articles; each artist tab shows only that artist's articles. In the
   "all" tab every row carries the artist badge; an artist tab leaves it out
   because it would only repeat the tab. PRESSNOW (EHJM) and ツナググ (HANSE)
   must stay within the newest six so both are on screen from the start.

   Each home PRESS item carries showEnd (the last day of its artist's current
   run). While today (Asia/Tokyo) is on or before showEnd + 7 days it stays
   on the home page; from the next day it leaves the home tabs and list (a
   tab with no articles left disappears) and joins the archive.html media
   section automatically. An item without showEnd is archive-only. */
const PRESS_TAB_ALL = "all";
let pressTab = PRESS_TAB_ALL;
const PRESS_MIGRATE_DAYS = 7;

/* last day a home article still shows: showEnd + PRESS_MIGRATE_DAYS */
function pressCutoff(showEnd) {
  const ms = Date.parse(String(showEnd) + "T00:00:00Z");
  return isNaN(ms) ? "" : new Date(ms + PRESS_MIGRATE_DAYS * 86400000).toISOString().slice(0, 10);
}

function pressIsArchived(p, today) {
  if (!p || !p.showEnd) return true;
  const cut = pressCutoff(p.showEnd);
  return !cut || (today || tokyoToday()) > cut;
}

/* PRESS articles that are still on the home page */
function homePress(today) {
  return (typeof PRESS === "undefined" ? [] : PRESS).filter((p) => !pressIsArchived(p, today));
}

function pressSlug(name) {
  return String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/* outlet names for the English page (the data keeps the Japanese outlet name) */
const PRESS_SOURCE_EN = {
  "ぷれりり プレスリリース": "Pureriri Press Release",
  "ツナググ プレスリリース": "Tsunagugu Press Release",
  "財経新聞 プレスリリース": "Zaikei Shimbun Press Release",
  "財経新聞": "Zaikei Shimbun",
  "アジアンハナ": "Asian Hana",
  "韓ペン（Kanpen）": "Kanpen",
  "サードニュース": "Third News",
  "まいにちKポ": "Mainichi K-Po",
  "PRESSNOW プレスリリース": "PRESSNOW Press Release",
  "Wow!Korea（Infoseek）": "Wow!Korea (Infoseek)"
};
/* and for the Korean page */
const PRESS_SOURCE_KO = {
  "ぷれりり プレスリリース": "푸레리리 보도자료",
  "ツナググ プレスリリース": "쓰나구구 보도자료",
  "財経新聞 プレスリリース": "재경신문 보도자료",
  "財経新聞": "재경신문",
  "アジアンハナ": "아시안하나",
  "韓ペン（Kanpen）": "칸펜(Kanpen)",
  "サードニュース": "서드뉴스",
  "まいにちKポ": "마이니치 K포",
  "PRESSNOW プレスリリース": "PRESSNOW 보도자료",
  "Wow!Korea（Infoseek）": "Wow!Korea (Infoseek)"
};
function pressSource(p) {
  if (lang === "en" && PRESS_SOURCE_EN[p.source]) return PRESS_SOURCE_EN[p.source];
  if (lang === "ko" && PRESS_SOURCE_KO[p.source]) return PRESS_SOURCE_KO[p.source];
  return p.source;
}

/* newest date first; undated listings (PODA, 韓ペン …) go last; same-day
   ties keep the order they have in PRESS */
function pressSorted(items) {
  return items
    .map((p, i) => ({ p, i }))
    .sort((a, b) => {
      if (a.p.date !== b.p.date) {
        if (!a.p.date) return 1;
        if (!b.p.date) return -1;
        return a.p.date < b.p.date ? 1 : -1;
      }
      return a.i - b.i;
    })
    .map((x) => x.p);
}

function pressGroups(today) {
  const live = homePress(today);
  const named = (typeof PRESS_ARTISTS !== "undefined" && PRESS_ARTISTS.length) ? PRESS_ARTISTS : [];
  const known = new Set(named);
  const order = named.concat([...new Set(live.map((p) => p.artist))].filter((a) => !known.has(a)));
  return order
    .map((name) => ({ name, slug: pressSlug(name), items: live.filter((p) => p.artist === name) }))
    .filter((g) => g.items.length);
}

function renderPressList() {
  const wrap = $("#pressList");
  if (!wrap || typeof PRESS === "undefined") return;
  const live = homePress();
  const all = pressTab === PRESS_TAB_ALL;
  const items = all
    ? pressSorted(live).slice(0, 6)
    : pressSorted(live.filter((p) => pressSlug(p.artist) === pressTab));
  const row = (p) => `
    <li class="press-item">
      <a class="press-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" data-ga="press_click">
        <span class="press-meta">
          <span class="press-badges">
            <span class="press-source">${esc(pressSource(p))}</span>
            ${all ? `<span class="press-artist">${esc(p.artist)}</span>` : ""}
          </span>
          ${p.dateLabel
            ? `<time class="press-date" datetime="${esc(p.date)}">${esc(p.dateLabel)}</time>`
            : `<span class="press-date is-empty" aria-hidden="true"></span>`}
        </span>
        <span class="press-row">
          <strong class="press-title">${esc(p.title[lang] || p.title.ja)}</strong>
          <span class="press-ext" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></span>
        </span>
        <span class="press-sr">${esc(t("press.newTab"))}</span>
      </a>
    </li>`;
  wrap.innerHTML = `<ul class="press-list">${items.map(row).join("")}</ul>`;
  wrap.setAttribute("role", "tabpanel");
  wrap.setAttribute("aria-labelledby", "press-tab-" + pressTab);
}

function selectPressTab(id) {
  pressTab = id;
  $$("#pressNav [data-press-tab]").forEach((b) => {
    const on = b.getAttribute("data-press-tab") === id;
    b.setAttribute("aria-selected", on ? "true" : "false");
    b.setAttribute("tabindex", on ? "0" : "-1");
    b.classList.toggle("is-active", on);
  });
  renderPressList();
}

function bindPressTabs(nav) {
  if (nav._pressBound) return;
  nav._pressBound = true;
  nav.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-press-tab]");
    if (btn) selectPressTab(btn.getAttribute("data-press-tab"));
  });
  nav.addEventListener("keydown", (e) => {
    const btns = $$('[role="tab"]', nav);
    const i = btns.indexOf(document.activeElement);
    if (i < 0) return;
    let n = -1;
    if (e.key === "ArrowRight") n = (i + 1) % btns.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + btns.length) % btns.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = btns.length - 1;
    if (n < 0) return;
    e.preventDefault();
    btns[n].focus();
    selectPressTab(btns[n].getAttribute("data-press-tab"));
  });
}

/* the phone tab strip scrolls sideways with its scrollbar hidden. Keep a
   .is-scroll-more class while there are tabs further right, so styles.css can
   fade the right edge as a scroll hint (2027-01-02 QA fix). */
function updatePressScrollHint(nav) {
  if (!nav) return;
  const update = () => {
    nav.classList.toggle("is-scroll-more", nav.scrollWidth - nav.clientWidth - nav.scrollLeft > 4);
  };
  if (!nav._scrollHintBound) {
    nav._scrollHintBound = true;
    nav.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }
  update();
  requestAnimationFrame(update);
  window.setTimeout(update, 350);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
}

function renderPress() {
  const wrap = $("#pressList");
  const nav = $("#pressNav");
  if (!wrap || typeof PRESS === "undefined") return;
  const groups = pressGroups();
  const ids = [PRESS_TAB_ALL].concat(groups.map((g) => g.slug));
  if (!ids.includes(pressTab)) pressTab = PRESS_TAB_ALL;
  if (nav) {
    const tab = (id, label, count) => {
      const on = id === pressTab;
      return `<button type="button" class="press-chip${on ? " is-active" : ""}" role="tab" id="press-tab-${id}" aria-selected="${on ? "true" : "false"}" aria-controls="pressList" tabindex="${on ? "0" : "-1"}" data-press-tab="${id}"><span>${esc(label)}</span>${count == null ? "" : `<b>${count}</b>`}</button>`;
    };
    nav.innerHTML = [
      tab(PRESS_TAB_ALL, t("press.tabAll"), null),
      ...groups.map((g) => tab(g.slug, g.name, g.items.length))
    ].join("");
    bindPressTabs(nav);
    updatePressScrollHint(nav);
  }
  renderPressList();
}

/* ---------- archive media coverage (archive.html #archivePressList) ----------
   ARCHIVE_PRESS (fixed links for shows up to 2025, no showEnd) plus the home
   PRESS articles whose show ended more than 7 days ago; newest date first. */
function archivePressItems(today) {
  const day = today || tokyoToday();
  const fixed = (typeof ARCHIVE_PRESS !== "undefined") ? ARCHIVE_PRESS : [];
  const moved = (typeof PRESS === "undefined") ? [] : PRESS.filter((p) => pressIsArchived(p, day));
  return pressSorted(fixed.concat(moved));
}

/* year an archive article belongs to: the article's own date year, else the
   show's end year (or an explicit year) — undated listings (PODA, 韓ペン …)
   still fall under the year of the show they covered */
function archivePressYearOf(p) {
  const d = String((p && (p.date || p.showEnd || p.year)) || "");
  return d ? d.slice(0, 4) : "";
}

/* the year chips are tabs like the home artist chips: "all" shows every
   article, a year shows only that year (years are counted from the list,
   so a year with no articles never gets a chip) */
const ARCHIVE_PRESS_TAB_ALL = "all";
let archivePressYear = ARCHIVE_PRESS_TAB_ALL;

function selectArchivePressTab(id) {
  archivePressYear = id;
  const nav = $("#archivePressNav");
  if (nav) {
    $$('[role="tab"]', nav).forEach((b) => {
      const on = b.getAttribute("data-archive-press-tab") === id;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.setAttribute("tabindex", on ? "0" : "-1");
      b.classList.toggle("is-active", on);
    });
  }
  renderArchivePressList();
}

function bindArchivePressTabs(nav) {
  if (nav._archPressBound) return;
  nav._archPressBound = true;
  nav.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-archive-press-tab]");
    if (btn) selectArchivePressTab(btn.getAttribute("data-archive-press-tab"));
  });
  nav.addEventListener("keydown", (e) => {
    const btns = $$('[role="tab"]', nav);
    const i = btns.indexOf(document.activeElement);
    if (i < 0) return;
    let n = -1;
    if (e.key === "ArrowRight") n = (i + 1) % btns.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + btns.length) % btns.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = btns.length - 1;
    if (n < 0) return;
    e.preventDefault();
    btns[n].focus();
    selectArchivePressTab(btns[n].getAttribute("data-archive-press-tab"));
  });
}

function renderArchivePressList() {
  const wrap = $("#archivePressList");
  if (!wrap) return;
  const all = archivePressItems();
  if (archivePressYear !== ARCHIVE_PRESS_TAB_ALL && !all.some((p) => archivePressYearOf(p) === archivePressYear)) {
    archivePressYear = ARCHIVE_PRESS_TAB_ALL;
  }
  const items = archivePressYear === ARCHIVE_PRESS_TAB_ALL
    ? all
    : all.filter((p) => archivePressYearOf(p) === archivePressYear);
  const row = (p) => {
    const label = p.dateLabel || (p.date ? p.date.replace(/-/g, ".") : "");
    return `
    <li class="press-item">
      <a class="press-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" data-ga="archive_press_click">
        <span class="press-meta">
          <span class="press-badges">
            <span class="press-source">${esc(pressSource(p))}</span>
            <span class="press-artist">${esc(p.artist)}</span>
          </span>
          ${label
            ? `<time class="press-date" datetime="${esc(p.date)}">${esc(label)}</time>`
            : `<span class="press-date is-empty" aria-hidden="true"></span>`}
        </span>
        <span class="press-row">
          <strong class="press-title">${esc(p.title[lang] || p.title.ja)}</strong>
          <span class="press-ext" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></span>
        </span>
        <span class="press-sr">${esc(t("press.newTab"))}</span>
      </a>
    </li>`;
  };
  wrap.innerHTML = `<ul class="press-list">${items.map(row).join("")}</ul>`;
  wrap.setAttribute("role", "tabpanel");
  wrap.setAttribute("aria-labelledby", "archpress-tab-" + archivePressYear);
}

function renderArchivePress() {
  const wrap = $("#archivePressList");
  if (!wrap) return;
  const items = archivePressItems();
  const years = [];
  const counts = {};
  items.forEach((p) => {
    const y = archivePressYearOf(p);
    if (!y) return;
    if (!counts[y]) {
      counts[y] = 0;
      years.push(y);
    }
    counts[y] += 1;
  });
  years.sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
  if (archivePressYear !== ARCHIVE_PRESS_TAB_ALL && years.indexOf(archivePressYear) === -1) {
    archivePressYear = ARCHIVE_PRESS_TAB_ALL;
  }
  const nav = $("#archivePressNav");
  if (nav) {
    const tab = (id, label, count) => {
      const on = id === archivePressYear;
      return `<button type="button" class="press-chip${on ? " is-active" : ""}" role="tab" id="archpress-tab-${id}" aria-selected="${on ? "true" : "false"}" aria-controls="archivePressList" tabindex="${on ? "0" : "-1"}" data-archive-press-tab="${id}"><span>${esc(label)}</span><b>${count}</b></button>`;
    };
    nav.innerHTML = [
      tab(ARCHIVE_PRESS_TAB_ALL, t("archpress.tabAll"), items.length),
      ...years.map((y) => tab(y, y, counts[y]))
    ].join("");
    bindArchivePressTabs(nav);
    updatePressScrollHint(nav);
  }
  renderArchivePressList();
}

/* ---------- artists (under the pillars) ---------- */
const IG_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" class="dot"/></svg>';
const igLink = (a, cls) => a.instagram ? `<a class="${cls}" href="${esc(a.instagram)}" target="_blank" rel="noopener" aria-label="${esc(a.name)} Instagram">${IG_SVG}<span>Instagram</span></a>` : "";

function renderArtists() {
  const kp = (h) => h.replace(/K-POP|K-LOVERS FES|buzz K/g, (m) => `<span class="nw">${m}</span>`);
  const wrap = document.getElementById("artistList");
  if (!wrap || typeof ARTISTS === "undefined") return;
  wrap.innerHTML = ARTISTS.map((a) => `
    <article class="artist-mini reveal is-in" id="artist-${esc(a.id)}">
      <button class="am-open" type="button" data-artist="${esc(a.id)}" aria-label="${esc(a.name)} — ${esc(t("artists.more"))}">
        <span class="am-photo"><img src="${esc(a.photo)}" alt="${esc(a.name)}" loading="lazy" decoding="async" width="582" height="727"></span>
        <span class="am-name">${esc(a.name)}${a.kana[lang] ? `<small>${esc(a.kana[lang])}</small>` : ""}</span>
        <span class="am-role">${esc(a.role[lang])}</span>
        <span class="am-more">${esc(t("artists.more"))}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
      </button>
      ${a.instagram ? `<a class="am-ig" href="${esc(a.instagram)}" target="_blank" rel="noopener" aria-label="${esc(a.name)} Instagram">${IG_SVG}</a>` : ""}
    </article>`).join("");
}

/* the nearest show day still ahead (Japan time) over all active shows. A run
   with gaps (12/5–6, then 12/19–20) is judged day by day, so a day that has
   passed never stays up and another show in the gap comes first. */
function nextShowDay() {
  const today = SCHEDULE.today;
  let best = null;
  ACTIVE_EVENTS.forEach((e) => {
    const days = e.standDays ? e.standDays.map((x) => x.d) : e.showDates || [e.startDate || ""];
    let d = days.slice().sort().find((x) => x >= today);
    /* no day list: a run already under way counts as today */
    if (!d && !e.standDays && !e.showDates && (e.endDate || "") >= today) d = today;
    if (d && (!best || d < best.d)) best = { e: e, d: d };
  });
  return best;
}

function renderNextChip() {
  const next = nextShowDay();
  const chip = $("#nextChip");
  if (!chip) return;
  if (!next) {
    chip.style.display = "none";
    chip.innerHTML = "";
    return;
  }
  const e = next.e;
  /* a show held in two places names the place of that day */
  const places = (e.standDays || []).map((x) => x.v);
  const place = new Set(places).size > 1 ? e.standDays.find((x) => x.d === next.d).v : e.venueShort[lang];
  chip.style.display = "";
  chip.innerHTML = `
    <span class="next-chip-label">${t("hero.next")}</span>
    <span class="next-chip-date">${next.d.slice(5).replace("-", ".")}</span>
    <span class="next-chip-title">${esc(e.title)}</span>
    <span class="next-chip-venue">${esc(place)}</span>`;
}

/* the show count in the hero comes from the archive itself, so it grows
   on its own as soon as a show has finished (86 → 87 → …) */
function renderShowCount() {
  const el = $("#heroShows");
  if (el) el.textContent = String(ARCHIVE.length);
}

/* ---------- structured data: the MusicEvent list follows the shows on screen ----------
   index.html carries a static copy; this refreshes it when a show has ended
   or a new one opens, so search engines never keep a finished show forever. */
function renderEventJsonLd() {
  const el = document.getElementById("ldEvents");
  if (!el || typeof EVENTS === "undefined") return;
  const today = tokyoToday();
  const origin = "https://www.pluswin.net/";
  const priceOf = (e) => String(e.priceFrom || "").replace(/[^0-9]/g, "");
  /* Offer.validFrom (Google Search Console: offers.validFrom missing): the day sales
     opened when the event records it (saleStart); otherwise today in Japan, the day the
     on-sale offer is confirmed. Never a made-up sale date. */
  const validFromDefault = today + "T00:00:00+09:00";
  const graph = ACTIVE_EVENTS.filter((e) => !isPastShow(e)).map((e) => {
    const days = (e.showDates || []).filter((d) => d >= today).sort();
    const start = days.length ? days[0] : (e.startDate || "");
    const venues = (e.venues || []).map((v) => ({ "@type": "Place", name: v.name, address: v.addrJa || "", sameAs: v.map || "" }));
    const ticket = e.ticket || ((e.tickets || [])[0] || {}).url || "";
    const ev = {
      "@type": "MusicEvent",
      "@id": origin + "#event-" + e.id,
      name: e.title,
      startDate: start,
      endDate: e.endDate || start,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: venues.length === 1 ? venues[0] : venues,
      image: e.poster ? origin + e.poster.replace(/^\.?\//, "") : "",
      description: (e.sub && e.sub.ja) || "",
      performer: { "@type": "MusicGroup", name: e.artist || e.title },
      organizer: { "@type": "Organization", "@id": origin + "#org", name: "プラスウイン株式会社（PLUSWIN）", url: origin }
    };
    if (ticket) ev.offers = { "@type": "Offer", url: ticket, price: priceOf(e), priceCurrency: "JPY", availability: "https://schema.org/InStock", validFrom: e.saleStart || validFromDefault };
    return ev;
  });
  el.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

/* ---------- renderers: archive ---------- */
function archiveYears() {
  const years = [];
  ARCHIVE_LIST.forEach((p) => {
    const y = String(p.year);
    if (years.indexOf(y) === -1) years.push(y);
  });
  return years.sort((a, b) => b.localeCompare(a));
}

/* 2026-12-21 (owner's decision): the archive lists every past show — K-LOVERS FES
   and the monthly series included — so its count matches the hero total.
   Cancelled shows are simply never entered in PAST/EVENTS. */
const ARCHIVE_LIST = ARCHIVE.slice();

/* archive shows with their own /events/<slug>/ page (greeting video, press):
   PAST items carry `detail: "events/<slug>/"` and `videos: <count>`. The card
   gets a small link badge, and the poster viewer shows the same link under
   the caption (the poster itself stays zoomable). */
const ARCH_DETAIL_TXT = {
  ja: { label: "動画・詳細", open: "動画・詳細ページを見る" },
  ko: { label: "영상·상세", open: "영상·상세 페이지 보기" },
  en: { label: "Video & details", open: "Open video & details page" }
};
const ARCH_DETAIL_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
function archiveDetailBadge(p) {
  const d = p && p.detail;
  if (!d) return "";
  const txt = ARCH_DETAIL_TXT[lang] || ARCH_DETAIL_TXT.ja;
  const n = p.videos > 1 ? " (" + p.videos + ")" : "";
  return `<a class="arch-detail-link" href="${esc(d)}" data-ga="archive_detail_click">${ARCH_DETAIL_SVG}<span>${esc(txt.label + n)}</span></a>`;
}
function archiveDetailHref(card) {
  const dl = card && card.querySelector(".arch-detail-link");
  if (!dl) return "";
  const h = dl.getAttribute("href") || "";
  if (!h || lang === "ja" || LANG_STORE_OK) return h;
  return h + (h.indexOf("?") === -1 ? "?" : "&") + "lang=" + lang;
}

/* a poster box takes the poster's own shape: portrait posters stay 3:4, a wide
   (landscape) poster gets its ratio instead of two blurred grey bands above and
   below it. The blurred backdrop is painted once the file has loaded, so the
   box never shows as an empty black rectangle in the meantime. */
function setPosterBackdrop(img) {
  const box = img.closest(".arch-poster") || img.parentNode;
  const paint = () => {
    if (!box || !box.getAttribute || !box.getAttribute("data-poster")) return;
    /* the blurred backdrop reuses the WebP the card has already loaded (data-poster
       keeps the JPEG for the full-size viewer, so the JPEG is not fetched twice) */
    const raw = box.getAttribute("data-poster").replace(/\?.*$/, "");
    box.style.setProperty("--poster", "url('" + posterBg(raw) + "')");
    const w = img.naturalWidth, h = img.naturalHeight;
    if (w && h && w / h > 1.08) {
      box.style.setProperty("--arch-ratio", w + " / " + h);
      box.classList.add("is-wide");
    }
  };
  if (img.complete && img.naturalWidth) paint();
  else img.addEventListener("load", paint, { once: true });
}

/* K-LOVERS FES has its own page (klovers.html), newest edition first */
function renderKlovers() {
  window.setTimeout(markZoomPosters, 0);
  const grid = $("#kloversGrid");
  const list = ARCHIVE.filter((p) => p.series === "klovers")
    .slice().sort((a, b) => (a.sort < b.sort ? 1 : a.sort > b.sort ? -1 : 0));
  const cnt = document.getElementById("kloversCount");
  if (cnt) cnt.textContent = String(list.length);
  if (!grid) return;
  grid.innerHTML = list.map((p, i) => `
      <article class="arch-card" id="p-${esc(p.key)}">
        <div class="arch-poster" data-poster="${vurl(p.poster)}">${posterPic(p.poster, "K-LOVERS FES " + p.title, `loading="${i < 8 ? "eager" : "lazy"}" decoding="async"`)}</div>
        <div class="arch-info">
          <h4 class="arch-artist">${esc(p.title)}</h4>
          <p class="arch-meta"><span>${esc(p.date)}</span><span class="arch-venue">${esc(p.venue)}</span></p>
        </div>
      </article>`).join("");
  grid.querySelectorAll(".arch-poster[data-poster] img").forEach(setPosterBackdrop);
}

function pastFiltered() {
  const all = ARCHIVE_LIST
    .slice()
    .sort((a, b) => (a.sort < b.sort ? 1 : a.sort > b.sort ? -1 : 0));
  if (state.pastYear === "all") return all;
  return all.filter((p) => String(p.year) === String(state.pastYear));
}

/* the year buttons come from the archive itself, so a new year (2027, …) appears
   on its own as soon as a show of that year has finished */
function renderArchiveFilters() {
  const years = archiveYears();
  if (state.pastYear !== "all" && years.indexOf(String(state.pastYear)) === -1) state.pastYear = "all";
  const wrap = $("#pastFilters");
  if (!wrap) return;
  const mk = (val, label) =>
    `<button type="button" class="filter${String(val) === String(state.pastYear) ? " is-active" : ""}" data-past-filter="${esc(val)}">${esc(label)}</button>`;
  wrap.innerHTML = mk("all", t("events.pastAll")) + years.map((y) => mk(y, y)).join("");
}

function renderArchive() {
  const grid = $("#pastGrid");
  const all = pastFiltered();
  const counts = [document.getElementById("pastCount"), document.getElementById("archiveCount")];
  const note = document.getElementById("archiveTotalNote");
  if (note) {
    const kl = ARCHIVE.filter((p) => p.series === "klovers").length;
    note.textContent = t("archive.totalNote").replace("{total}", ARCHIVE.length).replace("{kl}", kl);
  }
  if (!grid) {
    /* home: the archive link shows every past show, K-LOVERS FES and the monthly
       series included, so it matches the hero total */
    counts.forEach((c) => { if (c) c.textContent = String(ARCHIVE.length); });
    return;
  }
  grid.innerHTML = all.map((p, i) => {
    /* DMJK shows have a detail page: the poster (and the title) is a link to it,
       and the poster viewer skips these cards (class is-link).
       2026-12-24: the 27 past shows with `detail` (/events/<slug>/ — greeting
       videos + press) work the same way: pressing the poster opens that page
       straight away; the ▶ badge below stays as the visible sign of the link.
       Only the 59 cards without a page open the poster viewer. */
    const pg = p.page || "";
    const detail = p.detail || "";
    const posterHref = pg || detail;
    const detailTxt = ARCH_DETAIL_TXT[lang] || ARCH_DETAIL_TXT.ja;
    const isDetail = !!detail && !pg;
    /* `titleL: { ko, en }` gives a Korean/English title where the data's title
       is descriptive Japanese (e.g. "東京公演"); official show names stay as they are */
    const ttl = (p.titleL && p.titleL[lang]) || p.title;
    const posterLabel = isDetail ? p.artist + " — " + ttl + " · " + detailTxt.open : p.artist + " — " + ttl;
    const poster = p.poster
      ? (posterHref
        ? `<a class="arch-poster is-link" href="${esc(posterHref)}" data-poster="${vurl(p.poster)}"${isDetail ? ` data-ga="archive_detail_click" title="${esc(detailTxt.open)}"` : ""} aria-label="${esc(posterLabel)}">${posterPic(p.poster, p.artist + " — " + ttl, `loading="${i < 8 ? "eager" : "lazy"}" decoding="async"`)}</a>`
        : `<div class="arch-poster" data-poster="${vurl(p.poster)}">${posterPic(p.poster, p.artist + " — " + ttl, `loading="${i < 8 ? "eager" : "lazy"}" decoding="async"`)}</div>`)
      : `<div class="arch-poster"><span class="arch-typo-inner"><span class="arch-typo-mark" aria-hidden="true"></span><span class="arch-typo-name">${esc(p.artist)}</span><span class="arch-typo-year">${esc(p.year)}</span></span></div>`;
    const archTitle = pg ? `<a class="arch-title-link" href="${esc(pg)}">${esc(ttl)}</a>` : esc(ttl);
    const detailBadge = archiveDetailBadge(p);
    return `
      <article class="arch-card${p.poster ? "" : " is-typo"}" id="p-${esc(p.key)}">
        ${poster}
        <div class="arch-info">
          <h4 class="arch-artist">${esc(p.artist)}</h4>
          <p class="arch-title">${archTitle}</p>
          <p class="arch-meta"><span>${esc(p.date)}</span><span class="arch-venue">${esc(p.venue)}</span></p>
          ${detailBadge}
        </div>
      </article>`;
  }).join("");
  /* the blurred backdrop reuses the poster only after the lazy <img> has loaded,
     so posters further down the page are not all downloaded on first open */
  grid.querySelectorAll(".arch-poster[data-poster] img").forEach(setPosterBackdrop);
  counts.forEach((c) => { if (c) c.textContent = String(all.length); });
  markZoomPosters();
  /* the year filter re-renders the grid, so the links are re-localized here */
  localizeLinks();
}

/* ---------- poster viewer (archive + K-LOVERS FES) ----------
   Pressing a poster opens it large, using the same look as the hall gallery.
   ‹ › (or the arrow keys, or a swipe) walk through the posters on screen;
   × , Esc or a press outside the picture closes it. Cards without a poster
   stay as they are. */
const ZOOM_TXT = {
  ja: { open: "拡大して見る", close: "閉じる", prev: "前の写真", next: "次の写真" },
  ko: { open: "크게 보기", close: "닫기", prev: "이전 사진", next: "다음 사진" },
  en: { open: "View larger", close: "Close", prev: "Previous photo", next: "Next photo" }
};
const ZOOM_SEL = "#pastGrid .arch-poster[data-poster]:not(.is-link), #kloversGrid .arch-poster[data-poster]";

function markZoomPosters() {
  $$(ZOOM_SEL).forEach((el) => {
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", el.querySelector("img").alt + " — " + ZOOM_TXT[lang].open);
  });
}

function bindPosterZoom() {
  if (!$("#pastGrid") && !$("#kloversGrid")) return;
  const style = document.createElement("style");
  style.textContent = ZOOM_SEL + "{cursor:zoom-in}" +
    "#pwZoom{z-index:200}#pwZoom .galbox-img{max-height:80vh;height:auto;width:auto;max-width:100%;border:0;background:transparent;box-shadow:none;opacity:0;transition:opacity .18s ease}" +
    "#pwZoom .galbox-img.is-ready{opacity:1}" +
    "#pwZoom .galbox-cap b{color:#fff}#pwZoom .galbox-cap i{color:#c4c4cd}";
  document.head.appendChild(style);

  const arrow = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
  const box = document.createElement("div");
  box.id = "pwZoom";
  box.className = "galbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.innerHTML = '<span class="galbox-count"></span>' +
    `<button type="button" class="galbox-btn galbox-close">${arrow("M6 6l12 12M18 6L6 18")}</button>` +
    `<button type="button" class="galbox-btn galbox-prev">${arrow("M15 5l-7 7 7 7")}</button>` +
    '<figure class="galbox-fig"><img class="galbox-img" alt=""><figcaption class="galbox-cap"><b></b><i></i><a class="galbox-link" href="#" hidden></a></figcaption></figure>' +
    `<button type="button" class="galbox-btn galbox-next">${arrow("M9 5l7 7-7 7")}</button>`;
  document.body.appendChild(box);

  const q = (s) => box.querySelector(s);
  let list = [], at = 0, back = null, touchX = null, imgSeq = 0;
  const isOpen = () => box.classList.contains("is-open");
  const text = (card, s) => { const el = card.querySelector(s); return el ? el.textContent.trim() : ""; };
  /* the viewer reuses one <img>, so the previous poster's pixels would stay on
     screen until the next file arrives. Hide it first, load the new source,
     and reveal it only once that load has decoded. imgSeq drops any late
     callback from a poster the visitor has already moved away from. */
  const paint = () => {
    const poster = list[at], card = poster.closest(".arch-card"), cardImg = poster.querySelector("img"), im = q(".galbox-img");
    const seq = ++imgSeq;
    im.classList.remove("is-ready");
    im.removeAttribute("src");
    im.alt = cardImg.alt;
    im.onload = () => {
      if (seq !== imgSeq) return;
      const reveal = () => { if (seq === imgSeq) im.classList.add("is-ready"); };
      if (im.decode) im.decode().then(reveal, reveal); else reveal();
    };
    im.src = poster.getAttribute("data-poster");
    q(".galbox-cap b").textContent = [text(card, ".arch-artist"), text(card, ".arch-title")].filter(Boolean).join(" — ");
    q(".galbox-cap i").textContent = Array.from(card.querySelectorAll(".arch-meta span")).map((s) => s.textContent).join(" · ");
    /* shows that have their own /events/<slug>/ page (greeting video + press) get
       the same link inside the viewer */
    const gl = q(".galbox-link");
    const dh = archiveDetailHref(card);
    if (dh) {
      gl.setAttribute("href", dh);
      gl.textContent = (ARCH_DETAIL_TXT[lang] || ARCH_DETAIL_TXT.ja).open + " →";
      gl.hidden = false;
    } else {
      gl.hidden = true;
      gl.removeAttribute("href");
    }
    q(".galbox-count").textContent = (at + 1) + " / " + list.length;
    q(".galbox-prev").hidden = q(".galbox-next").hidden = list.length < 2;
  };
  const step = (n) => { at = (at + n + list.length) % list.length; paint(); };
  const open = (poster) => {
    list = $$(ZOOM_SEL);
    at = Math.max(0, list.indexOf(poster));
    back = poster;
    ["close", "prev", "next"].forEach((k) => q(".galbox-" + k).setAttribute("aria-label", ZOOM_TXT[lang][k]));
    paint();
    box.classList.add("is-open");
    document.body.classList.add("is-locked");
    window.setTimeout(() => q(".galbox-close").focus(), 60);
  };
  const close = () => {
    imgSeq++;
    box.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    /* fade the picture out with the backdrop, then leave no poster behind so
       the next open never shows this one (reopening sooner is handled by paint) */
    q(".galbox-img").classList.remove("is-ready");
    window.setTimeout(() => { if (!isOpen()) q(".galbox-img").removeAttribute("src"); }, 320);
    if (back) back.focus({ preventScroll: true });
  };

  document.addEventListener("click", (ev) => {
    const poster = ev.target.closest(ZOOM_SEL);
    if (poster) open(poster);
  });
  box.addEventListener("click", (ev) => {
    if (ev.target.closest(".galbox-prev")) step(-1);
    else if (ev.target.closest(".galbox-next")) step(1);
    else if (ev.target.closest(".galbox-close") || !ev.target.closest(".galbox-img, .galbox-cap")) close();
  });
  document.addEventListener("keydown", (ev) => {
    if (!isOpen()) {
      const poster = ev.target.closest && ev.target.closest(ZOOM_SEL);
      if (poster && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); open(poster); }
      return;
    }
    if (ev.key === "Escape") close();
    else if (ev.key === "ArrowLeft") step(-1);
    else if (ev.key === "ArrowRight") step(1);
    else if (ev.key === "Tab") {
      const btns = Array.from(box.querySelectorAll(".galbox-btn:not([hidden])"));
      const i = btns.indexOf(document.activeElement);
      ev.preventDefault();
      btns[(i + (ev.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
    }
  });
  box.addEventListener("touchstart", (ev) => { touchX = ev.touches.length === 1 ? ev.touches[0].clientX : null; }, { passive: true });
  box.addEventListener("touchend", (ev) => {
    if (touchX === null) return;
    const dx = ev.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 50 && list.length > 1) step(dx < 0 ? 1 : -1);
  }, { passive: true });
}

/* ---------- renderers: stand flowers ---------- */
function renderStandRules() {
  const html = STAND_RULES.map((r, i) => `
    <li>
      <span class="sr-num">${String(i + 1).padStart(2, "0")}</span>
      <div class="sr-body"><b class="sr-t">${esc(r[lang].t)}</b><p class="sr-d">${esc(r[lang].d)}</p></div>
    </li>`).join("");
  ["#standRules", "#standFormRules"].forEach((sel) => {
    const el = $(sel);
    if (el) el.innerHTML = html;
  });
}

/* ---------- renderers: food, drink & gifts ---------- */
function renderGiftGuide() {
  const wrap = $("#giftGuide");
  if (!wrap) return;
  wrap.innerHTML = GIFT_GUIDE.map((g) => {
    const c = g[lang] || g.ja;
    const lists = g.kind === "ok"
      ? `<div>
           <p class="gift-sub">${esc(c.okHead)}</p>
           <ul class="gift-list is-ok">${c.ok.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
         </div>
         <div>
           <p class="gift-sub">${esc(c.ngHead)}</p>
           <ul class="gift-list is-ng">${c.ng.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
         </div>`
      : `<div>
           <p class="gift-sub">${esc(c.liHead)}</p>
           <ul class="gift-list">${c.li.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
         </div>`;
    return `
      <article class="gift-card">
        <div class="gift-head">
          <span class="gift-badge is-${g.kind}">${esc(c.badge)}</span>
        </div>
        <h3 class="gift-t">${esc(c.t)}</h3>
        <p class="gift-d">${esc(c.d)}</p>
        ${lists}
      </article>`;
  }).join("");
}

/* ---------- drawers ---------- */
function openRoot(id) {
  const root = $(id);
  if (!root) return;
  const sc = $(".drawer-scroll", root);
  if (sc) sc.scrollTop = 0;
  root.classList.add("is-open");
  root.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  const drawer = $(".drawer", root);
  setTimeout(() => drawer && drawer.focus(), 60);
}

function closeDrawer() {
  const root = $("#drawerRoot");
  if (!root) return;
  root.classList.remove("is-open");
  root.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  state.openId = null;
}

function guideMarkup() {
  return `
      <div class="dr-section dr-guide">
        <h4>${t("guide.title")}</h4>
        <p class="dr-guide-lead">${t("guide.lead")}</p>
        <div class="guide-list">
          ${GUIDES.map((g, i) => `
            <details class="guide-item">
              <summary><span class="guide-num">${String(i + 1).padStart(2, "0")}</span><b>${esc(g[lang].t)}</b><i aria-hidden="true"></i></summary>
              <ul>${g[lang].li.map((x) => `<li>${escNw(x)}</li>`).join("")}</ul>
            </details>`).join("")}
        </div>
      </div>`;
}

function standHintMarkup(id) {
  return `
      <div class="stand-hint">
        <div>
          <b>${t("stand.hintTitle")}</b>
          <span>${t("stand.hintText")}</span>
        </div>
        <a class="btn btn-line btn-sm" href="${LANG_STORE_OK ? "stand.html?event=" + id : "stand.html?lang=" + lang + "&event=" + id}">${t("stand.ctaShort")}</a>
      </div>`;
}

const GLOBAL_TICKET_TXT = { ja: "海外からの購入", ko: "해외에서 예매", en: "Buy from overseas" };

function openDrawer(id) {
  const e = EVENTS.find((x) => x.id === id);
  if (!e) return;
  const content = $("#drawerContent");
  if (!content) return;
  state.openId = id;
  const addrKey = lang === "ko" ? "addrKo" : lang === "en" ? "addrEn" : "addrJa";
  const cancel = e.cancelBadge ? `<span class="dr-cancel">${esc(e.cancelBadge[lang])}</span>` : "";
  const buy = canShowTicket(e);
  const ticketsMarkup = !buy ? "" : ((e.tickets || []).length > 1 ? e.tickets : [{ url: e.ticket }]).map((k) => `<a class="btn btn-solid" href="${k.url}" target="_blank" rel="noopener">${k.label ? `<span class="nw">${esc(k.label[lang])}</span> ` : ""}${t("events.ticket")}
          <svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>
        </a>`).join("");
  content.innerHTML = `
    <div class="dr-hero" style="--poster:url('${posterBg(e.poster)}')"><figure class="dr-hero-frame">${posterPic(e.poster, e.title, "")}</figure>${cancel}</div>
    <div class="dr-body">
      <div class="dr-kicker">
        <span class="ev-city">${esc(e.cityLabel)}</span>
        <span class="ev-status ${e.status === "soon" ? "is-soon" : ""}">${e.status === "soon" ? t("events.soon") : t("events.onsale")}</span>
      </div>
      <h3 class="dr-title" id="drawerTitle">${esc(e.title)}</h3>
      <p class="dr-sub">${escNw(e.sub[lang])}</p>

      <div class="dr-section">
        <h4>${t("labels.sessions")}</h4>
        <ul class="dr-list">
          ${e.dates.map((d) => `<li>${escNw(d[lang])}</li>`).join("")}
        </ul>
      </div>

      <div class="dr-section">
        <h4>${t("labels.tickets")}</h4>
        <div class="dr-sessions">
          ${e.sessions.map((s) => `
            <div class="dr-session">
              <div class="dr-session-top">
                <span class="dr-session-name">${esc(s.name[lang])}</span>
                <span class="dr-session-price">${esc(s.price)}</span>
              </div>
              <div class="dr-session-time">${sessionTime(s)}</div>
              <div class="dr-session-note">${escNw(s.seat[lang])}${s.note ? " — " + escNw(s.note[lang]) : ""}</div>
            </div>`).join("")}
        </div>
      </div>

      <div class="dr-section">
        <h4>${t("labels.notes")}</h4>
        <ul class="dr-list">${e.notes.map((n) => `<li>${escNw(n[lang])}</li>`).join("")}</ul>
      </div>

      <div class="dr-section">
        <h4>${t("labels.access")}</h4>
        <ul class="dr-list">
          ${e.venues.map((v) => `<li class="dr-venue"><span><b>${esc(v.name)}</b><span class="dr-addr">${addrNw(v[addrKey])}</span></span><a class="dr-map" href="${v.map}" target="_blank" rel="noopener">MAP</a></li>`).join("")}
        </ul>
      </div>

      ${e.dmjk ? guideMarkup() : ""}
      ${e.dmjk ? standHintMarkup(e.id) : ""}

      <div class="dr-actions">
        ${ticketsMarkup}
        ${buy && e.ticketGlobal ? `<a class="btn btn-line" href="${e.ticketGlobal}" target="_blank" rel="noopener">${GLOBAL_TICKET_TXT[lang]}</a>` : ""}
        <a class="btn btn-line" href="${e.venues[0].map}" target="_blank" rel="noopener">${t("events.access")}</a>
      </div>
      <p class="dr-note">${buy && e.ticketNote ? esc(e.ticketNote[lang]) + "　—　" : ""}${esc(e.priceLabel[lang])}</p>
    </div>`;

  openRoot("#drawerRoot");
}

/* ---------- artist detail (same drawer as the events) ---------- */
function openArtist(id) {
  const a = (typeof ARTISTS !== "undefined" ? ARTISTS : []).find((x) => x.id === id);
  const content = $("#drawerContent");
  if (!a || !content) return;
  state.openId = "artist:" + id;
  const kp = (h) => h.replace(/K-POP|K-LOVERS FES|buzz K|\d{1,2}時~\d{1,2}時\d{1,2}分|\d{1,2}시~\d{1,2}시 \d{1,2}분/g, (m) => `<span class="nw">${m}</span>`);
  const pics = a.gallery || [a.photo];
  content.innerHTML = `
    <div class="dr-hero dr-hero-artist" style="--poster:url('${vurl(pics[0])}')"><figure class="dr-hero-frame"><img src="${vurl(pics[0])}" alt="${esc(a.name)}"></figure></div>
    <div class="dr-body">
      <div class="dr-kicker"><span class="ev-city">ARTIST</span><span class="artist-role">${esc(a.role[lang])}</span></div>
      <h3 class="dr-title" id="drawerTitle">${esc(a.name)}${a.kana[lang] ? ` <small class="dr-kana">${esc(a.kana[lang])}</small>` : ""}</h3>
      <p class="dr-sub">${kp(esc(a.lead[lang]))}</p>
      ${igLink(a, "artist-sns")}
      ${a.detail.map((d) => `
      <div class="dr-section">
        <h4>${esc(d.h[lang])}</h4>
        <ul class="dr-list">${d.li[lang].map((x) => `<li>${kp(escNw(x))}</li>`).join("")}</ul>
      </div>`).join("")}
      ${pics.length > 1 ? `
      <div class="dr-section">
        <h4>PHOTO</h4>
        <div class="dr-artist-gallery${a.galleryWide ? " dr-artist-gallery-wide" : ""}${a.galleryLead ? " dr-artist-gallery-lead" : ""}">${pics.slice(1).map((src) => `<img src="${vurl(src)}" alt="${esc(a.name)}" loading="lazy" decoding="async">`).join("")}</div>
      </div>` : ""}
      <div class="dr-actions">
        ${igLink(a, "btn btn-line")}
        <a class="btn btn-solid" href="#contact" data-drawer-close data-ga="artist_contact">${esc(t("artists.contact"))}
          <svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>
        </a>
      </div>
    </div>`;
  openRoot("#drawerRoot");
  if (window.gtag) try { gtag("event", "artist_open", { artist: id }); } catch (e) { /* ignore */ }
}

/* ---------- stand flowers: pick a show, get its date and venue ----------
   The show name box appears only for "another show". The days come from `standDays` on the event (or `showDates` for a series, or
   the single date of a one-day show). Choosing a show fills the show name; the
   date becomes a list of that show's days, picked automatically when only one
   is left. The picker itself has no `name`, so what gets sent is unchanged.
   stand.html?event=<id> opens with that show already chosen. */
const STAND_TXT = {
  ja: { show: "公演を選ぶ", none: "選択してください", other: "その他の公演（直接入力）", day: "公演日を選んでください", venue: "会場を選んでください" },
  ko: { show: "공연 선택", none: "선택해 주세요", other: "그 밖의 공연 (직접 입력)", day: "공연일을 선택해 주세요", venue: "공연장을 선택해 주세요" },
  en: { show: "Choose a show", none: "Please select", other: "Another show (type it in)", day: "Please choose the show date", venue: "Please choose the venue" }
};

function standDaysOf(e) {
  const list = e.standDays ||
    (e.showDates ? e.showDates.map((d) => ({ d: d, v: "PLUSWIN HALL OSAKA" }))
      : e.startDate && e.startDate === e.endDate ? [{ d: e.startDate, v: (e.venues[0] || {}).name }] : []);
  /* flowers and gifts are by advance application only: a show that is on
     today (Japan time) can no longer be chosen, only days from tomorrow on */
  const today = tokyoToday();
  return list.filter((x) => x.d > today);
}

function standDayLabel(x) {
  const p = x.d.split("-").map(Number);
  const w = new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay();
  const day = lang === "ko" ? `${p[0]}년 ${p[1]}월 ${p[2]}일 (${"일월화수목금토"[w]})`
    : lang === "en" ? `${x.d} (${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][w]})`
      : `${p[0]}年${p[1]}月${p[2]}日（${"日月火水木金土"[w]}）`;
  return day + " · " + x.v;
}

function renderStandPicker() {
  const form = $("#standForm");
  if (!form) return;
  const perf = $("#s-perf"), date = $("#s-date"), venue = $("#s-venue"), venueName = $("#s-venue-name");
  if (!perf || !date || !venue || !venueName) return;
  const dateBox = date.closest(".field");
  let show = $("#s-show"), day = $("#s-day");

  const setValue = (el, value) => {
    el.value = value;
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const chosen = () => STAND_EVENTS.find((e) => e.id === show.value);
  /* The venue list offers the real venues: those of the chosen show, or, for a
     show typed by hand, every venue on the schedule plus "another venue". What
     is sent stays as before ("hall", or "other" with the venue name), so the
     name box is only needed for "another venue". */
  const HALL = "PLUSWIN HALL OSAKA";
  const venuesOf = (events) => Array.from(new Set([].concat(...events.map((e) => standDaysOf(e).map((x) => x.v)))));
  const pickedVenue = () => {
    const o = venue.options[venue.selectedIndex];
    return o ? o.dataset.name || "" : "";
  };
  const selectVenue = (name) => {
    const i = Array.from(venue.options).findIndex((o) => (o.dataset.name || "") === name);
    venue.selectedIndex = i < 0 ? 0 : i;
    venueName.value = venue.value === "other" && name ? name : "";
  };
  const fillVenues = (keep) => {
    const e = chosen();
    let names = e ? venuesOf([e]) : [];
    const listed = names.length > 0;
    if (!listed) names = venuesOf(STAND_EVENTS).sort((a, b) => (b === HALL) - (a === HALL));
    if (!listed && !names.includes(HALL)) names.unshift(HALL);
    venue.required = listed;
    venue.innerHTML = (listed && names.length > 1 ? `<option value="">${STAND_TXT[lang].venue}</option>` : "") +
      names.map((n) => `<option value="${n === HALL ? "hall" : "other"}" data-name="${esc(n)}">${esc(n)}</option>`).join("") +
      (listed ? "" : `<option value="other">${esc(t("stand.fVenueOther"))}</option>`);
    const typed = venueName.value;
    if (keep === undefined) selectVenue(listed && names.length > 1 ? "" : names[0]);
    else {
      selectVenue(keep);
      if (!keep && !listed && typed) venueName.value = typed;
    }
  };
  const syncBoxes = () => {
    venueName.closest(".field").hidden = !(venue.value === "other" && !pickedVenue());
    perf.closest(".field").hidden = show.value !== "other";
  };
  /* the time list narrows to that day's start times, earliest already chosen
     (flowers have to be in before the first one); with no show picked it goes
     back to the full list. Deferred, because on first load fields.js has not
     turned the time input into a list yet. */
  const setTime = (times) => window.setTimeout(() => {
    const time = $("#s-time");
    if (!time || time.tagName !== "SELECT") return;
    if (!time.pwAll) time.pwAll = time.innerHTML;
    if (times && times.length) {
      time.innerHTML = times.map((v) => `<option value="${v}">${v}</option>`).join("");
      time.value = times[0];
      time.pwNarrowed = true;
    } else if (time.pwNarrowed) {
      time.innerHTML = time.pwAll;
      time.value = "";
      time.pwNarrowed = false;
    }
  }, 0);
  const applyDay = () => {
    const e = chosen();
    if (!e) return;
    const x = standDaysOf(e).find((i) => i.d === day.value);
    setValue(date, x ? x.d : "");
    setTime(x && x.t);
    if (x) selectVenue(x.v);
    syncBoxes();
  };
  /* with a venue chosen, only that venue's days are listed */
  const fillDays = (keep) => {
    const e = chosen();
    const all = e ? standDaysOf(e) : [];
    const here = all.filter((x) => x.v === pickedVenue());
    const list = here.length ? here : all;
    dateBox.classList.toggle("is-show-day", list.length > 0);
    day.hidden = !list.length;
    day.disabled = !list.length;
    day.innerHTML = (list.length > 1 ? `<option value="">${STAND_TXT[lang].day}</option>` : "") +
      list.map((x) => `<option value="${x.d}">${esc(standDayLabel(x))}</option>`).join("");
    if (keep && list.some((x) => x.d === keep)) day.value = keep;
  };

  if (!show) {
    const style = document.createElement("style");
    style.textContent = ".field.is-show-day .pwdate,.field.is-show-day input[type=date]{display:none}.field select[hidden],.field[hidden]{display:none}";
    document.head.appendChild(style);
    const box = document.createElement("div");
    box.className = "field field-wide";
    box.innerHTML = '<label for="s-show"></label><select id="s-show"></select>';
    const perfBox = perf.closest(".field");
    perfBox.parentNode.insertBefore(box, perfBox);
    show = box.querySelector("select");
    show.required = true;
    day = document.createElement("select");
    day.id = "s-day";
    day.required = true;
    day.hidden = true;
    day.disabled = true;
    dateBox.appendChild(day);
    show.addEventListener("change", () => {
      const e = chosen();
      if (e) setValue(perf, e.title);
      else if (show.dataset.filled) setValue(perf, "");
      if (!e && show.dataset.filled) setValue(date, "");
      show.dataset.filled = e ? "1" : "";
      venueName.value = "";
      fillVenues();
      fillDays();
      if (!e) setTime(null);
      applyDay();
      syncBoxes();
    });
    day.addEventListener("change", applyDay);
    venue.addEventListener("change", () => {
      venueName.value = venue.value === "other" ? pickedVenue() : "";
      if (chosen()) {
        fillDays(day.value);
        applyDay();
      }
      syncBoxes();
    });
    form.addEventListener("reset", () => window.setTimeout(() => {
      show.value = ""; show.dataset.filled = "";
      venueName.value = "";
      fillVenues(); fillDays(); setTime(null); syncBoxes();
    }, 0));
  }

  const first = !show.options.length;
  const keepShow = first ? new URLSearchParams(window.location.search).get("event") : show.value;
  const keepDay = day.value;
  const keepVenue = first ? undefined : pickedVenue();
  const txt = STAND_TXT[lang];
  show.parentNode.querySelector("label").innerHTML = `<span>${txt.show}</span> <i>*</i>`;
  day.setAttribute("aria-label", txt.day);
  show.innerHTML = `<option value="">${txt.none}</option>` +
    /* a show whose last day is today or earlier has no day left to apply for */
    STAND_EVENTS.filter((e) => !(e.standDays || e.showDates) || standDaysOf(e).length > 0)
      .map((e) => `<option value="${e.id}">${esc(e.title)}</option>`).join("") +
    `<option value="other">${txt.other}</option>`;
  if (keepShow && Array.from(show.options).some((o) => o.value === keepShow)) show.value = keepShow;
  if (first && chosen()) show.dispatchEvent(new Event("change"));
  else {
    fillVenues(keepVenue);
    fillDays(keepDay);
  }
  syncBoxes();
}

/* ---------- language ---------- */
function updateUrl() {
  if (window.location.protocol === "file:") return;
  try {
    const url = new URL(window.location.href);
    /* the chosen language is kept in localStorage, so the address stays
       clean (no ?lang=). Only when the browser cannot store anything (some
       private modes) does the address keep ?lang=ko / ?lang=en. */
    if (lang && lang !== "ja" && !LANG_STORE_OK) url.searchParams.set("lang", lang);
    else url.searchParams.delete("lang");
    url.searchParams.delete("theme");
    const q = url.searchParams.toString();
    history.replaceState(history.state, "", url.pathname + (q ? "?" + q : "") + url.hash);
  } catch (err) { /* ignore */ }
}

function renderPage() {
  renderEvents();
  renderArchive();
  renderKlovers();
  renderArchiveStrip();
  renderShowCount();
  renderEventJsonLd();
  renderPillars();
  renderPress();
  renderArchivePress();
  renderArtists();
  renderNextChip();
  renderStandRules();
  renderStandPicker();
  renderGiftGuide();
  if (typeof renderHallExtras === "function") renderHallExtras();
}

function setLang(next) {
  if (!LANGS.includes(next)) next = "ja";
  lang = next;
  try {
    localStorage.setItem(LANG_KEY, lang);
    localStorage.setItem(LANG_KEY + ".chosen", "1");
  } catch (err) { /* ignore */ }
  applyStatic();
  renderPage();
  if (state.openId) {
    /* re-render the open detail in the new language, keeping the reader's place */
    const sc = $("#drawerRoot .drawer-scroll");
    const y = sc ? sc.scrollTop : 0;
    if (state.openId.startsWith("artist:")) openArtist(state.openId.slice(7));
    else openDrawer(state.openId);
    if (sc) sc.scrollTop = y;
  }
  localizeLinks();
  updateUrl();
  document.dispatchEvent(new CustomEvent("pw:lang", { detail: { lang: lang } }));
}

function initialLang() {
  const rawQ = new URLSearchParams(window.location.search).get("lang");
  const alias = { kr: "ko", jp: "ja" };
  const q = rawQ ? (alias[rawQ.toLowerCase()] || rawQ.toLowerCase()) : "";
  if (q && LANGS.includes(q)) {
    const v = q;
    try {
      localStorage.setItem(LANG_KEY, v);
      localStorage.setItem(LANG_KEY + ".chosen", "1");
    } catch (e) { /* private mode */ }
    return v;
  }
  /* Japanese is the site's main language: a visitor who has not pressed a
     language button sees Japanese, whatever language the phone or browser is
     set to (a Korean phone used to open the whole site in Korean). Once a
     visitor has chosen a language themselves, that choice is kept. */
  try {
    const chosen = localStorage.getItem(LANG_KEY + ".chosen");
    const saved = localStorage.getItem(LANG_KEY);
    if (chosen === "1" && saved && LANGS.includes(saved)) return saved;
  } catch (e) { /* private mode */ }
  return "ja";
}

/* ---------- forms ----------
   Every enquiry (hall rental, stand flowers, the quote request) is sent to
   one Google Apps Script web app run by pluswin.jp, which mails the desk
   (hallrental@ / contact@), replies to the visitor from the same address and
   logs the row to a Google sheet. This is the only form-delivery route — the
   same one the privacy policy describes. A pre-filled mailto: link is always
   offered as a fallback when the request fails. */
const FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbyMo3iymX4kmf8_NSc44t8HKnFEEO60MFJCpA0qTf2I9lH2WmE3HGLT-1kgi8t5mFFa/exec";
window.PLUSWIN_FORM_ENDPOINT = FORM_ENDPOINT;

/* POST as application/x-www-form-urlencoded (a "simple" request: no CORS
   preflight); Apps Script answers with JSON that the page can read. */
function postToEndpoint(data) {
  const body = new URLSearchParams();
  Object.keys(data).forEach((k) => body.append(k, data[k]));
  return fetch(FORM_ENDPOINT, { method: "POST", body })
    .then((r) => r.json())
    .then((j) => { if (!j || !j.ok) throw new Error((j && j.error) || "failed"); return j; });
}
window.PLUSWIN_POST = postToEndpoint;

function sentPageUrl(from) {
  const base = window.location.pathname.replace(/[^/]*$/, "");
  return base + "assets/sent.html?from=" + from + "&lang=" + lang;
}

function formPairs(form) {
  const fd = new FormData(form);
  const rows = [];
  fd.forEach((v, k) => {
    if (k.charAt(0) === "_") return;
    const value = String(v).trim();
    if (value) rows.push([k, value]);
  });
  return rows;
}

function mailtoFrom(form, subject, mail) {
  const body = formPairs(form).map(([k, v]) => `${k}: ${v}`).join("\n");
  return `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function showFormMsg(msg, kind, text, mailto, mail) {
  if (!msg) return;
  msg.className = "form-msg is-on is-" + kind;
  msg.innerHTML = `<span class="fm-ic" aria-hidden="true"></span><span class="fm-t">${esc(text)}</span>` +
    (mailto ? ` <a class="fm-link" href="${mailto}">${esc(t("form.fallback"))} · ${mail}</a>` : "");
}

function bindMailForm(form, opts) {
  if (!form) return;
  const mail = opts.mail || MAIL_CONTACT;
  const msg = document.getElementById(opts.msgId);
  const btn = form.querySelector('button[type="submit"]');
  const label = btn ? btn.querySelector("span") : null;

  /* anti-spam: the off-screen trap field (_honey) must stay empty, and the
     visitor must tick the "not a sales enquiry" box before anything is sent */
  const honey = form.querySelector('input[name="_honey"]');
  const nonSales = form.querySelector("input[data-nonsales]");
  const needNonSalesKey = opts.needNonSalesKey || "form.needNonSales";
  const syncNonSales = () => {
    if (!nonSales) return;
    nonSales.setCustomValidity(nonSales.checked ? "" : t(needNonSalesKey));
  };
  if (nonSales) {
    syncNonSales();
    nonSales.addEventListener("change", syncNonSales);
    document.addEventListener("pw:lang", syncNonSales);
  }

  const subjectNow = () => {
    const fd = new FormData(form);
    const key = opts.subjectField;
    const value = key ? (fd.get(key) || "").toString().trim() : "";
    return opts.subject(value);
  };

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    /* a bot that filled the hidden trap gets the normal success page and the
       endpoint is never called */
    if (honey && String(honey.value || "").trim()) {
      window.location.href = sentPageUrl(document.body.getAttribute("data-page") || "hall");
      return;
    }
    if (nonSales && !nonSales.checked) {
      showFormMsg(msg, "err", t(needNonSalesKey), null, mail);
      nonSales.focus();
      return;
    }
    const subject = subjectNow();
    const data = { _form: opts.formKey, _subject: subject };
    new FormData(form).forEach((v, k) => {
      if (k.charAt(0) === "_" && k !== "_honey") return;
      data[k] = String(v);
    });
    // the desk mail should read the venue in words, not the select's code
    // ("hall" / "other"); "other" shows the venue name the visitor typed
    if (data["会場 / Venue"] === "hall") data["会場 / Venue"] = "PLUSWIN HALL OSAKA";
    else if (data["会場 / Venue"] === "other") {
      data["会場 / Venue"] = (data["会場名 / Venue name"] || "").trim() || "その他 / Other";
    }
    if (btn) { btn.disabled = true; btn.classList.add("is-loading"); btn.classList.remove("is-done"); }
    if (label) label.textContent = t("form.sending");
    form.setAttribute("aria-busy", "true");
    if (msg) msg.classList.remove("is-on");
    postToEndpoint(data)
      .then(() => { window.location.href = sentPageUrl(document.body.getAttribute("data-page") || "hall"); })
      .catch(() => {
        if (btn) { btn.disabled = false; btn.classList.remove("is-loading"); }
        form.removeAttribute("aria-busy");
        if (label) label.textContent = t(opts.submitKey);
        showFormMsg(msg, "err", t("form.fail"), mailtoFrom(form, subject, mail), mail);
      });
  });
}

function bindRentalForm() {
  bindMailForm($("#rentalForm"), {
    msgId: "rentalMsg",
    formKey: "rental",
    submitKey: "form.submit",
    mail: MAIL_RENTAL,
    subjectField: "お名前 / Name",
    subject: (name) => `[PLUSWIN HALL OSAKA] レンタル相談 — ${name || "(no name)"}`
  });
}

function bindStandForm() {
  bindMailForm($("#standForm"), {
    msgId: "standMsg",
    formKey: "stand",
    submitKey: "stand.submit",
    needNonSalesKey: "stand.needNonSales",
    mail: MAIL_CONTACT,
    subjectField: "公演名・出演者名 / Show",
    subject: (perf) => `[PLUSWIN] 祝花・差し入れ申請 — ${perf || "(no title)"}`
  });
}

/* ---------- floating "back to top" ----------
   The hall page is several phone screens long, so a small round ↑ sits in
   the bottom-right corner once the visitor has scrolled past the first
   section. It is built here (not in each page's HTML) so all five pages get
   it from one place; its label goes through the same translation pass as
   the rest of the chrome. */
function ensureTopButton() {
  if ($("#toTopBtn")) return;
  const btn = document.createElement("button");
  btn.id = "toTopBtn";
  btn.type = "button";
  btn.className = "to-top-btn";
  btn.setAttribute("data-i18n-aria", "footer.toTop");
  btn.setAttribute("aria-label", t("footer.toTop"));
  btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
  btn.addEventListener("click", () => {
    let reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (err) { /* ignore */ }
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
  document.body.appendChild(btn);
}

/* ---------- interactions ---------- */
function bind() {
  $$("[data-lang-btn]").forEach((b) => {
    b.addEventListener("click", () => setLang(b.getAttribute("data-lang-btn")));
  });

  document.addEventListener("click", (ev) => {
    if (ev.target.closest("[data-stand-close]")) {
      const root = $("#standRoot");
      if (root) { root.classList.remove("is-open"); root.setAttribute("aria-hidden", "true"); document.body.classList.remove("is-locked"); }
      return;
    }
    const opener = ev.target.closest("[data-open]");
    if (opener) { ev.preventDefault(); openDrawer(opener.getAttribute("data-open")); return; }
    const artistBtn = ev.target.closest("[data-artist]");
    if (artistBtn) { ev.preventDefault(); openArtist(artistBtn.getAttribute("data-artist")); return; }
    if (ev.target.closest("[data-drawer-close]")) { closeDrawer(); return; }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      closeDrawer();
      const nav = $("#mainNav");
      if (nav && nav.classList.contains("is-open")) toggleMenu(false);
    }
  });

  const pastFilters = $("#pastFilters");
  if (pastFilters) {
    pastFilters.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-past-filter]");
      if (!btn) return;
      state.pastYear = btn.getAttribute("data-past-filter");
      renderArchiveFilters();
      renderArchive();
    });
  }

  const header = $("#siteHeader");
  ensureTopButton();
  const toTop = $("#toTopBtn");
  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    if (toTop) {
      toTop.classList.toggle("is-on", window.scrollY > 400);
      /* the footer has its own "back to top" link: step aside near the bottom of every page */
      const nearEnd = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 160;
      toTop.classList.toggle("is-hidden-foot", nearEnd);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();


  const toggle = $("#menuToggle");
  const nav = $("#mainNav");
  function toggleMenu(force) {
    if (!nav || !toggle) return;
    const open = force !== undefined ? force : !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("is-locked", open);
  }
  if (toggle) toggle.addEventListener("click", () => toggleMenu());
  $$("#mainNav a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal").forEach((el) => io.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("is-in"));
  }

  bindRentalForm();
  bindStandForm();
  if (typeof bindAvail === "function") bindAvail();
  if (typeof bindHallWidgets === "function") bindHallWidgets();
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  lang = initialLang();
  try { localStorage.setItem(LANG_KEY, lang); } catch (err) { /* ignore */ }
  ensureTopButton();
  applyStatic();
  renderPage();
  localizeLinks();
  bind();
  bindPosterZoom();
  updateUrl();
  document.dispatchEvent(new CustomEvent("pw:lang", { detail: { lang: lang } }));
  landOnTarget();
});

/* old Wix addresses arrive here through 404.html with the artist already found:
   #event-ken     -> home, the events list, with that show's detail opened
   #artist-nami   -> home, that artist's card, with the artist detail opened
   #p-yeeun       -> archive / K-LOVERS FES, that show's card centred and marked
   any other hash keeps the usual behaviour */
function landOnTarget() {
  const h = decodeURIComponent((location.hash || "").slice(1));
  let m = /^event-([\w-]+)$/.exec(h);
  if (m && document.getElementById("eventGrid")) {
    landOnHash("events");
    if (ACTIVE_EVENTS.some((e) => e.id === m[1])) openDrawer(m[1]);
    return;
  }
  m = /^artist-([\w-]+)$/.exec(h);
  if (m && document.getElementById(h)) {
    landOnHash(h, "center");
    openArtist(m[1]);
    return;
  }
  if (/^p-[\w-]+$/.test(h)) {
    const card = document.getElementById(h);
    if (card) {
      card.classList.add("is-target");
      landOnHash(h, "center");
      return;
    }
  }
  landOnHash();
}

/* arriving from another page with #contact / #rental-form: content is rendered
   by script and images keep loading, so the target is placed again once the
   layout settles; everything down to the target is shown at once */
function landOnHash(target, block) {
  const id = target || decodeURIComponent((location.hash || "").slice(1));
  if (!id || !/^[\w-]+$/.test(id)) return;
  const place = () => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    $$(".reveal").forEach((r) => { if (r.getBoundingClientRect().top + window.scrollY < top + window.innerHeight) r.classList.add("is-in"); });
    el.scrollIntoView({ block: block || "start" });
  };
  place();
  window.addEventListener("load", () => { place(); window.setTimeout(place, 350); }, { once: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
}

/* drawer: show the strip behind the close button once the content scrolls */
document.addEventListener("scroll", (ev) => {
  const sc = ev.target;
  if (!sc.classList || !sc.classList.contains("drawer-scroll")) return;
  const d = sc.closest(".drawer");
  if (d) d.classList.toggle("is-scrolled", sc.scrollTop > 30);
}, true);
