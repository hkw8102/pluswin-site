# PLUSWIN 웹사이트 — 구조·기능 설명서 (AI 작업자용)

> 이 문서는 이 사이트를 처음 맡는 AI(또는 개발자)가 **무엇이 어디에 있고, 어떻게 고쳐야 안전한지** 바로 알 수 있도록 정리한 것입니다.
> 기준일: 2026-12-01 · 저장소: `github.com/hkw8102/pluswin-site` (브랜치 `main`) · 현재 주소: `https://hkw8102.github.io/pluswin-site/`

---

## 0. 한눈에 보기

| 항목 | 내용 |
|---|---|
| 회사 | プラスウイン株式会社 (PLUSWIN Co., Ltd.) — 오사카 신사이바시의 라이브홀 운영·대관 + 공연 기획·제작 |
| 홀 | PLUSWIN HALL OSAKA · 〒542-0084 大阪市中央区宗右衛門町2-3 美松ビル B1 · 지정석 220 / 스탠딩 350 |
| 형태 | **정적 사이트** (빌드 도구 없음, HTML + CSS + 순수 JS). GitHub Pages가 `main` 브랜치를 그대로 배포 |
| 언어 | 일본어(기본) · 한국어 · 영어 — 한 페이지 안에서 JS로 전환 |
| 테마 | 라이트(기본) / 다크 — 버튼으로 전환, `localStorage` 저장 |
| 상태 | **2026-12-16 오픈**: www.pluswin.net(HTTPS) 연결, 검색 허용(estimate.html만 noindex). 아래 9장 |

---

## 1. 페이지 구성

| 파일 | 역할 | 주요 구역 (위→아래) |
|---|---|---|
| `index.html` | 메인 | 히어로(포스터 월 배경 + 숫자 220/350/86+) → 흐르는 띠 → 드링크비 안내 → **01 공연 정보**(공연 카드 + 상세 드로어) → 아카이브 바로가기 → **02 사업 내용**(2개 카드) → **03 홀**(사진 6장 슬라이드 + 주소·숫자·버튼) → **04 회사 개요·문의**(회사 표, 문의 창구 3개, SNS) → 푸터 |
| `hall.html` | 홀 안내·대관 | 스포트라이트 상단(움직이는 핀 조명 + LED 로고) → 고정 바로가기 바 → 시설 개요 → 갤러리 13장(확대 보기) → 오시는 길(지도 SVG) → 대관 요금표 + 옵션 + 이용 규칙 → 견적서 안내 → 좌석 평면도(SVG, 확대) → 장비 목록(탭 4개) → FAQ 12개 → 대관·답사 문의 폼 |
| `archive.html` | 지난 공연 아카이브 | 연도 필터 + 포스터 그리드 (2026-12-21부터 K-LOVERS FES·정기공연까지 모든 지난 공연, 전체 수 안내 문구 포함) |
| `klovers.html` | K-LOVERS FES 역대 개최 | 회차별 포스터 그리드 |
| `stand.html` | 축하 화환·음식·선물 신청 | 화환 설치 규칙 6개 → 음식·선물 반입 안내 → 신청 폼 |
| `estimate.html` | 견적서·이용신청서 자동 작성 | 요금·옵션 선택 → 세금 별도 견적 + 일본어 A4 「ご利用申込書」 미리보기 → PDF 저장 / 인쇄 / 메일 전송 |
| `privacy.html` | 개인정보처리방침 | 10개 조항 (안전관리조치·외국(미국 Google) 이용 명시 포함) |
| `assets/sent.html` | 폼 전송 완료 화면 | `?from=hall|stand|estimate&lang=ja|ko|en` 에 따라 문구·돌아가기 링크 변경 |

모든 페이지는 같은 헤더(로고·메뉴·언어·테마·대관상담 버튼)와 같은 푸터(메뉴·연락처·주소·저작권 안내·개인정보 링크)를 씁니다. 헤더/푸터는 **각 HTML에 복사되어 있으므로** 바꿀 때는 7개 파일을 모두 고쳐야 합니다.

