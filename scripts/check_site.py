#!/usr/bin/env python3
"""PLUSWIN site-wide automated QA check (zero third-party Python deps).

Run before every commit / push:
    python3 scripts/check_site.py

Checks:
  1. JS syntax (node --check) for assets/js/*.js (non-vendor) and inline scripts
  2. CSS brace balance for styles.css and assets/css/estimate.css
  3. HTML integrity: duplicate IDs, broken #hash anchors, <ul class="evp-datelist"> <li> usage
  4. Broken local asset/link references in HTML, data.js, and sitemap.xml
  5. Cache-busting ?v= version consistency across all HTML files
  6. i18n dictionary (ja/ko/en) key parity via Node.js
  7. Untranslated Japanese kana leaks in Korean/English HTML blocks & data.js
  8. Ended-show checks (no InStock JSON-LD or static 販売中 on past event pages)
  9. Event JSON-LD validation (scripts/check_event_jsonld.py)
"""
import datetime
import glob
import json
import os
import re
import shutil
import subprocess
import sys
from html.parser import HTMLParser
from urllib.parse import unquote, urlparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ERRORS = []
WARNINGS = []


def err(msg):
    ERRORS.append(msg)
    print(f"ERROR: {msg}")


def warn(msg):
    WARNINGS.append(msg)
    print(f"WARN : {msg}")


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.refs = []      # (tag, attr, val)
        self.scripts = []   # (type, src, body)
        self._cur_script = None
        self._in_datelist = False
        self._datelist_depth = 0
        self.datelist_bare_spans = 0
        self._lang_stack = []
        self.lang_texts = []  # (cls, text)

    def handle_starttag(self, tag, attrs):
        ad = dict(attrs)
        if "id" in ad and ad["id"]:
            self.ids.append(ad["id"])
        cls = ad.get("class", "")
        classes = cls.split()
        if tag == "ul" and "evp-datelist" in classes:
            self._in_datelist = True
            self._datelist_depth = 1
        elif self._in_datelist:
            if tag == "span" and self._datelist_depth == 1:
                self.datelist_bare_spans += 1
            if tag not in ("img", "source", "br", "hr", "meta", "link", "input"):
                self._datelist_depth += 1

        for lcls in ("l-ja", "l-ko", "l-en"):
            if lcls in classes:
                self._lang_stack.append((tag, lcls, []))
                break

        if tag in ("a", "link", "script", "img", "source", "video", "iframe"):
            for attr in ("href", "src", "poster", "data-src"):
                if ad.get(attr):
                    self.refs.append((tag, attr, ad[attr]))
            if ad.get("srcset"):
                for part in ad["srcset"].split(","):
                    u = part.strip().split()[0] if part.strip() else ""
                    if u:
                        self.refs.append((tag, "srcset", u))

        if tag == "script":
            self._cur_script = [(ad.get("type") or "").strip().lower(), ad.get("src") or "", []]

    def handle_endtag(self, tag):
        if self._in_datelist:
            self._datelist_depth -= 1
            if self._datelist_depth <= 0:
                self._in_datelist = False
        if self._lang_stack and self._lang_stack[-1][0] == tag:
            _, lcls, buf = self._lang_stack.pop()
            self.lang_texts.append((lcls, "".join(buf).strip()))
        if tag == "script" and self._cur_script is not None:
            st, src, buf = self._cur_script
            self.scripts.append((st, src, "".join(buf)))
            self._cur_script = None

    def handle_data(self, data):
        if self._cur_script is not None:
            self._cur_script[2].append(data)
        if self._lang_stack:
            self._lang_stack[-1][2].append(data)


def list_repo_files():
    # If _all_repo_paths.json exists (partial checkout), use it; else walk ROOT
    manifest = os.path.join(ROOT, "_all_repo_paths.json")
    if os.path.isfile(manifest):
        return set(json.load(open(manifest, encoding="utf-8")))
    paths = set()
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if not d.startswith(".") and d != "_pluswin_hall"]
        for fn in filenames:
            rel = os.path.relpath(os.path.join(dirpath, fn), ROOT).replace("\\", "/")
            paths.add(rel)
    return paths


def resolve_local(rel_page, raw_url, all_paths):
    u = (raw_url or "").strip()
    if not u or u.startswith(("http://", "https://", "mailto:", "tel:", "javascript:", "data:", "#")):
        return None
    u = unquote(u.split("#")[0].split("?")[0])
    if not u:
        return None
    target = u.lstrip("/") if u.startswith("/") else os.path.normpath(os.path.join(os.path.dirname(rel_page), u)).replace("\\", "/")
    if target in (".", ""):
        target = "index.html"
    if target.endswith("/"):
        target += "index.html"
    if target in all_paths or (target.rstrip("/") + "/index.html") in all_paths or (target + ".html") in all_paths:
        return None
    return target


