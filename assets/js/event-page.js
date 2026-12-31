/* ============================================================
   PLUSWIN — event detail page (/events/<slug>/)

   One page per DMJK show. The page's own copy (title, perks menu,
   X greeting video) is written in the HTML in all three languages
   (ja / ko / en) as .l-ja / .l-ko / .l-en blocks; this file switches
   them with <html data-lang>, and renders the parts that already
   live in data.js — schedule, notes, venues, DMJK guidelines, the
   flower/gift link and the press list — in the current language.

   Needs data.js and i18n-extra.js loaded before it (same as the
   home page), so T (UI strings), EVENTS, GUIDES and PRESS are shared.
   ============================================================ */
(function () {
  "use strict";

  var LANGS = ["ja", "ko", "en"];
  var LANG_KEY = "pluswin.lang";
  var lang = "ja";
  var pageId = (document.body && document.body.dataset.event) || "";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function dictLookup(dict, key) {
    if (dict[key] !== undefined) return dict[key];
    if (key.indexOf(".") !== -1) {
      var parts = key.split("."), cur = dict;
      for (var i = 0; i < parts.length; i++) {
        if (cur == null) return undefined;
        cur = cur[parts[i]];
      }
      if (cur !== undefined) return cur;
    }
    return undefined;
  }
  function t(key) {
    var v = dictLookup(T[lang], key);
    if (v !== undefined) return v;
    var f = dictLookup(T.ja, key);
    return f !== undefined ? f : key;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function escNw(s) {
    return esc(s)
      .replace(/(\d{1,4}[:\/.]\d{1,2}(?:[:\/.]\d{1,2})?(?:\s?[（(][^()（）]{1,10}[)）])?(?:\s\d{1,2}:\d{2})?(?:\s?[~〜–-](?:\s?\d{1,2}:\d{2})?)?|【[^【】]{1,24}】|[（(][^()（）]{1,16}[)）])/g, '<span class="nw">$1</span>')
      .replace(/([·・])(?=<span class="nw">)/g, "$1<wbr>");
  }
  function sessionTime(s) {
    var o = String(s.open).split(/\s*\/\s*/), st = String(s.start).split(/\s*\/\s*/);
    return st.map(function (v, i) {
      return '<span class="nw"><b>' + esc(v) + "</b> " + t("labels.start") + "<i>" + t("labels.open") + " " + esc(o[i] || o[0]) + "</i></span>";
    }).join("");
  }
  function addrNw(a) {
    return String(a).split(/\s+/).map(function (w) { return '<span class="nw">' + esc(w) + "</span>"; }).join(" ");
  }
  function tokyoToday() {
    try {
      var q = new URLSearchParams(window.location.search).get("today");
      if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    } catch (e) { /* ignore */ }
    try {
      var f = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
      if (/^\d{4}-\d{2}-\d{2}$/.test(f)) return f;
    } catch (e) { /* ignore */ }
    return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
  }
  function isPastShow(e) {
    if (!e) return true;
    if (e.status === "ended") return true;
    return !!(e.endDate && e.endDate < tokyoToday());
  }
  function canShowTicket(e) {
    return !isPastShow(e) && ((e.tickets || []).length > 0 || !!e.ticket);
  }

  /* same self-switching as site.js: saleStart turns "soon" into "on sale",
     `later` swaps the dates/sessions when a second sale opens */
  function applySales() {
    var now = Date.now();
    EVENTS.forEach(function (e) {
      if (e.status !== "soon" || !e.saleStart || !(now >= Date.parse(e.saleStart))) return;
      e.status = "onsale";
      if (e.onSaleNote && now >= Date.parse(e.saleNoteFrom || e.saleStart)) e.ticketNote = e.onSaleNote;
    });
    EVENTS.forEach(function (e) {
      (e.later || []).forEach(function (u) { if (now >= Date.parse(u.from)) Object.assign(e, u.set); });
    });
  }
  function currentEvent() {
    var list = (typeof EVENTS !== "undefined" ? EVENTS : []);
    return list.filter(function (e) { return e.id === pageId; })[0] || null;
  }


  /* a page whose show is over never keeps "on sale" or a buy button at the top,
     even when nobody has edited the HTML by hand yet (same rule as site.js):
     the status turns to 終了, the ticket buttons and sales note are hidden and
     the "this show has ended" note with the archive link takes their place */
  /* the hero poster's alt text is written in Japanese ("— 公演ポスター");
     give it the page language */
  function localizePosterAlt() {
    var img = $(".evp-poster img");
    if (!img) return;
    var base = img.getAttribute("data-alt-base");
    if (!base) {
      base = (img.getAttribute("alt") || "").replace(/\s*—\s*公演ポスター\s*$/, "");
      img.setAttribute("data-alt-base", base);
    }
    var word = { ja: "公演ポスター", ko: "공연 포스터", en: "show poster" }[lang] || "公演ポスター";
    img.setAttribute("alt", base + " — " + word);
  }
  function guardEndedHero() {
    var e = currentEvent();
    if (!e || !isPastShow(e)) return;
    var st = $(".evp-kicker .ev-status");
    if (st && !st.classList.contains("is-ended")) {
      st.classList.add("is-ended");
      st.innerHTML = '<span class="l-ja" lang="ja">終了</span><span class="l-ko" lang="ko">종료</span><span class="l-en" lang="en">Ended</span>';
    }
    $$(".evp-cta a").forEach(function (a) {
      var h = a.getAttribute("href") || "";
      if (/eplus|livepocket|ticket|t\.pia|l-tike/i.test(h)) a.style.display = "none";
    });
    var note = $(".evp-ticketnote");
    if (note) note.style.display = "none";
    $$(".stand-hint").forEach(function (el) { el.style.display = "none"; });
    var info = $(".evp-hero-info");
    if (info && !$(".evp-ended-note", info)) {
      var box = document.createElement("div");
      box.className = "evp-ended-note";
      box.innerHTML = '<b><span class="l-ja" lang="ja">終了しました</span><span class="l-ko" lang="ko">종료되었습니다</span><span class="l-en" lang="en">This show has ended</span></b>' +
        '<p><span class="l-ja" lang="ja">本公演は終了しました。ご来場ありがとうございました。</span><span class="l-ko" lang="ko">이 공연은 종료되었습니다. 와 주셔서 감사합니다.</span><span class="l-en" lang="en">This show has ended. Thank you for coming.</span></p>' +
        '<p><a class="link-arrow" href="../../archive.html#p-auto-' + esc(e.id) + '"><span class="l-ja" lang="ja">過去公演アーカイブを見る</span><span class="l-ko" lang="ko">과거 공연 아카이브 보기</span><span class="l-en" lang="en">View the past-show archive</span></a></p>';
      info.appendChild(box);
    }
  }

  /* the hero badge follows the same sale clock as the details block: a show
     with `saleStart` flips from 販売予定 to 販売中 at that moment without
     anyone editing the HTML (an ended show is handled by guardEndedHero) */
  function syncHeroStatus() {
    var e = currentEvent();
    if (!e || isPastShow(e)) return;
    var st = $(".evp-kicker .ev-status");
    if (!st) return;
    var soon = e.status === "soon";
    st.classList.toggle("is-soon", soon);
    st.innerHTML = soon
      ? '<span class="l-ja" lang="ja">販売予定</span><span class="l-ko" lang="ko">판매 예정</span><span class="l-en" lang="en">On sale soon</span>'
      : '<span class="l-ja" lang="ja">販売中</span><span class="l-ko" lang="ko">판매 중</span><span class="l-en" lang="en">On sale</span>';
  }

  /* ---------- language ---------- */
  function initialLang() {
    var rawQ = new URLSearchParams(window.location.search).get("lang");
    var alias = { kr: "ko", jp: "ja" };
    var q = rawQ ? (alias[rawQ.toLowerCase()] || rawQ.toLowerCase()) : "";
    if (q && LANGS.indexOf(q) !== -1) {
      try { localStorage.setItem(LANG_KEY, q); localStorage.setItem(LANG_KEY + ".chosen", "1"); } catch (e) { /* private mode */ }
      return q;
    }
    if (!rawQ) {
      try {
        if (localStorage.getItem(LANG_KEY + ".chosen") === "1") {
          var s = localStorage.getItem(LANG_KEY);
          if (s && LANGS.indexOf(s) !== -1) return s;
        }
      } catch (e) { /* private mode */ }
    }
    return "ja";
  }
  /* can this browser keep the chosen language? (not in some private modes) */
  var STORE_OK = (function () {
    try { localStorage.setItem("pluswin.t", "1"); localStorage.removeItem("pluswin.t"); return true; }
    catch (e) { return false; }
  })();
  function updateUrl() {
    if (window.location.protocol === "file:") return;
    try {
      var url = new URL(window.location.href);
      /* the language is kept in localStorage: keep the address clean */
      if (lang && lang !== "ja" && !STORE_OK) url.searchParams.set("lang", lang);
      else url.searchParams.delete("lang");
      url.searchParams.delete("theme");
      var q = url.searchParams.toString();
      history.replaceState(history.state, "", url.pathname + (q ? "?" + q : "") + url.hash);
    } catch (e) { /* ignore */ }
  }
  function localizeLinks() {
    $$("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href || /^(mailto:|tel:|https?:|javascript:|#)/i.test(href)) return;
      if (!/^\.\.\//.test(href)) return;
      if (/[?&]lang=/.test(href)) {
        a.setAttribute("href", (lang === "ja" || STORE_OK) ? href.replace(/([?&])lang=[a-z]{2}&?/, "$1").replace(/[?&](#|$)/, "$1") : href.replace(/([?&])lang=[a-z]{2}/, "$1lang=" + lang));
        return;
      }
      if (lang === "ja" || STORE_OK) return;
      var hashAt = href.indexOf("#");
      var hash = hashAt === -1 ? "" : href.slice(hashAt);
      var path = hashAt === -1 ? href : href.slice(0, hashAt);
      var sep = path.indexOf("?") === -1 ? "?" : "&";
      a.setAttribute("href", path + sep + "lang=" + lang + hash);
    });
  }
  function applyStatic() {
    $$("[data-i18n]").forEach(function (el) {
      var val = dictLookup(T[lang], el.getAttribute("data-i18n"));
      if (val === undefined) return;
      if (val.indexOf("<") !== -1) el.innerHTML = val; else el.textContent = val;
    });
    $$("[data-i18n-ph]").forEach(function (el) {
      var val = dictLookup(T[lang], el.getAttribute("data-i18n-ph"));
      if (val !== undefined) el.setAttribute("placeholder", val);
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      var val = dictLookup(T[lang], el.getAttribute("data-i18n-aria"));
      if (val !== undefined) el.setAttribute("aria-label", val);
    });
    $$("[data-i18n-title]").forEach(function (el) {
      var val = dictLookup(T[lang], el.getAttribute("data-i18n-title"));
      if (val !== undefined) el.setAttribute("title", val);
    });
    var body = document.body;
    var title = body.getAttribute("data-title-" + lang) || body.getAttribute("data-title-ja");
    var desc = body.getAttribute("data-desc-" + lang) || body.getAttribute("data-desc-ja");
    if (title) {
      document.title = title;
      ["og:title", "twitter:title"].forEach(function (k) { var m = $('meta[property="' + k + '"], meta[name="' + k + '"]'); if (m) m.setAttribute("content", title); });
    }
    if (desc) {
      var md = $('meta[name="description"]'); if (md) md.setAttribute("content", desc);
      ["og:description", "twitter:description"].forEach(function (k) { var m = $('meta[property="' + k + '"], meta[name="' + k + '"]'); if (m) m.setAttribute("content", desc); });
    }
    var ogL = $('meta[property="og:locale"]');
    if (ogL) ogL.setAttribute("content", lang === "ko" ? "ko_KR" : lang === "en" ? "en_US" : "ja_JP");
    $$("[data-lang-btn]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang-btn") === lang ? "true" : "false");
    });
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("data-lang", lang);
  }

  /* ---------- event details (schedule, notes, access) from EVENTS ---------- */
  function renderDetails() {
    var wrap = $("#evpDetails");
    var e = currentEvent();
    if (!wrap || !e) return;
    var addrKey = lang === "ko" ? "addrKo" : lang === "en" ? "addrEn" : "addrJa";
    var past = isPastShow(e);
    var statusTxt = past ? (lang === "ko" ? "종료" : lang === "en" ? "Ended" : "終了") : (e.status === "soon" ? t("events.soon") : t("events.onsale"));
    wrap.innerHTML =
      '<div class="evp-d-status' + (past ? " is-ended" : e.status === "soon" ? " is-soon" : "") + '"><span class="evp-dot" aria-hidden="true"></span>' + esc(statusTxt) + "</div>" +
      '<div class="evp-d-grid">' +
        '<div class="evp-d-col">' +
          "<h3>" + esc(t("labels.sessions")) + "</h3>" +
          '<ul class="dr-list evp-dates">' + e.dates.map(function (d) { return "<li>" + escNw(d[lang]) + "</li>"; }).join("") + "</ul>" +
          "<h3>" + esc(t("labels.tickets")) + "</h3>" +
          '<div class="dr-sessions">' + e.sessions.map(function (s) {
            return '<div class="dr-session">' +
              '<div class="dr-session-top"><span class="dr-session-name">' + esc(s.name[lang]) + '</span><span class="dr-session-price">' + esc(s.price) + "</span></div>" +
              '<div class="dr-session-time">' + sessionTime(s) + "</div>" +
              '<div class="dr-session-note">' + escNw(s.seat[lang]) + (s.note ? " — " + escNw(s.note[lang]) : "") + "</div>" +
            "</div>";
          }).join("") + "</div>" +
        "</div>" +
        '<div class="evp-d-col">' +
          "<h3>" + esc(t("labels.notes")) + "</h3>" +
          '<ul class="dr-list">' + e.notes.map(function (n) { return "<li>" + escNw(n[lang]) + "</li>"; }).join("") + "</ul>" +
          "<h3>" + esc(t("labels.access")) + "</h3>" +
          '<ul class="dr-list">' + e.venues.map(function (v) {
            return '<li class="dr-venue"><span><b>' + esc(v.name) + '</b><span class="dr-addr">' + addrNw(v[addrKey]) + "</span></span>" +
              '<a class="dr-map" href="' + esc(v.map) + '" target="_blank" rel="noopener">MAP</a></li>';
          }).join("") + "</ul>" +
        "</div>" +
      "</div>" +
      '<p class="evp-d-foot">' + (canShowTicket(e) && e.ticketNote ? esc(e.ticketNote[lang]) + (lang === "ja" ? " ・ " : " · ") : "") + esc(e.priceLabel[lang]) + "</p>";
  }

  /* ---------- DMJK common guidelines + flower/gift hint ---------- */
  function renderGuides() {
    var wrap = $("#evpGuides");
    if (!wrap || typeof GUIDES === "undefined") return;
    wrap.innerHTML =
      '<p class="evp-guide-lead">' + esc(t("guide.lead")) + "</p>" +
      '<div class="guide-list">' + GUIDES.map(function (g, i) {
        return '<details class="guide-item"><summary><span class="guide-num">' + String(i + 1).padStart(2, "0") + "</span><b>" + esc(g[lang].t) + '</b><i aria-hidden="true"></i></summary><ul>' +
          g[lang].li.map(function (x) { return "<li>" + escNw(x) + "</li>"; }).join("") + "</ul></details>";
      }).join("") + "</div>";
  }
  function renderStandHint() {
    var link = $("#evpStandLink");
    var e = currentEvent();
    if (!link || !e || !(e.dmjk || e.stand)) return;
    link.setAttribute("href", "../../stand.html?event=" + encodeURIComponent(e.id) + (lang !== "ja" && !STORE_OK ? "&lang=" + lang : ""));
  }

  /* ---------- press list for this artist (from PRESS in data.js) ---------- */
  var PRESS_SOURCE_EN = {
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
  var PRESS_SOURCE_KO = {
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
  function renderPress() {
    var sec = $("#evpPress");
    var wrap = $("#evpPressList");
    var e = currentEvent();
    if (!sec || !wrap || !e || typeof PRESS === "undefined") return;
    var items = PRESS.filter(function (p) { return p.artist === e.artist; })
      .map(function (p, i) { return { p: p, i: i }; })
      .sort(function (a, b) {
        if (a.p.date !== b.p.date) { if (!a.p.date) return 1; if (!b.p.date) return -1; return a.p.date < b.p.date ? 1 : -1; }
        return a.i - b.i;
      })
      .map(function (x) { return x.p; });
    if (!items.length) { sec.hidden = true; return; }
    sec.hidden = false;
    var cnt = $("#evpPressCount");
    if (cnt) cnt.textContent = String(items.length);
    wrap.innerHTML = '<ul class="press-list evp-press-list">' + items.map(function (p) {
      return '<li class="press-item"><a class="press-link" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer" data-ga="press_click">' +
        '<span class="press-meta"><span class="press-badges"><span class="press-source">' + esc(pressSource(p)) + "</span></span>" +
        (p.dateLabel ? '<time class="press-date" datetime="' + esc(p.date) + '">' + esc(p.dateLabel) + "</time>" : '<span class="press-date is-empty" aria-hidden="true"></span>') +
        "</span>" +
        '<span class="press-row"><strong class="press-title">' + esc((p.title && (p.title[lang] || p.title.ja)) || "") + '</strong><span class="press-ext" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></span></span>' +
        "</a></li>";
    }).join("") + "</ul>";
  }

  function renderPage() {
    applyStatic();
    renderDetails();
    renderGuides();
    renderStandHint();
    renderPress();
    localizePosterAlt();
  }

  function setLang(next) {
    if (LANGS.indexOf(next) === -1) next = "ja";
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); localStorage.setItem(LANG_KEY + ".chosen", "1"); } catch (e) { /* ignore */ }
    renderPage();
    localizeLinks();
    updateUrl();
  }

  /* ---------- header behaviour (same as the home page) ---------- */
  function bind() {
    $$("[data-lang-btn]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang-btn")); });
    });
    var header = $("#siteHeader");
    var onScroll = function () { if (header) header.classList.toggle("is-scrolled", window.scrollY > 24); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    var toggle = $("#menuToggle");
    var nav = $("#mainNav");
    function toggleMenu(force) {
      if (!nav || !toggle) return;
      var open = force !== undefined ? force : !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("is-locked", open);
    }
    if (toggle) toggle.addEventListener("click", function () { toggleMenu(); });
    $$("#mainNav a").forEach(function (a) { a.addEventListener("click", function () { toggleMenu(false); }); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") toggleMenu(false); });
    /* .reveal fades in when it enters the screen, same as the home page */
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      $$(".reveal").forEach(function (el) { io.observe(el); });
    } else {
      $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    lang = initialLang();
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    applySales();
    guardEndedHero();
    syncHeroStatus();
    renderPage();
    localizeLinks();
    bind();
    updateUrl();
  });
})();
