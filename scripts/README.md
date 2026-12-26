# Event JSON-LD 도구 (구조화 데이터)

`events/*/index.html` 등 공연 페이지의 `<script type="application/ld+json">` **안에만** 쓰는 스크립트입니다. 화면(HTML/CSS/JS)·캐시 버전은 건드리지 않습니다.

| 파일 | 역할 |
|---|---|
| `event_jsonld.py` | 단일 규칙 원본 — `organizer`(name/url/@id), `eventStatus`, **공연장 주소 매핑표(`VENUES`)**, 가격이 있을 때만 `offers` 생성 |
| `check_event_jsonld.py` | 커밋·배포 전 검문 — 모든 HTML의 JSON-LD 문법 + `organizer.name`·`organizer.url`·`eventStatus`·`location.address`·`offers`(있을 때 가격/통화) 누락을 한 번에 검사. 오류 0이면 `PASS`, 있으면 `FAIL`(exit 1) |
| `enrich_event_jsonld.py` | 기존 페이지에 빠진 칸을 채우는 보강 스크립트(멱등 — 이미 맞으면 아무 것도 안 바꿈) |

## 쓰는 법 (레포 루트에서)

```bash
# 배포 전 검사 — PASS 확인
python3 scripts/check_event_jsonld.py

# 빠진 칸 채우기 (미리 보기 → 실제 적용)
python3 scripts/enrich_event_jsonld.py --dry-run
python3 scripts/enrich_event_jsonld.py

# 새 아카이브 페이지 생성 — work/build_archive_event_pages.py / _2.py 를 실행
# (생성기가 이 폴더의 event_jsonld 를 불러 organizer·eventStatus·location.address 를 자동으로 채움)
```

## 새 공연을 올릴 때

* **주소가 확인된 공연장이면** `event_jsonld.py`의 `VENUES`에 `{"name", "address": {PostalAddress}, "source"}` 한 줄을 추가합니다. 매핑에 없으면 `addressCountry: "JP"`만 들어가고 검사에서 WARN이 나옵니다.
* **복수 공연장**은 `"A / B"`로 라벨을 쓰면, 둘 다 매핑에 있을 때 `location`이 `Place` 배열로 자동 생성됩니다. 같은 홀의 별칭이면 한 주소로 합쳐집니다.
* **가격**: 아카이브 `PAST` 항목에 실제 가격이 확인될 때만 `price`(예: `"¥11,000"`)를 넣으면 `offers`(price/priceCurrency/availability `SoldOut`)가 자동으로 붙습니다. 가격이 없으면 `offers`는 넣지 않습니다(거짓 금액 금지 — 검사에서도 WARN만 냄).
* `eventStatus`는 모두 `https://schema.org/EventScheduled` (schema.org에 `EventCompleted` 없음 — 과거 공연도 기본값 사용).

## 주소 출처

`event_jsonld.py`의 각 `VENUES` 항목 `source` 참고 — 사이트 자체 데이터(`data.js` HALL_OSAKA·VILLEBOA) 또는 공연장 공식 페이지(official site)에서 확인한 것만 넣었습니다.