def main():
    all_paths = list_repo_files()
    has_node = shutil.which("node") is not None

    # 1. JS syntax
    if has_node:
        for jf in sorted(glob.glob(os.path.join(ROOT, "assets/js/*.js"))):
            r = subprocess.run(["node", "--check", jf], capture_output=True, text=True)
            if r.returncode != 0:
                err(f"JS syntax error in {os.path.relpath(jf, ROOT)}: {r.stderr.strip()}")
    else:
        warn("node not found; skipping JS syntax and i18n runtime checks")

    # 2. CSS brace balance
    for cf in ("styles.css", "assets/css/estimate.css"):
        p = os.path.join(ROOT, cf)
        if os.path.isfile(p):
            txt = re.sub(r"/\*.*?\*/", "", open(p, encoding="utf-8").read(), flags=re.S)
            if txt.count("{") != txt.count("}"):
                err(f"CSS brace mismatch in {cf}: open={txt.count('{')} close={txt.count('}')}")
    # 2b. Undefined CSS variables across styles.css + estimate.css
    all_css = ""
    for cf in ("styles.css", "assets/css/estimate.css"):
        p = os.path.join(ROOT, cf)
        if os.path.isfile(p):
            all_css += "\n" + open(p, encoding="utf-8").read()
    inline_vars = {"--arch-ratio", "--evc-cols", "--poster", "--sr", "--sx", "--sy"}
    used_v = set(re.findall(r"var\((--[a-zA-Z0-9_-]+)", all_css))
    def_v = set(re.findall(r"(--[a-zA-Z0-9_-]+)\s*:", all_css))
    for uv in sorted(used_v - def_v - inline_vars):
        err(f"Undefined CSS variable: {uv}")

    # 3-5, 7. HTML scan
    html_files = sorted([
        p for p in glob.glob(os.path.join(ROOT, "**/*.html"), recursive=True)
        if "/_pluswin_hall/" not in p and "/news-1-1/" not in p
    ])
    # Skip tiny Wix redirect stubs (< 600 bytes)
    main_html = [p for p in html_files if os.path.getsize(p) > 600]

    page_ids = {}
    parsed_pages = {}
    cache_vers = {}
    jp_kana = re.compile(r"[\u3040-\u309F\u30A0-\u30FF]")
    # Known intentional Japanese titles/names kept in KO/EN text
    allow_jp = ("記憶の香り", "チョン・スンウォン", "逢いたい")

    for hf in main_html:
        rel = os.path.relpath(hf, ROOT).replace("\\", "/")
        raw = open(hf, encoding="utf-8").read()
        parser = PageParser()
        parser.feed(raw)
        parsed_pages[rel] = (raw, parser)
        page_ids[rel] = set(parser.ids)

        # Duplicate IDs
        seen = set()
        for i in parser.ids:
            if i in seen:
                err(f"Duplicate id='{i}' in {rel}")
            seen.add(i)

        # evp-datelist <li> check
        if parser.datelist_bare_spans:
            err(f"<ul class='evp-datelist'> has bare <span> without <li> in {rel}")

        # Refs & cache versions
        for tag, attr, val in parser.refs:
            m = re.search(r"([^/]+\.(?:css|js|pdf))\?v=([^&#\"']+)", val)
            if m:
                cache_vers.setdefault(m.group(1), {}).setdefault(m.group(2), []).append(rel)
            miss = resolve_local(rel, val, all_paths)
            if miss:
                err(f"Broken local ref in {rel}: {tag}[{attr}]='{val}' -> missing '{miss}'")

        # Scripts & JSON-LD
        for idx, (st, src, body) in enumerate(parser.scripts):
            if st == "application/ld+json":
                try:
                    json.loads(body)
                except Exception as e:
                    err(f"Invalid JSON-LD in {rel} block #{idx}: {e}")
            elif has_node and not src and body.strip() and st in ("", "text/javascript", "application/javascript"):
                tmp = "/tmp/_pw_inline_check.js"
                open(tmp, "w", encoding="utf-8").write(body)
                r = subprocess.run(["node", "--check", tmp], capture_output=True, text=True)
                if r.returncode != 0:
                    err(f"Inline JS syntax error in {rel} block #{idx}: {r.stderr.strip()[:160]}")

        # Untranslated JP kana in .l-ko / .l-en
        for lcls, txt in parser.lang_texts:
            if lcls in ("l-ko", "l-en") and jp_kana.search(txt):
                if not any(ok in txt for ok in allow_jp):
                    err(f"Untranslated Japanese kana in .{lcls} ({rel}): {txt[:80]}")

    # Broken in-page #hash anchors
    for rel, (_, parser) in parsed_pages.items():
        for tag, attr, val in parser.refs:
            if tag != "a" or attr != "href" or "#" not in val or val.startswith(("http://", "https://", "mailto:", "tel:")):
                continue
            path_part, frag = val.split("#", 1)
            if not frag or frag.startswith(("p-", "event-", "artist-")):
                continue
            if not path_part:
                target = rel
            else:
                p = path_part.split("?")[0]
                target = p.lstrip("/") if p.startswith("/") else os.path.normpath(os.path.join(os.path.dirname(rel), p)).replace("\\", "/")
                if target in (".", ""):
                    target = "index.html"
            if target in page_ids and frag not in page_ids[target]:
                err(f"Broken anchor in {rel}: '{val}' -> '#{frag}' missing in {target}")

    # Cache ?v= consistency
    for asset, vers in sorted(cache_vers.items()):
        if len(vers) > 1:
            detail = ", ".join(f"{v}({len(ps)})" for v, ps in sorted(vers.items()))
            err(f"Cache version mismatch for {asset}: {detail}")

    # data.js asset refs & sitemap.xml
    dj_path = os.path.join(ROOT, "assets/js/data.js")
    dj = open(dj_path, encoding="utf-8").read()
    for a in sorted(set(re.findall(r'["\']((?:\.\./|/)?assets/[^"\']+)["\']', dj))):
        clean = a.lstrip("./").lstrip("/").split("?")[0]
        if clean not in all_paths:
            err(f"Missing asset in data.js: {a}")

    sm_path = os.path.join(ROOT, "sitemap.xml")
    if os.path.isfile(sm_path):
        for u in re.findall(r"<loc>(.*?)</loc>", open(sm_path, encoding="utf-8").read()):
            p = urlparse(u).path.lstrip("/") or "index.html"
            if p.endswith("/"):
                p += "index.html"
            if p not in all_paths and (p + ".html") not in all_paths:
                err(f"Sitemap URL missing file: {u} -> {p}")

    # 6 & 7b & 8. Node runtime check: i18n parity, data.js KO/EN kana leaks, ended-show JSON-LD
    if has_node:
        today_jst = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=9)).strftime("%Y-%m-%d")
        node_script = f"""
const fs = require("fs");
const vm = require("vm");
const ctx = {{ window: {{}}, document: {{}}, location: {{ search: "", pathname: "/" }}, console }};
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync({json.dumps(dj_path)}, "utf8") + ";this.__D__ = {{ T, EVENTS, PRESS }};", ctx);
vm.runInContext(fs.readFileSync({json.dumps(os.path.join(ROOT, "assets/js/i18n-extra.js"))}, "utf8"), ctx);
const {{ T, EVENTS, PRESS }} = ctx.__D__;
const out = {{ i18nMissing: [], kanaLeaks: [], endedIds: [] }};
const allK = new Set([...Object.keys(T.ja), ...Object.keys(T.ko), ...Object.keys(T.en)]);
for (const k of allK) {{
  for (const l of ["ja","ko","en"]) {{
    if (!(k in T[l])) out.i18nMissing.push(l + ":" + k);
  }}
}}
const jp = /[\\u3040-\\u309F\\u30A0-\\u30FF]/;
const allow = ["逢いたい", "記憶の香り", "チョン・スンウォン"];
for (const l of ["ko","en"]) {{
  for (const [k, v] of Object.entries(T[l])) {{
    if (typeof v === "string" && jp.test(v) && !allow.some(a => v.includes(a))) {{
      out.kanaLeaks.push("T." + l + "." + k + ": " + v.slice(0, 60));
    }}
  }}
}}
for (const p of (PRESS || [])) {{
  for (const field of ["title", "desc"]) {{
    if (p[field] && typeof p[field].ko === "string" && jp.test(p[field].ko) && !allow.some(a => p[field].ko.includes(a))) {{
      out.kanaLeaks.push("PRESS(" + p.id + ")." + field + ".ko: " + p[field].ko.slice(0, 60));
    }}
  }}
}}
for (const e of (EVENTS || [])) {{
  if (e.page && (e.status === "ended" || (e.endDate && e.endDate < {json.dumps(today_jst)}))) {{
    out.endedIds.push(e.id);
  }}
}}
console.log(JSON.stringify(out));
"""
        r = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
        if r.returncode != 0:
            err(f"Node runtime check failed: {r.stderr.strip()[:200]}")
        else:
            res = json.loads(r.stdout)
            for m in res["i18nMissing"]:
                err(f"Missing i18n key: {m}")
            for leak in res["kanaLeaks"]:
                err(f"Untranslated Japanese kana in data.js: {leak}")
            for eid in res["endedIds"]:
                rel = f"events/{eid}/index.html"
                if rel in parsed_pages:
                    raw = parsed_pages[rel][0]
                    if '"availability": "https://schema.org/InStock"' in raw:
                        err(f"Ended event {rel} still has JSON-LD InStock")
                    if 'class="ev-status"><span class="l-ja" lang="ja">販売中' in raw:
                        err(f"Ended event {rel} still has static 販売中 status")

    # 9. Run scripts/check_event_jsonld.py if present
    jsonld_chk = os.path.join(ROOT, "scripts/check_event_jsonld.py")
    if os.path.isfile(jsonld_chk):
        r = subprocess.run([sys.executable, jsonld_chk], cwd=ROOT, capture_output=True, text=True)
        if r.returncode != 0:
            err(f"check_event_jsonld.py failed:\n{r.stdout}\n{r.stderr}")

    print(f"\nSite check complete — {len(ERRORS)} error(s), {len(WARNINGS)} warning(s)")
    sys.exit(1 if ERRORS else 0)


if __name__ == "__main__":
    main()
