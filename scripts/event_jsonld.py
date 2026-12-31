#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
PLUSWIN site — shared Event JSON-LD rules (single source of truth)
===================================================================

Used by:
  * scripts/enrich_event_jsonld.py   — backfill / repair existing HTML pages
  * scripts/check_event_jsonld.py    — pre-commit / pre-deploy gate
  * work/build_archive_event_pages.py — archive page generator (future pages)

Nothing here is invented: organizer comes from the site's own Organization node
(https://www.pluswin.net/#org), venue addresses come from the site data
(data.js: HALL_OSAKA / VILLEBOA) or the venue's official site (source noted per
entry), and offers are only produced when a real price is supplied.

See also
--------
Google Event structured data (recommended/required fields):
  https://developers.google.com/search/docs/appearance/structured-data/event
"""
import copy
import json
import re

BASE = "https://www.pluswin.net"

# Organization node used in index.html (ldOrg, @id https://www.pluswin.net/#org)
ORG_ID = BASE + "/#org"
ORG_NAME = "プラスウイン株式会社（PLUSWIN）"
ORG_URL = BASE + "/"

# schema.org/EventStatusType has no "EventCompleted"; past/ended shows keep
# EventScheduled (Google's recommended default).
EVENT_STATUS_SCHEDULED = "https://schema.org/EventScheduled"
ALLOWED_EVENT_STATUS = {
    "https://schema.org/EventScheduled",
    "https://schema.org/EventMovedOnline",
    "https://schema.org/EventPostponed",
    "https://schema.org/EventRescheduled",
    "https://schema.org/EventCancelled",
}

EVENT_TYPES = {"Event", "MusicEvent"}

# PostalAddress field order follows the brief / Google's Japan example.
# Each venue entry: name (canonical), address, source (where the address was verified).
VENUES = {
    "PLUSWIN HALL OSAKA": {
        "name": "PLUSWIN HALL OSAKA",
        "address": {
            "@type": "PostalAddress",
            "postalCode": "542-0084",
            "addressRegion": "大阪府",
            "addressLocality": "大阪市中央区",
            "streetAddress": "宗右衛門町2-3 美松ビル B1",
            "addressCountry": "JP",
        },
        "source": "pluswin.net footer / hall.html / data.js HALL_OSAKA",
    },
    "PLUSWIN HALL VILLEBOA": {
        "name": "PLUSWIN HALL VILLEBOA",
        "address": {
            "@type": "PostalAddress",
            "postalCode": "550-0015",
            "addressRegion": "大阪府",
            "addressLocality": "大阪市西区",
            "streetAddress": "南堀江1-15-11 WINビル 2F",
            "addressCountry": "JP",
        },
        "source": "pluswin.net data.js VILLEBOA (南堀江 = Minamihorie)",
    },
    # "PLUSWIN HALL MINAMIHORIE" / "VILLEBOA" are the same hall (Nishi-ku Minamihorie)
    "PLUSWIN HALL MINAMIHORIE": {
        "name": "PLUSWIN HALL VILLEBOA",
        "address": {
            "@type": "PostalAddress",
            "postalCode": "550-0015",
            "addressRegion": "大阪府",
            "addressLocality": "大阪市西区",
            "streetAddress": "南堀江1-15-11 WINビル 2F",
            "addressCountry": "JP",
        },
        "source": "same hall as VILLEBOA (data.js VILLEBOA)",
    },
    "VILLEBOA": {
        "name": "PLUSWIN HALL VILLEBOA",
        "address": {
            "@type": "PostalAddress",
            "postalCode": "550-0015",
            "addressRegion": "大阪府",
            "addressLocality": "大阪市西区",
            "streetAddress": "南堀江1-15-11 WINビル 2F",
            "addressCountry": "JP",
        },
        "source": "same hall as VILLEBOA (data.js VILLEBOA)",
    },
    "BIGCAT": {
        "name": "BIGCAT",
        "address": {
            "@type": "PostalAddress",
            "postalCode": "542-0086",
            "addressRegion": "大阪府",
            "addressLocality": "大阪市中央区",
            "streetAddress": "西心斎橋1-6-14 BIGSTEP 4F",
            "addressCountry": "JP",
        },
        "source": "official 心斎橋BIGSTEP shop page / osakaec.com facility page",
    },
    "KT Zepp Yokohama": {
        "name": "KT Zepp Yokohama",
        "address": {
            "@type": "PostalAddress",
            "postalCode": "220-0012",
            "addressRegion": "神奈川県",
            "addressLocality": "横浜市西区",
            "streetAddress": "みなとみらい4-3-6",
            "addressCountry": "JP",
        },
        "source": "official zepp.co.jp/hall/yokohama ACCESS",
    },
    "TIAT SKY HALL": {
        "name": "TIAT SKY HALL",
        "address": {
            "@type": "PostalAddress",
            "postalCode": "144-0041",
            "addressRegion": "東京都",
            "addressLocality": "大田区",
            "streetAddress": "羽田空港2-6-5 羽田空港第3旅客ターミナル4階",
            "addressCountry": "JP",
        },
        "source": "official tiatskyhall.jp (address & floor) + 〒144-0041 (PIA/HOT STUFF venue data)",
    },
    "GE theater HARAJUKU": {
        "name": "GE theater HARAJUKU",
        "address": {
            "@type": "PostalAddress",
            "postalCode": "150-0001",
            "addressRegion": "東京都",
            "addressLocality": "渋谷区",
            "streetAddress": "神宮前1-19-11 はらじゅくアッシュビル6階",
            "addressCountry": "JP",
        },
        "source": "official ge-theater.com ACCESS/MAP",
    },
    "PLUSWIN HALL ROPPONGI": {
        "name": "PLUSWIN HALL ROPPONGI",
        "address": {
            "@type": "PostalAddress",
            "postalCode": "106-0032",
            "addressRegion": "東京都",
            "addressLocality": "港区",
            "streetAddress": "六本木5-16-5 インペリアル六本木 B1",
            "addressCountry": "JP",
        },
        "source": "e+ venue page 1061690 (PLUSWIN HALL 六本木) / Eventernote / LiveWalker",
    },
    "Namba Hatch": {
        "name": "Namba Hatch",
        "address": {
            "@type": "PostalAddress",
            "postalCode": "556-0017",
            "addressRegion": "大阪府",
            "addressLocality": "大阪市浪速区",
            "streetAddress": "湊町1-3-1",
            "addressCountry": "JP",
        },
        "source": "official namba-hatch.com/access.html + 湊町リバープレイス (oud.co.jp)",
    },
    "TOKYO CULTURE CULTURE": {
        "name": "TOKYO CULTURE CULTURE",
        "address": {
            "@type": "PostalAddress",
            "postalCode": "150-0002",
            "addressRegion": "東京都",
            "addressLocality": "渋谷区",
            "streetAddress": "渋谷1-23-16 cocoti SHIBUYA 4F",
            "addressCountry": "JP",
        },
        "source": "official tokyocultureculture.com/access (〒150-0002 東京都渋谷区渋谷1-23-16 cocoti SHIBUYA 4階)",
    },
}

# Labels in PAST that name only a city / district (venue not recorded on the site).
# Only the prefecture is asserted; no street address is invented.
CITY_LEVEL = {
    "TOKYO": {"addressRegion": "東京都", "addressCountry": "JP"},
    "OSAKA": {"addressRegion": "大阪府", "addressCountry": "JP"},
    # 五反田 (Gotanda) is a district of Shinagawa-ku, Tokyo
    "GOTANDA": {"addressRegion": "東京都", "addressCountry": "JP"},
}

# Fallback when a venue is not in the tables yet: country only (honest minimum).
COUNTRY_ONLY = {"addressCountry": "JP"}


def _postal(d):
    out = {"@type": "PostalAddress"}
    for k in ("postalCode", "addressRegion", "addressLocality", "streetAddress", "addressCountry"):
        if d.get(k):
            out[k] = d[k]
    return out


def _place(name, address_dict):
    return {"@type": "Place", "name": name, "address": _postal(address_dict)}


def venue_place(label):
    """Place object for one venue name, or None if unknown."""
    label = (label or "").strip()
    if label in VENUES:
        spec = VENUES[label]
        return _place(spec["name"], spec["address"])
    if label in CITY_LEVEL:
        return _place(label, CITY_LEVEL[label])
    return None


def location_for(label):
    """Build the Event.location value for a venue label (e.g. PAST[].venue).

    * one confirmed venue           -> Place {name, address: PostalAddress}
    * "A / B" of two known venues   -> [Place, Place] (two different addresses)
    * "A / B" that are the same hall -> single Place, original label kept as name
    * city-only label (TOKYO etc.)  -> Place with addressRegion only
    * unknown                        -> Place with addressCountry JP only
    """
    label = (label or "").strip()
    single = venue_place(label)
    if single:
        return single

    parts = [p.strip() for p in label.split(" / ") if p.strip()]
    if len(parts) > 1:
        places = [venue_place(p) for p in parts]
        if all(places):
            sigs = {json.dumps(p["address"], sort_keys=True, ensure_ascii=False) for p in places}
            if len(sigs) == 1:
                # aliases of the same hall: keep the label as written on the page
                p = copy.deepcopy(places[0])
                p["name"] = label
                return p
            return places

    return _place(label, COUNTRY_ONLY)


def organizer():
    """Organizer node (same @id as index.html ldOrg)."""
    return {
        "@type": "Organization",
        "@id": ORG_ID,
        "name": ORG_NAME,
        "url": ORG_URL,
    }


def parse_price(value):
    """'¥11,000' / '11000' / 11000 -> '11000' (digits only); None if empty."""
    if value is None:
        return None
    if isinstance(value, bool):
        return None
    if isinstance(value, (int, float)):
        return str(int(value)) if float(value).is_integer() else str(value)
    digits = re.sub(r"[^\d]", "", str(value))
    return digits or None


def archive_offer(price, url=None, availability="https://schema.org/SoldOut"):
    """Offer for a past (ended) show. Returns None when no real price is known."""
    p = parse_price(price)
    if not p:
        return None
    offer = {"@type": "Offer"}
    if url:
        offer["url"] = url
    offer["price"] = p
    offer["priceCurrency"] = "JPY"
    offer["availability"] = availability
    return offer


# ----------------------------------------------------------------------------
# HTML <script type="application/ld+json"> handling
# ----------------------------------------------------------------------------
LD_RE = re.compile(
    r"(<script\b[^>]*\btype=[\"']application/ld\+json[\"'][^>]*>)(.*?)(</script>)",
    re.S | re.I,
)


def ld_blocks(html_text):
    """Yield (start, end, open_tag, raw_json, close_tag) for each JSON-LD block."""
    for m in LD_RE.finditer(html_text):
        yield m.start(), m.end(), m.group(1), m.group(2), m.group(3)


def is_event_type(t):
    if isinstance(t, str):
        return t in EVENT_TYPES
    if isinstance(t, list):
        return any(isinstance(x, str) and x in EVENT_TYPES for x in t)
    return False


def event_nodes(doc):
    """Yield every Event/MusicEvent node in a parsed JSON-LD document."""
    nodes = []
    if isinstance(doc, dict):
        graph = doc.get("@graph")
        candidates = graph if isinstance(graph, list) else [doc]
        for n in candidates:
            if isinstance(n, dict) and is_event_type(n.get("@type")):
                nodes.append(n)
    elif isinstance(doc, list):
        for n in doc:
            if isinstance(n, dict) and is_event_type(n.get("@type")):
                nodes.append(n)
    return nodes


def _loc_places(node):
    loc = node.get("location")
    if isinstance(loc, dict):
        return [loc]
    if isinstance(loc, list):
        return [x for x in loc if isinstance(x, dict)]
    return []


def _has_address(place):
    a = place.get("address")
    if isinstance(a, str):
        return bool(a.strip())
    if isinstance(a, dict):
        return any(a.get(k) for k in ("streetAddress", "addressLocality", "addressRegion", "postalCode", "addressCountry", "name"))
    return False


def enrich_node(node, ended_offer=None):
    """Fill the missing recommended fields of an Event node in place.

    Only touches fields that are absent/empty — existing valid values (for
    example the active-show pages' text address) are left as they are.
    Returns the list of change labels.
    """
    changes = []
    if not isinstance(node, dict):
        return changes

    # organizer.name / organizer.url (keep existing @id)
    org = node.get("organizer")
    if isinstance(org, dict):
        if not org.get("name"):
            org["name"] = ORG_NAME
            changes.append("organizer.name")
        if not org.get("url"):
            org["url"] = ORG_URL
            changes.append("organizer.url")
    else:
        node["organizer"] = organizer()
        changes.append("organizer")

    # eventStatus
    if not node.get("eventStatus"):
        node["eventStatus"] = EVENT_STATUS_SCHEDULED
        changes.append("eventStatus")

    # location.address
    loc = node.get("location")
    if isinstance(loc, dict):
        if not _has_address(loc):
            name = loc.get("name")
            new_loc = location_for(name)
            node["location"] = new_loc
            changes.append("location.address")
    elif isinstance(loc, list):
        for i, pl in enumerate(loc):
            if isinstance(pl, dict) and not _has_address(pl):
                new_loc = location_for(pl.get("name"))
                if isinstance(new_loc, list):
                    new_loc = new_loc[0]
                loc[i] = new_loc
                changes.append("location[%d].address" % i)

    # offers — only from a confirmed price
    if "offers" not in node and ended_offer:
        node["offers"] = ended_offer
        changes.append("offers")

    return changes


def node_issues(node):
    """Error list for one Event node (recommended + required Google fields)."""
    issues = []
    if not node.get("name") or not str(node.get("name")).strip():
        issues.append("missing name")
    if not node.get("startDate"):
        issues.append("missing startDate")

    org = node.get("organizer")
    if not isinstance(org, dict):
        issues.append("missing organizer")
    else:
        if not org.get("name"):
            issues.append("missing organizer.name")
        if not org.get("url"):
            issues.append("missing organizer.url")

    st = node.get("eventStatus")
    if not st:
        issues.append("missing eventStatus")
    elif st not in ALLOWED_EVENT_STATUS:
        issues.append("invalid eventStatus: %s" % st)

    loc = node.get("location")
    places = _loc_places(node)
    if not places:
        issues.append("missing location")
    else:
        for i, pl in enumerate(places):
            tag = "location" if len(places) == 1 else "location[%d]" % i
            if not pl.get("name"):
                issues.append("missing %s.name" % tag)
            if not _has_address(pl):
                issues.append("missing %s.address" % tag)
            else:
                a = pl.get("address")
                if isinstance(a, dict):
                    if a.get("@type") != "PostalAddress":
                        issues.append("%s.address is not a PostalAddress" % tag)
                    if not (a.get("addressCountry") or a.get("addressRegion") or a.get("addressLocality") or a.get("streetAddress") or a.get("name")):
                        issues.append("%s.address is empty" % tag)

    offers = node.get("offers")
    if offers is not None:
        off_list = offers if isinstance(offers, list) else [offers]
        for o in off_list:
            if not isinstance(o, dict):
                issues.append("offers is not an object")
                continue
            has_price = bool(o.get("price")) or bool(o.get("priceSpecification"))
            if not has_price:
                issues.append("offers missing price (do not add offers without a real price)")
            if has_price and not o.get("priceCurrency"):
                issues.append("offers missing priceCurrency")
            av = o.get("availability")
            if av and not str(av).startswith("https://schema.org/"):
                issues.append("offers.availability is not a schema.org URL: %s" % av)
    return issues


def node_warnings(node):
    """Non-fatal notes (missing offers, incomplete address, etc.)."""
    warns = []
    org = node.get("organizer")
    if isinstance(org, dict) and org.get("@id") and org.get("@id") != ORG_ID:
        warns.append("organizer.@id differs from %s" % ORG_ID)
    for i, pl in enumerate(_loc_places(node)):
        tag = "location" if len(_loc_places(node)) == 1 else "location[%d]" % i
        a = pl.get("address")
        if isinstance(a, dict) and not (a.get("streetAddress") or a.get("addressLocality")):
            warns.append("%s.address is region/country only (venue-level address not confirmed)" % tag)
    if "offers" not in node:
        warns.append("no offers (non-fatal: add only with a confirmed price)")
    return warns
