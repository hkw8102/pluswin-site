/* PLUSWIN HALL OSAKA under its own address (www.pluswin-hall.com).
   The pluswin-hall repository's index.html fetches https://www.pluswin.net/hall.html
   and writes it into the page with <base href="https://www.pluswin.net/"> and this
   file first, so the hall page has one source (hall.html here) and the address bar
   keeps www.pluswin-hall.com. Search engines are pointed at
   https://www.pluswin.net/hall.html by the page's canonical link.

   With <base> pointing at www.pluswin.net, three things would leave the hall
   address, so they are kept here:
     · "#access"-style jump links → stay on this page;
     · links to hall.html → www.pluswin-hall.com/ (same page);
     · history.replaceState("/…") from site.js / theme.js → this address.
   Links to the other pages of www.pluswin.net carry ?lang= when a language was
   chosen here (localStorage is per address); that page saves it and hides it.
   Does nothing on www.pluswin.net itself. */
(function () {
  "use strict";
  var MAIN = "https://www.pluswin.net";
  if (location.origin === MAIN || location.protocol === "file:") return;
  var HERE = location.origin;

  /* relative URLs in replaceState/pushState → this address, not the <base> */
  ["replaceState", "pushState"].forEach(function (name) {
    var orig = history[name];
    if (typeof orig !== "function") return;
    history[name] = function (state, title, url) {
      if (url != null && url !== "") {
        try { url = new URL(String(url), location.href).href; } catch (e) { /* keep */ }
      }
      return orig.call(history, state, title, url);
    };
  });

  function chosenLang() {
    try {
      if (localStorage.getItem("pluswin.lang.chosen") !== "1") return "";
      var l = localStorage.getItem("pluswin.lang") || "";
      return /^(ja|ko|en)$/.test(l) ? l : "";
    } catch (e) { return ""; }
  }

  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a) return;
    var raw = a.getAttribute("href") || "";

    /* jump links inside the page */
    if (raw.charAt(0) === "#") {
      ev.preventDefault();
      if (raw.length > 1) location.hash = raw;
      return;
    }

    var u;
    try { u = new URL(a.href); } catch (e) { return; }
    if (u.origin !== MAIN) return;
    if (!/^\/([a-z0-9_-]+\.html)?$/i.test(u.pathname)) return; /* pages only, not files */

    if (u.pathname === "/hall.html") {
      a.setAttribute("href", HERE + "/" + u.hash);
      return;
    }
    var l = chosenLang();
    if (l && !u.searchParams.has("lang")) {
      u.searchParams.set("lang", l);
      a.setAttribute("href", u.href);
    }
  }, true);
})();