---

## 2. 파일 구조

```
/
├─ index.html, hall.html, archive.html, klovers.html, stand.html, estimate.html, privacy.html
├─ styles.css                 ← 전체 디자인 (파일 끝에 날짜별 추가 블록이 쌓여 있음)
├─ SITE_GUIDE.md              ← 이 문서
└─ assets/
   ├─ js/
   │  ├─ data.js              ← ★ 콘텐츠 원본: 번역 사전 T, 공연 EVENTS, 지난공연 PAST, 안내문 등
   │  ├─ i18n-extra.js        ← 추가 번역 문구 (홀·FAQ·개인정보 등) — T에 병합됨
   │  ├─ site.js              ← 언어 전환, 화면 그리기, 드로어, 폼 전송, 스크롤 동작
   │  ├─ hall-extras.js       ← FAQ 내용·장비 탭·바로가기 바
   │  ├─ gallery.js, fp-zoom.js, spotlight.js  ← 홀 갤러리 확대, 평면도 확대, 상단 핀 조명
   │  ├─ estimate.js          ← 견적 계산 + 신청서 PDF
   │  ├─ fields.js            ← 날짜·시간 입력칸 (언어별 달력)
   │  ├─ theme.js             ← 라이트/다크
   │  ├─ analytics.js         ← GA4 이벤트
   │  ├─ hall-availability.js ← 빈 날짜 데이터 (현재 화면에는 미공개)
   │  └─ vendor/              ← html2canvas-pro, jsPDF
   ├─ css/estimate.css
   ├─ img/  hall/(홀 사진·LED 합성)  hall/reel/(메인 슬라이드)  wall/(포스터 월 22장 WebP)
   │        past/(지난 공연 포스터)  klovers/  event-*.jpg(진행 중 공연 포스터)
   ├─ pdf/  pluswin-hall-osaka-spec.pdf (홀 자료 6쪽) · pluswin-hall-lighting-plot.pdf
   └─ fonts/ (일본어·한국어 서브셋 웹폰트)
```

---

## 3. 다국어(i18n) 동작

- 번역 사전: `data.js`의 `T = { ja:{…}, ko:{…}, en:{…} }` + `i18n-extra.js`가 같은 키로 추가.
- HTML 요소에 `data-i18n="키"`를 달면 언어 전환 시 해당 문구로 바뀝니다. HTML 안의 원문은 **일본어 기본값**이므로 함께 맞춰 두세요.
- 값에 `<`가 들어 있으면 HTML로 넣습니다 (예: `<br>`, `<span class=\"nw\">…</span>`).
- 기본 언어는 **일본어**. 방문자가 버튼을 누른 경우에만 그 언어를 기억(`localStorage: pluswin.lang`). `?lang=ko` 로 강제 가능.
- 언어 버튼은 헤더·푸터·**공연 상세 드로어 안**에 있습니다. 드로어가 열린 채로 바꾸면 같은 위치에서 다시 그립니다.
- **새 문구를 추가할 때는 ja/ko/en 세 언어 모두** 넣어야 합니다 (빠지면 일본어가 대신 나옴).

---

## 4. 공연 데이터 (가장 자주 고치는 곳)

### 4-1. 진행 중 공연 — `data.js`의 `EVENTS`
한 공연 = 객체 하나. 주요 필드:

