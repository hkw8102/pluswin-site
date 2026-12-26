#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Backfill / repair Event JSON-LD across the site (invisible to the screen).

Only the text inside <script type="application/ld+json"> blocks that contain an
Event / MusicEvent node is rewritten. Visible HTML, CSS, JS and cache versions
are never touched.

What it fills (only when missing — existing valid values are kept):
  * organizer.name / organizer.url   (keeps the existing organizer.@id)
  * eventStatus                       -> https://schema.org/EventScheduled
  * location.address                  -> venue address map in event_jsonld.VENUES
                                         (Confirmed venue -> PostalAddress;
                                          multi-venue label -> array of Place;
                                          city-only label -> prefecture only;
                                          unknown venue -> addressCountry JP only)
  * offers                            -> ONLY when a real price is confirmed
                                         (see ENDED_OFFERS below; archive pages
                                          get offers from PAST[].price when set)

Usage:
  python3 scripts/enrich_event_jsonld.py            # apply, prints changed files
  python3 scripts/enrich_event_jsonld.py --dry-run  # show changes only
  python3 scripts/enrich_event_jsonld.py --site /path/to/site
"""
import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import event_jsonld as ej  # noqa: E402

# Active detail pages whose show already ended and which had no offers block:
# price is confirmed in assets/js/data.js (EVENTS[].priceFrom). No ticket URL is
# attached because the sales pages are gone.
ENDED_OFFERS = {
    "events/eru/index.html": {"price": "11000"},  # data.js EVENTS[id=eru].priceFrom "¥11,000" (自由席) — ended
    "events/ken/index.html": {"price": "12000"},  # data.js EVENTS[id=ken].priceFrom "¥12,000" (全席指定) — ended
}

SKIP_DIRS = {".git", "node_modules", "scripts"}


def html_files(site):
    out = []
    for root, dirs, files in os.walk(site):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for f in files:
            if f.lower().endswith((".html", ".htm")):
                out.append(os.path.join(root, f))
    return sorted(out)


def rel(site, path):
    return os.path.relpath(path, site).replace(os.sep, "/")


def process_file(site, path, dry_run):
    text = open(path, encoding="utf-8").read()
    if "application/ld+json" not in text:
        return []
    r = rel(site, path)
    offer_spec = ENDED_OFFERS.get(r)
    ended_offer = None
    if offer_spec:
        ended_offer = ej.archive_offer(offer_spec["price"])

    report = []
    new_parts = []
    last = 0
    changed = False
    for start, end, open_tag, raw, close_tag in ej.ld_blocks(text):
        try:
            doc = json.loads(raw)
        except Exception as e:  # leave malformed blocks alone; check script reports them
            report.append("%s: JSON parse error: %s" % (r, e))
            continue
        nodes = ej.event_nodes(doc)
        node_changes = []
        for n in nodes:
            ch = ej.enrich_node(n, ended_offer=ended_offer)
            if ch:
                node_changes.append(ch)
        if node_changes:
            new_raw = json.dumps(doc, ensure_ascii=False)
            new_parts.append(text[last:start])
            new_parts.append(open_tag + new_raw + close_tag)
            last = end
            changed = True
            for ch in node_changes:
                report.append("%s: +%s" % (r, ", ".join(ch)))
    if changed:
        new_parts.append(text[last:])
        if not dry_run:
            with open(path, "w", encoding="utf-8") as f:
                f.write("".join(new_parts))
    return report


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--site", default=os.path.dirname(HERE))
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    site = os.path.abspath(args.site)

    all_report = []
    files = html_files(site)
    for p in files:
        all_report.extend(process_file(site, p, args.dry_run))

    changed_files = sorted({x.split(": ", 1)[0] for x in all_report if ": +" in x})
    for line in all_report:
        print(line)
    print("---")
    print("%s: %d file(s) %s, %d change line(s)" % (
        "DRY-RUN" if args.dry_run else "APPLIED",
        len(changed_files),
        "would change" if args.dry_run else "changed",
        len([x for x in all_report if ": +" in x]),
    ))


if __name__ == "__main__":
    main()
