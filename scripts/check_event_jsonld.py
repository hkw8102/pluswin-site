#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Pre-commit / pre-deploy gate for Event structured data (JSON-LD).

Run before every commit/push that touches HTML:

    python3 scripts/check_event_jsonld.py          # exit 0 = PASS, 1 = FAIL

It scans every HTML file in the site and:
  1. parses every <script type="application/ld+json"> block (JSON syntax)
  2. for every Event / MusicEvent node checks:
       - name, startDate, location.name
       - organizer.name, organizer.url
       - eventStatus (must be a schema.org EventStatusType URL)
       - location.address (each place when location is an array)
       - offers, when present: price (or priceSpecification) + priceCurrency
  3. requires every events/*/index.html page to carry an Event/MusicEvent node
  4. prints WARN lines (non-fatal): region/country-only address, no offers
     (offers are added only when a real price is confirmed).

Checks are text-level (no browser needed).
"""
import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import event_jsonld as ej  # noqa: E402

SKIP_DIRS = {".git", "node_modules", "scripts"}


def html_files(site):
    out = []
    for root, dirs, files in os.walk(site):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for f in files:
            if f.lower().endswith((".html", ".htm")):
                out.append(os.path.join(root, f))
    return sorted(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--site", default=os.path.dirname(HERE))
    ap.add_argument("--quiet-warnings", action="store_true")
    args = ap.parse_args()
    site = os.path.abspath(args.site)

    errors = []
    warns = []
    n_files = 0
    n_blocks = 0
    n_event_nodes = 0
    event_files = set()

    files = html_files(site)
    for path in files:
        text = open(path, encoding="utf-8").read()
        if "application/ld+json" not in text:
            continue
        n_files += 1
        rel = os.path.relpath(path, site).replace(os.sep, "/")
        for start, end, open_tag, raw, close_tag in ej.ld_blocks(text):
            n_blocks += 1
            try:
                doc = json.loads(raw)
            except Exception as e:
                errors.append("%s: JSON syntax error in ld+json block: %s" % (rel, e))
                continue
            for node in ej.event_nodes(doc):
                n_event_nodes += 1
                event_files.add(rel)
                ident = node.get("@id") or node.get("name") or "(no @id)"
                for iss in ej.node_issues(node):
                    errors.append("%s [%s]: %s" % (rel, ident, iss))
                for w in ej.node_warnings(node):
                    warns.append("%s [%s]: %s" % (rel, ident, w))

    # every event detail page must expose an Event node
    events_dir = os.path.join(site, "events")
    if os.path.isdir(events_dir):
        for d in sorted(os.listdir(events_dir)):
            page = os.path.join(events_dir, d, "index.html")
            if os.path.isfile(page):
                rel = "events/%s/index.html" % d
                if rel not in event_files:
                    errors.append("%s: no Event/MusicEvent JSON-LD node found" % rel)

    print("Event JSON-LD check — %s" % site)
    print("  html files with ld+json: %d | ld+json blocks: %d | Event nodes: %d" % (n_files, n_blocks, n_event_nodes))
    if not args.quiet_warnings:
        for w in warns:
            print("WARN  " + w)
    for e in errors:
        print("ERROR " + e)
    print("---")
    if errors:
        print("FAIL — %d error(s), %d warning(s)" % (len(errors), len(warns)))
        return 1
    print("PASS — 0 errors, %d warning(s)" % len(warns))
    return 0


if __name__ == "__main__":
    sys.exit(main())