| 필드 | 의미 |
|---|---|
| `id` | 고유 키 (예: `"ken"`) — 드로어·화환 신청 연결에 사용 |
| `poster` / `posters[]` | 포스터 경로 (`posters`는 날짜별 교체용 `{from, src}`) |
| `title`, `artist`, `cityLabel` | 표시용 제목·아티스트·도시 |
| `startDate`, `endDate`, `sort` | `YYYY-MM-DD`. **`endDate`가 지나면(일본시간 기준 다음 날) 자동으로 아카이브로 이동** |
| `showDates` / `standDays` | 공연일 목록 → 카드의 날짜 도장은 "다음 공연일"을 자동 계산 |
| `status` | `"onsale"` 판매 중 / `"soon"` 곧 발매 |
| `later` | (선택) 정해진 시각에 내용 자동 교체: `[{ from: "2026-12-14T18:00:00+09:00", set: { ticketNote, dates, sessions } }]` — 이미 판매 중인 공연의 추가 판매분이 열릴 때 사용 (예: HANSE 1·2월분) |
| `ticket`, `ticketGlobal` | 예매 링크 (e+·라이브포켓), 해외 예매 링크 |
| `venues[]` | 공연장 객체 (`HALL_OSAKA`, `SONORRA`, `PO_HALL` 상수 재사용 — 주소·지도 링크 포함) |
| `venueShort`, `sub`, `priceLabel` | 3개 국어 짧은 문구 |
| `dates[]`, `sessions[]`, `notes[]` | 드로어의 공연장·공연 일정·안내. `sessions`의 `open/start`가 `"17:30 / 18:30"`처럼 여러 개면 화면에서 짝지어 표시 |
| `cancelBadge` | 일부 회차 취소 배지 (선택) |
| `archiveDate`, `archiveVenue` | 아카이브로 넘어갔을 때 표시값 |

### 4-2. 지난 공연 — `data.js`의 `PAST`
`{ key, artist, title, date, sort, year, venue, poster, url }`.
- `series: "klovers"` → K-LOVERS 페이지로만 표시
- `archive: false` → 목록에서는 숨기지만 **전체 공연 수에는 포함** (예: HANSE 정기공연)

### 4-3. 숫자 규칙
- 메인 `86+` 와 아카이브 바로가기 숫자 = `ARCHIVE.length` (아카이브 + K-LOVERS + 정기공연 모두)
- 아카이브 페이지 숫자 = 모든 지난 공연 수(K-LOVERS FES·정기공연 **포함**, 2026-12-21 사용자 결정) = 메인 히어로 숫자와 같음. 캔슬 공연은 데이터에 넣지 않음
- 모두 자동 계산이므로 **숫자를 손으로 쓰지 말 것**.

### 4-4. 아카이브 운영 규칙 (사업주 결정 사항)
- 끝난 팀·가끔 하는 팀만 아카이브에 넣는다.
- 정기공연 팀(HANSE)은 아카이브 목록에서 빼고 공연정보 카드 하나로 운영한다.

---

## 5. 폼과 메일

| 폼 | 위치 | 보내는 곳 |
|---|---|---|
| 대관·답사 문의 | `hall.html#rental-form` | Google Apps Script 웹앱 (`site.js`의 `FORM_ENDPOINT`) → 회사 Gmail(pluswin.production@gmail.com)이 `hallrental@pluswin.jp` 명의로 담당자에게 메일 + 문의자에게 자동 회신 + **구글 시트 기록** |
| 화환·음식·선물 신청 | `stand.html` | 같은 엔드포인트, `contact@pluswin.jp` |
| 견적서 메일 | `estimate.html` | 같은 엔드포인트 (`window.PLUSWIN_POST`) |

- 전송 성공 → `assets/sent.html?from=…&lang=…` 로 이동. 실패 → 미리 채워진 `mailto:` 링크 제시.
- `FORM_ENDPOINT`가 비어 있을 때만 예전 FormSubmit 방식으로 동작 (현재는 사용 안 함). **개인정보처리방침 5·7항이 Google 사용을 명시**하므로, 전송 방식을 바꾸면 방침도 같이 고칠 것.
- 문의 접수 시간: **평일 10:00–18:00** (사이트·PDF·자동회신 모두 동일하게 유지).

---

## 6. 홀 페이지 세부 기능

- **상단 스포트라이트**: `stage-hall.jpg`(마이크 스탠드 제거 + 검은 LED 면) 위에 밝은 사본을 원형 마스크로 비춤(`spotlight.js`), LED 화면은 `stage-led-glow.jpg`를 *screen* 블렌드로 겹침(보라·자홍 + PLUSWIN HALL 로고). 마우스가 있으면 따라가고, 없으면 자동 이동. 휴대폰은 무대 띠를 제목 위로 분리.
- **갤러리 13장**: 01 무대 전경(청록 LED 합성 `stage-clean.jpg`) → 조명 3장 → 만석 → 스탠딩 펜스 → 좌석 배치 3장 → 무대에서 본 객석 → FOH → 로비 → 대기실. 순서 = `hall.html` 안 `<a class="gal-item">` 순서, 번호·`data-gal-index`는 순서대로 맞출 것. 01은 `gal-item--hero`(큰 칸).
- **요금표**: HTML 표 + 문구는 `data.js`의 `rental.*` 키. 괄호 설명은 `<span class="rate-note">` 작은 태그.
- **장비 목록**: `hall.html` `#equipment` 안 4개 탭(음향/조명·특수효과/영상·LED/악기·마이크). 탭 숫자는 JS가 항목 수를 세어 표시. *대형 무빙헤드(N 로고)는 실제로 없으므로 넣지 말 것.*
- **FAQ**: `hall-extras.js`의 `FAQ_ITEMS` (처음 5개만 보이고 "전체 보기").
- **빈 날짜 캘린더**: 코드는 있으나 금액 조율 때문에 **의도적으로 비공개**.

---

## 7. 메인 페이지 세부 기능

- **포스터 월**: `assets/img/wall/*.webp` 22장(약 195KB), 5개 기둥이 위아래로 흐름. 순서 = 인지도순(배진영·이영지·KEN·EVERGLOW·이성종·WOOSEOK…). 휴대폰에서는 배경을 더 어둡게.
- **공연 카드**: PC에서는 카드 수에 맞춰 3/4/5열 자동 선택(마지막 줄 혼자 남지 않게). 카드에 공연장 주소 표시(공연장 2곳이면 이름+주소 각각).
- **상세 드로어**: 공연장·공연 일정(“18:00 공연 시작 · 입장 17:30” 형식)·안내·오시는 길(주소 + MAP 버튼)·공통 주의사항(아코디언)·화환 신청 바로가기·예매 버튼. 시간·날짜·짧은 괄호는 줄바꿈으로 쪼개지지 않게 `escNw()` 처리.
- **홀 칸**: 실제 공연 사진 6장 슬라이드(2.5초씩, 15초 반복, `assets/img/hall/reel/`).

---

## 8. 개발 규칙 (꼭 지킬 것)

1. **캐시 버전**: CSS/JS/이미지를 바꾸면 HTML의 `?v=날짜+문자`(예: `styles.css?v=20261201aj`)를 **모든 HTML에서** 올릴 것. 안 올리면 방문자 브라우저가 예전 파일을 계속 씀(실제로 사고 있었음).
2. **3개 국어 동시 수정**: 문구 하나를 바꾸면 ja/ko/en 모두. HTML 안 기본 일본어 문구도.
3. **주소 표기 통일**: `〒542-0084 大阪市中央区宗右衛門町2-3 美松ビル B1` / `〒542-0084 오사카시 주오구 소에몬초 2-3 미마츠빌딩 B1` / `B1 Mimatsu Bldg., 2-3 Soemoncho, Chuo-ku, Osaka 542-0084`.
4. **줄바꿈 품질**: 한국어는 `word-break:keep-all`, 시간·날짜·금액은 `.nw`(nowrap)로 묶음. 새 문구에 괄호가 길면 `<span class="nw">`.
5. **글자 간격**: 한국어·일본어 제목에 넓은 자간(letter-spacing .2em 같은 것) 쓰지 말 것.
6. **라이트/다크 둘 다 확인**: 라이트는 `:where(html:not([data-theme="dark"]))` 규칙이 별도로 있음.
7. **수정 후 점검**: 7개 페이지 × 3개 언어 × (390px 휴대폰, 1280px PC)에서 JS 오류·깨진 이미지·가로 넘침·번역 누락·숫자 쪼개짐을 확인한 뒤 배포.
8. **배포 방식**: `main`에 push → GitHub Pages가 1~10분 안에 반영. 사업주 확인이 필요한 변경은 별도 브랜치에서 미리보기 후 승인받고 `main`에 반영.
9. **사진의 초상권**: 관객 얼굴이 크게 나온 사진, 다른 회사 로고가 크게 나온 사진은 쓰지 않음.

---

## 9. 오픈(도메인) — 2026-12-16 실행

| 주소 | 역할 |
|---|---|
| `pluswin.net` | **메인 사이트** (이 저장소를 직접 연결, GitHub Pages 커스텀 도메인) |
| `pluswin-hall.com` | 예전 Wix 홀 사이트 도메인 → 2026-12-16부터 **주소창은 `www.pluswin-hall.com` 그대로, 내용은 `hall.html`을 그대로 불러와 보여 줌** (pluswin-hall 저장소 `index.html`이 `https://www.pluswin.net/hall.html`을 가져와 `<base href>`와 `assets/js/mirror.js`를 붙여 그림). 홀 내용은 **`hall.html` 하나만 고치면 두 주소 다 바뀜**(최대 10분 캐시). 대표 주소(canonical)는 계속 `pluswin.net/hall.html` |

오픈 날 할 일:
1. `pluswin.net` 연결 (CNAME), HTTPS 확인
2. `pluswin-hall.com` → `https://pluswin.net/hall.html` 리다이렉트 (도메인 회사의 전달 기능 또는 이동 전용 작은 Pages 사이트)
3. 모든 HTML의 `og:image` 주소, `canonical`, `og:url`을 **pluswin.net 기준**으로 (pluswin-hall.com을 대표 주소로 쓰지 말 것 — 중복 페이지로 판단됨)
4. `<meta name="robots" content="noindex">` 제거, `robots.txt`·`sitemap.xml` 생성, Google Search Console 등록
5. 홀 자료 PDF 안의 사이트 주소 확인

2026-12-16 실행 결과: 대표 주소는 `https://www.pluswin.net/`(apex는 www로 넘어감). canonical·og:url·og:image 모두 www 기준. `robots.txt`·`sitemap.xml`(6쪽) 추가. 옛 Wix 주소 넘김 페이지: `about`·`cd`·`go-to-artist`·`koreankitchen-klovers` → `/`, `osaka`·`studio` → `/hall.html`, `contact` → `/#contact` (각 noindex). 그 밖의 없는 주소는 `404.html`이 첫 화면으로 보냄. 넘김 페이지는 sitemap에 넣지 말 것. Google Search Console: www.pluswin.net·pluswin-hall.com 모두 2026-12-16 등록·소유 확인 완료, sitemap.xml 제출 완료(www 기준 6쪽 인식).

---

## 10. 분석(GA4)

측정 ID `G-80L7MBMH2J` (각 HTML `<head>`). `analytics.js`가 다음 이벤트를 보냄:
`ticket_click`, `outbound_click`, `file_download`, `form_submit_rental`, `form_submit_stand`, `estimate_pdf_save`, `estimate_pdf_open`, `estimate_pdf_share`, `estimate_print`, `theme_toggle`.
(언어별 유입은 아직 별도 파라미터로 보내지 않음.)

---

## 11. 법적 표기

- 개인정보처리방침: `privacy.html` (안전관리조치 5항목, 미국 Google 서비스 이용과 외적 환경 파악, 열람 청구 절차·무료)
- 모든 페이지 푸터: 사진·포스터·글 무단 전재 금지 + 공연 정보 변경 가능 안내
- 공연 주의사항: 티켓 부정전매금지법 안내
- 특정상거래법 표기: 사이트 직접 판매가 없어 **불필요** (직접 판매를 시작하면 추가 필요)
