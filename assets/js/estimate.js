/* ============================================================
   PLUSWIN — estimate / application sheet builder
   Prices: PLUSWIN HALL OSAKA rate card (tax excluded).
   The input UI follows JP/KR/EN; the A4 sheet is always the
   official Japanese form.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- price table (税別) ---------- */
  var RATE = {
    weekday: { "12": 150000, am: 50000, pm: 110000 },
    holiday: { "12": 280000, am: 190000, pm: 190000 }
  };
  var OPT = { mic: 2700, ext: 25000, drum: 5000, trash: 1000, led: 10000, piano: 5000 };
  /* operator: sound+lighting / sound only / lighting only (tax excluded) */
  var OP_FEE = { both: 60000, sound: 30000, light: 30000 };
  var MGMT_FEE = { both: 20000, sound: 10000, light: 10000 };
  var OP_NAME = { both: "音響と照明オペレーター", sound: "音響のみオペレーター", light: "照明のみオペレーター" };
  var MGMT_NAME = { both: "音響と照明", sound: "音響のみ", light: "照明のみ" };
  var TAX_RATE = 0.1;
  var WD = ["日", "月", "火", "水", "木", "金", "土"];

  /* ---------- UI dictionary ---------- */
  var Q = {
    ja: {
      back: "料金表へ戻る", eyebrow: "ESTIMATE SHEET", title: "見積書・利用申込書",
      lead: "PLUSWIN HALL OSAKA のご利用料金を選ぶだけで、税別の見積りと「ご利用申込書」（A4・1枚）をその場で作成できます。金額はすべて税別の目安で、最終金額は日程・内容を確認のうえご案内します。",
      backBtn: "レンタル料金表を見る", availBtn: "レンタル相談へ",
      mailSend: "見積内容をメールで送る", consentLink: "プライバシーポリシー", consentTail: "に同意する（必須）", mailHint: "ご担当者名とメールアドレス（下の「お申込者」欄）を入力して送ると、見積内容がプラスウインに届き、同じ内容の控えがお客様のメールにも届きます。", mailNeed: "「お申込者」欄のご担当者名とメールアドレスを入力してください。", mailConsent: "プライバシーポリシーへの同意にチェックしてください。", mailSent: "送信しました。新しいタブが開かない場合は、ポップアップの許可をご確認ください。担当者より2〜3営業日以内にご連絡します。", mailSending: "送信中…", mailFail: "送信できませんでした。お手数ですが hallrental@pluswin.jp までメールでお送りください。", antispamNotice: "※ 営業・セールス・勧誘・取材目的での送信はご遠慮ください。本フォームはホールレンタル・見学のご相談専用です。", confirmNonSales: "営業・セールス目的ではないこと（レンタル・見学のご相談）を確認しました", needNonSales: "「営業・セールス目的ではないこと」の確認にチェックしてください。", savePdf: "見積書・申込書をPDF保存 (A4)", print: "印刷", reset: "リセット",
      toolsHint: "「PDF保存」を押すと、A4・1ページのPDFがそのまま保存されます。印刷するときは「印刷」を押してください。",
      pdfBusy: "PDFを作成しています…",
      pdfDone: "PDFを作成しました。保存されないときは、下の「PDFを開く」から開いて「共有 → ファイルに保存」で保存できます。",
      pdfOpen: "PDFを開く", pdfShare: "共有",
      pdfFail: "PDFを作成できませんでした。印刷画面から保存してください。",
      g1k: "EVENT", g1: "公演情報",
      date: "公演日", rateClass: "料金区分",
      rateAuto: "自動（曜日で判定）", rateWeekday: "平日（月〜金）", rateHoliday: "土日祝",
      hintWeekday: "{d} → 平日料金を適用します。",
      hintHoliday: "{d} → 土日祝料金を適用します。",
      hintHolidayManual: "{d} は平日です。祝日の場合は「土日祝」を選んでください。",
      inTime: "入り時刻", outTime: "退出時刻", rehearsal: "リハーサル", rehearsePh: "15:00〜16:30",
      open1: "開場 ①", open2: "開場 ②",
      start1: "本番 ① 開演", end1: "本番 ① 終演", start2: "本番 ② 開演", end2: "本番 ② 終演",
      g2k: "SHOW", g2: "公演内容",
      showTitle: "タイトル", titlePh: "公演タイトル", artist: "出演者", artistPh: "出演者名",
      cap: "集客予定（名）", adv: "入場料 前売（円）", door: "入場料 当日（円）", drink: "ドリンク代",
      drinkSep: "別（入場時に{fee}）", drinkInc: "込（券売数×{fee}を精算時）",
      drinkHint: "ドリンク代は税込・現金のみです。2027年1月1日以降に開催される公演は ¥700 になります（2026年12月31日までの公演は ¥600）。",
      g3k: "RENTAL & OPTIONS", g3: "ご利用料金",
      plan: "時間", plan12: "12時間パック 10:00〜22:00", planAm: "10:00〜16:00（6時間）", planPm: "16:00〜22:00（6時間）",
      qty: "数量", planHint: "平日 12時間 ¥150,000 ／ 土日祝 12時間 ¥280,000",
      optOp: "音響・照明オペレーター", optOpNone: "なし",
      optOpBoth: "音響と照明（¥60,000）", optOpSound: "音響のみ（¥30,000）", optOpLight: "照明のみ（¥30,000）",
      optMul: "オペレーター倍率", optMul1: "1", optMul15: "1.5（2公演・本番3時間超）",
      optMgmt: "持込みオペレーター管理費", optMgmtNone: "なし",
      optMgmtBoth: "音響と照明（¥20,000）", optMgmtSound: "音響のみ（¥10,000）", optMgmtLight: "照明のみ（¥10,000）",
      optMgmtNote: "主催者様でPA・照明オペを手配されたとき（音響10,000＋照明10,000）",
      optMic: "ワイヤレスマイク（1本）", optExt: "延長（1時間）", optDrum: "ドラムセット一式",
      optTrash: "ごみ処理費", optTrashNote: "ホールがごみ処理を行う場合の金額です。お持ち帰りの場合はかかりません。",
      optLed: "LED使用料", optPiano: "ステージピアノ（YAMAHA CP4 STAGE）", othersHead: "その他（自由入力）", ariaMicQ: "ワイヤレスマイクの本数", ariaExtQ: "延長の時間数", ariaO1n: "その他 1 の項目名", ariaO1a: "その他 1 の金額", ariaO2n: "その他 2 の項目名", ariaO2a: "その他 2 の金額", ariaO3n: "その他 3 の項目名", ariaO3a: "その他 3 の金額",
      sumItems: "合計金額（税別）", sumTax: "消費税（10%）", sumGrand: "ご契約金額計",
      g4k: "APPLICANT", g4: "お申込み者",
      company: "御社名", person: "ご担当者名", addr: "ご住所", tel: "TEL／FAX",
      mobile: "ご担当携帯電話", email: "e-mail", pay: "ご精算方法",
      pay1: "1. 事前お振込み", pay2: "2. 当日現金精算", payNote: "※ 1. 事前お振込みの場合は、請求書をお出しします。", issued: "申込日",
      previewHint: "A4・1枚（印刷プレビュー）", paperLabel: "PLUSWIN HALL OSAKA ご利用申込書",
      zoomOn: "拡大して見る", zoomOff: "全体を表示",
      resetConfirm: "入力内容をすべて消去します。よろしいですか？",
      printTitle: "PLUSWIN HALL OSAKA_ご利用申込書"
    },
    ko: {
      back: "요금표로 돌아가기", eyebrow: "ESTIMATE SHEET", title: "견적서·이용신청서",
      lead: "PLUSWIN HALL OSAKA의 이용 요금을 고르기만 하면 세금 별도 견적과 「이용신청서」(A4 1장)를 바로 만들 수 있습니다. 금액은 모두 세금 별도의 참고 금액이며, 최종 금액은 일정과 내용을 확인한 뒤 안내해 드립니다.",
      backBtn: "대관 요금표 보기", availBtn: "대관 문의로",
      mailSend: "견적 내용을 메일로 보내기", consentLink: "개인정보 처리방침", consentTail: "에 동의합니다 (필수)", mailHint: "아래 「신청자」 칸에 담당자 이름과 메일 주소를 입력하고 보내면, 견적 내용이 플러스윈에 전달되고 같은 내용의 사본이 고객님 메일로도 발송됩니다.", mailNeed: "「신청자」 칸의 담당자 이름과 메일 주소를 입력해 주세요.", mailConsent: "개인정보 처리방침 동의에 체크해 주세요.", mailSent: "전송했습니다. 새 탭이 열리지 않으면 팝업 허용을 확인해 주세요. 담당자가 2~3영업일 이내에 연락드립니다.", mailSending: "보내는 중…", mailFail: "보내지 못했습니다. 번거로우시더라도 hallrental@pluswin.jp 로 메일을 보내 주세요.", antispamNotice: "※ 영업·세일즈·권유·취재 목적의 발송은 삼가 주세요. 이 폼은 공연장 대관·답사 문의 전용입니다.", confirmNonSales: "영업·세일즈 목적이 아닌 대관·답사 문의임을 확인했습니다", needNonSales: "‘영업·세일즈 목적이 아님’ 확인에 체크해 주세요.", savePdf: "PDF 파일 저장 (A4)", print: "인쇄", reset: "초기화",
      toolsHint: "「PDF 파일 저장」을 누르면 A4 1장 PDF가 바로 저장됩니다. 인쇄할 때는 「인쇄」를 누르세요.",
      pdfBusy: "PDF 만드는 중…",
      pdfDone: "PDF를 만들었습니다. 저장이 안 되면 아래 「PDF 열기」를 눌러 「공유 → 파일에 저장」으로 저장하세요.",
      pdfOpen: "PDF 열기", pdfShare: "공유",
      pdfFail: "PDF를 만들지 못했습니다. 인쇄 화면에서 저장해 주세요.",
      g1k: "EVENT", g1: "공연 정보",
      date: "공연일", rateClass: "요금 구분",
      rateAuto: "자동 (요일로 판정)", rateWeekday: "평일 (월~금)", rateHoliday: "토·일·공휴일",
      hintWeekday: "{d} → 평일 요금이 적용됩니다.",
      hintHoliday: "{d} → 토·일·공휴일 요금이 적용됩니다.",
      hintHolidayManual: "{d} 평일 요금입니다. 공휴일이면 ‘토·일·공휴일’을 골라 주세요.",
      inTime: "입장(반입) 시각", outTime: "퇴장 시각", rehearsal: "리허설", rehearsePh: "15:00〜16:30",
      open1: "개장 ①", open2: "개장 ②",
      start1: "본 공연 ① 시작", end1: "본 공연 ① 종료", start2: "본 공연 ② 시작", end2: "본 공연 ② 종료",
      g2k: "SHOW", g2: "공연 내용",
      showTitle: "타이틀", titlePh: "공연 타이틀", artist: "출연자", artistPh: "출연자 이름",
      cap: "예상 관객(명)", adv: "입장료 예매(엔)", door: "입장료 당일(엔)", drink: "드링크비",
      drinkSep: "별도 (입장 시 {fee})", drinkInc: "포함 (판매 수×{fee} 정산 시)",
      drinkHint: "드링크비는 세금 포함·현금만 가능합니다. 2027년 1월 1일 이후 개최되는 공연은 ¥700입니다(2026년 12월 31일까지의 공연은 ¥600).",
      g3k: "RENTAL", g3: "이용 요금",
      plan: "시간", plan12: "12시간 패키지 10:00〜22:00", planAm: "10:00〜16:00 (6시간)", planPm: "16:00〜22:00 (6시간)",
      qty: "수량", planHint: "평일 12시간 ¥150,000 ／ 토·일·공휴일 12시간 ¥280,000",
      optOp: "음향·조명 오퍼레이터", optOpNone: "없음",
      optOpBoth: "음향+조명 (¥60,000)", optOpSound: "음향만 (¥30,000)", optOpLight: "조명만 (¥30,000)",
      optMul: "오퍼레이터 배율", optMul1: "1", optMul15: "1.5 (2회 공연·본공연 3시간 초과)",
      optMgmt: "외부 오퍼레이터 관리비", optMgmtNone: "없음",
      optMgmtBoth: "음향+조명 (¥20,000)", optMgmtSound: "음향만 (¥10,000)", optMgmtLight: "조명만 (¥10,000)",
      optMgmtNote: "주최 측이 PA·조명 오퍼레이터를 직접 준비한 경우 (음향 10,000 + 조명 10,000)",
      optMic: "무선 마이크 (1개)", optExt: "연장 (1시간)", optDrum: "드럼 세트",
      optTrash: "쓰레기 처리비", optTrashNote: "홀이 쓰레기를 처리하는 경우의 금액입니다. 직접 가져가시면 발생하지 않습니다.",
      optLed: "LED 사용료", optPiano: "스테이지 피아노 (YAMAHA CP4 STAGE)", othersHead: "그 외 (자유 입력)", ariaMicQ: "무선 마이크 개수", ariaExtQ: "연장 시간 수", ariaO1n: "그 외 1 항목 이름", ariaO1a: "그 외 1 금액", ariaO2n: "그 외 2 항목 이름", ariaO2a: "그 외 2 금액", ariaO3n: "그 외 3 항목 이름", ariaO3a: "그 외 3 금액",
      sumItems: "합계 금액 (세금 별도)", sumTax: "소비세 (10%)", sumGrand: "계약 금액 합계",
      g4k: "APPLICANT", g4: "신청자 정보",
      company: "회사명", person: "담당자명", addr: "주소", tel: "TEL／FAX",
      mobile: "담당자 휴대전화", email: "e-mail", pay: "결제 방법",
      pay1: "1. 사전 송금", pay2: "2. 당일 현금 정산", payNote: "※ 1. 사전 송금의 경우 청구서를 발행합니다.", issued: "신청일",
      previewHint: "A4 1장 (인쇄 미리보기)", paperLabel: "PLUSWIN HALL OSAKA 이용신청서 (일본어 양식)",
      zoomOn: "크게 보기", zoomOff: "전체 보기",
      resetConfirm: "입력한 내용을 모두 지웁니다. 계속할까요?",
      printTitle: "PLUSWIN HALL OSAKA_이용신청서"
    },
    en: {
      back: "Back to rate card", eyebrow: "ESTIMATE SHEET", title: "Quote & Application",
      lead: "Pick the PLUSWIN HALL OSAKA rates you need and this page builds a tax-excluded quote and the official one-page A4 application sheet. All prices are tax-excluded estimates; we confirm the final amount once we have checked your date and plans.",
      backBtn: "See the rate card", availBtn: "Rental enquiry",
      mailSend: "Email this quote", consentLink: "Privacy Policy", consentTail: " — I agree (required)", mailHint: "Enter the contact name and email in the Applicant section below, then send: the quote reaches PLUSWIN and a copy goes to your email.", mailNeed: "Please enter the contact name and email in the Applicant section.", mailConsent: "Please tick the box to agree to the Privacy Policy.", mailSent: "Sent. If no new tab opened, please allow pop-ups. We will reply within 2–3 business days.", mailSending: "Sending…", mailFail: "We could not send it. Please email hallrental@pluswin.jp instead.", antispamNotice: "Please refrain from sales, solicitation, or unsolicited press inquiries. This form is strictly for hall rental & site visit enquiries.", confirmNonSales: "I confirm this is a rental/site visit enquiry and not a sales solicitation.", needNonSales: "Please tick the confirmation that this is not a sales or solicitation enquiry.", savePdf: "Save as PDF (A4)", print: "Print", reset: "Reset",
      toolsHint: "“Save as PDF” writes the one-page A4 PDF straight away. Use “Print” for the print dialog.",
      pdfBusy: "Making the PDF…",
      pdfDone: "The PDF is ready. If it did not download, open it with “Open PDF” below and use Share → Save to Files.",
      pdfOpen: "Open PDF", pdfShare: "Share",
      pdfFail: "The PDF could not be made. Please save it from the print dialog.",
      g1k: "EVENT", g1: "Event details",
      date: "Event date", rateClass: "Rate type",
      rateAuto: "Automatic (by weekday)", rateWeekday: "Weekday (Mon–Fri)", rateHoliday: "Weekend & holidays",
      hintWeekday: "{d} → weekday rate applied.",
      hintHoliday: "{d} → weekend / holiday rate applied.",
      hintHolidayManual: "{d} is a weekday. Choose “Weekend & holidays” if it is a national holiday.",
      inTime: "Load-in", outTime: "Load-out", rehearsal: "Rehearsal", rehearsePh: "15:00–16:30",
      open1: "Doors ①", open2: "Doors ②",
      start1: "Show ① start", end1: "Show ① end", start2: "Show ② start", end2: "Show ② end",
      g2k: "SHOW", g2: "The show",
      showTitle: "Title", titlePh: "Show title", artist: "Artist", artistPh: "Artist name",
      cap: "Expected audience", adv: "Advance ticket (¥)", door: "Door ticket (¥)", drink: "Drink fee",
      drinkSep: "Separate ({fee} at entry)", drinkInc: "Included ({fee} × tickets, settled after)",
      drinkHint: "Drink fees include tax and are cash only. Shows held on or after January 1, 2027 are ¥700 (¥600 for shows up to December 31, 2026).",
      g3k: "RENTAL", g3: "Rental & options",
      plan: "Hours", plan12: "12-hour pack 10:00–22:00", planAm: "10:00–16:00 (6 h)", planPm: "16:00–22:00 (6 h)",
      qty: "Quantity", planHint: "Weekday 12 h ¥150,000 ／ Weekend & holidays 12 h ¥280,000",
      optOp: "Sound & lighting operator", optOpNone: "None",
      optOpBoth: "Sound + lighting (¥60,000)", optOpSound: "Sound only (¥30,000)", optOpLight: "Lighting only (¥30,000)",
      optMul: "Operator multiplier", optMul1: "1", optMul15: "1.5 (two shows / show over 3 h)",
      optMgmt: "Own-operator fee", optMgmtNone: "None",
      optMgmtBoth: "Sound + lighting (¥20,000)", optMgmtSound: "Sound only (¥10,000)", optMgmtLight: "Lighting only (¥10,000)",
      optMgmtNote: "When the organiser brings their own PA & lighting operator (sound 10,000 + lighting 10,000)",
      optMic: "Wireless microphone (each)", optExt: "Extension (per hour)", optDrum: "Drum kit",
      optTrash: "Waste disposal", optTrashNote: "Charged when the hall disposes of your waste. Free if you take it away.",
      optLed: "LED screen use", optPiano: "Stage piano (YAMAHA CP4 STAGE)", othersHead: "Other items", ariaMicQ: "Number of wireless microphones", ariaExtQ: "Extension hours", ariaO1n: "Other item 1 name", ariaO1a: "Other item 1 amount", ariaO2n: "Other item 2 name", ariaO2a: "Other item 2 amount", ariaO3n: "Other item 3 name", ariaO3a: "Other item 3 amount",
      sumItems: "Subtotal (tax excl.)", sumTax: "Consumption tax (10%)", sumGrand: "Contract total",
      g4k: "APPLICANT", g4: "Applicant",
      company: "Company", person: "Contact name", addr: "Address", tel: "TEL／FAX",
      mobile: "Mobile", email: "e-mail", pay: "Payment",
      pay1: "1. Advance bank transfer", pay2: "2. Cash on the day", payNote: "For “1. Advance bank transfer”, we issue an invoice.", issued: "Date issued",
      previewHint: "One A4 page (print preview)", paperLabel: "PLUSWIN HALL OSAKA application (Japanese form)",
      zoomOn: "View larger", zoomOff: "Fit to screen",
      resetConfirm: "Clear everything you entered?",
      printTitle: "PLUSWIN HALL OSAKA_application"
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var val = function (id) { var el = $(id); return el ? String(el.value || "").trim() : ""; };
  /* amounts and quantities can never be below zero: a minus sign typed into a box is ignored */
  var num = function (id) { var n = parseInt(val(id), 10); return isNaN(n) || n < 0 ? 0 : n; };
  var checked = function (id) { var el = $(id); return !!(el && el.checked); };
  var yen = function (n) { return "¥" + Math.round(n).toLocaleString("en-US"); };
  function set(id, html) {
    var el = $(id);
    if (el) el.innerHTML = html === "" || html == null ? "&nbsp;" : html;
  }

  function currentLang() {
    var l = document.documentElement.getAttribute("data-lang") || "ja";
    return Q[l] ? l : "ja";
  }

  /* ---------- language pass ---------- */
  function applyLang() {
    var d = Q[currentLang()];
    Array.prototype.forEach.call(document.querySelectorAll("[data-q]"), function (el) {
      var k = el.getAttribute("data-q");
      if (d[k] !== undefined) el.textContent = d[k];
    });
    var zbtn = $("estZoom");
    if (zbtn) zbtn.textContent = d[isZoomed ? "zoomOff" : "zoomOn"] || zbtn.textContent;
    Array.prototype.forEach.call(document.querySelectorAll("[data-q-aria]"), function (el) {
      var k = el.getAttribute("data-q-aria");
      if (d[k] !== undefined) el.setAttribute("aria-label", d[k]);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-q-ph]"), function (el) {
      var k = el.getAttribute("data-q-ph");
      if (d[k] !== undefined) el.setAttribute("placeholder", d[k]);
    });
    render();
  }

  /* ---------- date helpers ---------- */
  function parseDate(v) {
    if (!v) return null;
    var p = v.split("-");
    if (p.length !== 3) return null;
    var y = +p[0], m = +p[1], d = +p[2];
    if (!y || !m || !d) return null;
    return { y: y, m: m, d: d, dow: new Date(y, m - 1, d).getDay() };
  }
  function jpDate(dt) { return dt.y + "年" + dt.m + "月" + dt.d + "日（" + WD[dt.dow] + "）"; }
  /* the rate hint sits in the input UI, so its date follows the page language;
     the A4 sheet below is the official Japanese form and keeps jpDate */
  var DOW_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MON_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DOW_KO = ["일", "월", "화", "수", "목", "금", "토"];
  function uiDate(dt) {
    var l = currentLang();
    if (l === "ko") return dt.y + "년 " + dt.m + "월 " + dt.d + "일 (" + DOW_KO[dt.dow] + ")";
    if (l === "en") return DOW_EN[dt.dow] + " " + dt.d + " " + MON_EN[dt.m - 1] + " " + dt.y;
    return jpDate(dt);
  }

  /* the holiday table lives in fields.js (window.PW_JP_HOLIDAYS) so the date picker
     and the rate use the same list */
  var HOLIDAY_YEARS = { 2026: 1, 2027: 1 };
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function isHoliday(dt) { var h = window.PW_JP_HOLIDAYS || {}; return !!h[dt.y + "-" + pad2(dt.m) + "-" + pad2(dt.d)]; }

  function rateMode() {
    var forced = val("f-rate");
    if (forced === "weekday" || forced === "holiday") return forced;
    var dt = parseDate(val("f-date"));
    if (!dt) return "weekday";
    return dt.dow === 0 || dt.dow === 6 || isHoliday(dt) ? "holiday" : "weekday";
  }

  /* ---------- render ---------- */
  function render() {
    var d = Q[currentLang()];
    var dt = parseDate(val("f-date"));
    var mode = rateMode();
    var plan = val("f-plan") || "12";
    var qty = num("f-qty");

    /* rate hint */
    var hint = $("rateHint");
    if (hint) {
      if (!dt) hint.textContent = "";
      else {
        var tpl = mode === "holiday" ? d.hintHoliday : d.hintWeekday;
        var txt = tpl.replace("{d}", uiDate(dt));
        if (val("f-rate") === "auto" && mode === "weekday" && !HOLIDAY_YEARS[dt.y]) txt = d.hintHolidayManual.replace("{d}", uiDate(dt));
        hint.textContent = txt;
      }
    }

    /* sheet: header date */
    var iss = parseDate(val("f-issued"));
    set("s-issued-y", iss ? String(iss.y) : "");
    set("s-issued-m", iss ? String(iss.m) : "");
    set("s-issued-d", iss ? String(iss.d) : "");

    /* sheet: event */
    set("s-datecell", dt
      ? '<span class="strong" style="font-size:10.5pt">' + dt.y + " 年 " + dt.m + " 月 " + dt.d + " 日</span>（" + WD[dt.dow] + "）"
      : "");
    set("s-rehearsal", esc(val("f-rehearsal")));
    set("s-open1", esc(val("f-open1")));
    set("s-open2", esc(val("f-open2")));
    set("s-start1", esc(val("f-start1")));
    set("s-end1", esc(val("f-end1")));
    set("s-start2", esc(val("f-start2")));
    set("s-end2", esc(val("f-end2")));
    /* an empty ② leaves no stray mark on the printed sheet */
    var s2open = $("s-sess2-open"), s2show = $("s-sess2-show");
    if (s2open) s2open.style.display = val("f-open2") ? "" : "none";
    if (s2show) s2show.style.display = (val("f-start2") || val("f-end2")) ? "" : "none";
    set("s-in", esc(val("f-in")));
    set("s-out", esc(val("f-out")));
    set("s-title", esc(val("f-title")));
    set("s-artist", esc(val("f-artist")));
    set("s-cap", val("f-cap") ? esc(val("f-cap")) + " 名" : "");

    var adv = num("f-adv"), door = num("f-door");
    var priceBits = [];
    if (adv) priceBits.push("【前売】" + yen(adv));
    if (door) priceBits.push("【当日】" + yen(door));
    set("s-price", esc(priceBits.join("　")));

    var drink = val("f-drink") === "inc" ? "込" : "別";
    var drinkEl = $("s-drinkcell");
    if (drinkEl) {
      /* drink fee: ¥600 up to 2026-12-31, ¥700 for shows on or after 2027-01-01 (tax included, cash only) */
      var drinkDate = val("f-date");
      var drinkFee = drinkDate && drinkDate >= "2027-01-01" ? 700 : 600;
      var feeTxt = currentLang() === "en" ? "¥" + drinkFee : drinkFee + (currentLang() === "ko" ? "엔" : "円");
      ["sep", "inc"].forEach(function (k) {
        var op = document.querySelector('#f-drink option[value="' + k + '"]');
        if (op) op.textContent = String(d[k === "sep" ? "drinkSep" : "drinkInc"] || "").replace("{fee}", feeTxt);
      });
      var drinkSub = drinkDate
        ? "《込》の場合、券売数×" + drinkFee + "円を精算時に頂きます。<br>《別》の場合、入場時に" + drinkFee + "円を徴収します。"
        : "《込》の場合、券売数×600円（2027年1月1日以降の公演は×700円）を精算時に頂きます。<br>《別》の場合、入場時に600円（2027年1月1日以降の公演は700円）を徴収します。";
      drinkEl.innerHTML =
        '<span class="strong">《' + drink + '》</span>' +
        '<span class="sub">' + drinkSub + '</span>';
    }

    /* sheet: rental row */
    ["s-q-wd-12", "s-q-wd-am", "s-q-wd-pm", "s-q-hd-12", "s-q-hd-am", "s-q-hd-pm"].forEach(function (id) { set(id, ""); });
    ["s-a-wd-12", "s-a-wd-am", "s-a-wd-pm", "s-a-hd-12", "s-a-hd-am", "s-a-hd-pm"].forEach(function (id) { set(id, ""); });

    var prefix = mode === "holiday" ? "hd" : "wd";
    var rentalAmount = 0;
    if (qty > 0) {
      rentalAmount = RATE[mode][plan] * qty;
      set("s-q-" + prefix + "-" + plan, String(qty));
      set("s-a-" + prefix + "-" + plan, (RATE[mode][plan] * qty).toLocaleString("en-US"));
    }

    /* options */
    var opSel = val("f-op") || "0";
    var opBase = OP_FEE[opSel] || 0;
    var opMul = val("f-opmul") === "1.5" ? 1.5 : 1;
    var opAmount = opBase * opMul;
    set("s-n-op", esc(opBase ? OP_NAME[opSel] : "音響、照明オペレーター"));
    set("s-u-op", (opBase || 60000).toLocaleString("en-US"));
    set("s-q-op", opBase ? (opMul === 1.5 ? "1.5" : "1") : "");
    set("s-a-op", opBase ? opAmount.toLocaleString("en-US") : "");

    var mgmtSel = val("f-mgmt") || "0";
    var mgmt = MGMT_FEE[mgmtSel] || 0;
    set("s-n-mgmt", mgmt
      ? '持込みオペレーター管理費<span class="sub">' + esc(MGMT_NAME[mgmtSel]) + "</span>"
      : "持込みオペレーター管理費");
    set("s-u-mgmt", (mgmt || 20000).toLocaleString("en-US"));
    set("s-q-mgmt", mgmt ? "1" : "");
    set("s-a-mgmt", mgmt ? mgmt.toLocaleString("en-US") : "");

    var micQ = checked("f-mic") ? Math.max(1, num("f-micq")) : 0;
    set("s-q-mic", micQ ? String(micQ) : "");
    set("s-a-mic", micQ ? (OPT.mic * micQ).toLocaleString("en-US") : "");

    var extQ = checked("f-ext") ? Math.max(1, num("f-extq")) : 0;
    set("s-q-ext", extQ ? String(extQ) : "");
    set("s-a-ext", extQ ? (OPT.ext * extQ).toLocaleString("en-US") : "");

    var drum = checked("f-drum") ? OPT.drum : 0;
    set("s-q-drum", drum ? "1" : "");
    set("s-a-drum", drum ? OPT.drum.toLocaleString("en-US") : "");

    var trash = checked("f-trash") ? OPT.trash : 0;
    set("s-q-trash", trash ? "1" : "");
    set("s-a-trash", trash ? OPT.trash.toLocaleString("en-US") : "");

    var led = checked("f-led") ? OPT.led : 0;
    set("s-q-led", led ? "1" : "");
    set("s-a-led", led ? OPT.led.toLocaleString("en-US") : "");

    var piano = checked("f-piano") ? OPT.piano : 0;
    set("s-q-piano", piano ? "1" : "");
    set("s-a-piano", piano ? OPT.piano.toLocaleString("en-US") : "");

    /* others */
    var otherSum = 0;
    [1, 2, 3].forEach(function (i) {
      var nm = val("f-o" + i + "n"), am = num("f-o" + i + "a");
      set("s-o" + i + "n", esc(nm));
      set("s-o" + i + "a", am ? am.toLocaleString("en-US") : "");
      otherSum += am;
    });

    /* totals */
    var subtotal = rentalAmount + opAmount + mgmt + OPT.mic * micQ + OPT.ext * extQ + drum + trash + led + piano + otherSum;
    var tax = Math.floor(subtotal * TAX_RATE);
    var grand = subtotal + tax;

    set("s-total", subtotal ? subtotal.toLocaleString("en-US") : "");
    set("s-tax", tax ? tax.toLocaleString("en-US") : "");
    set("s-grand", grand ? grand.toLocaleString("en-US") : "");

    var sS = $("sum-sub"), sT = $("sum-tax"), sG = $("sum-grand");
    if (sS) sS.textContent = yen(subtotal);
    if (sT) sT.textContent = yen(tax);
    if (sG) sG.textContent = yen(grand);

    /* applicant */
    set("s-company", esc(val("f-company")));
    set("s-person", esc(val("f-person")));
    set("s-addr", esc(val("f-addr")));
    set("s-tel", esc(val("f-tel")));
    set("s-mobile", esc(val("f-mobile")));
    set("s-email", esc(val("f-email")));

    /* payment mark */
    var pay = val("f-pay") || "1";
    var p1 = $("s-pay1"), p2 = $("s-pay2");
    if (p1) p1.classList.toggle("is-on", pay === "1");
    if (p2) p2.classList.toggle("is-on", pay === "2");

    fit();
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------- fit the A4 sheet into its column ---------- */
  /* enlarged mode: the sheet takes the full row under the form and is scaled by
     width only, so the type is closer to the printed size (the sticky column on
     a laptop is capped by the window height, which is what made it small) */
  var isZoomed = false;
  function fit() {
    var holder = $("paperHolder"), paper = $("paper");
    if (!holder || !paper) return;
    var w = holder.clientWidth;
    if (!w) return;
    var pw = paper.offsetWidth || 794;
    var ph = paper.offsetHeight || 1123;
    var s = Math.min(1, w / pw);
    /* on the wide layout the sheet is pinned under the header, so also fit its height */
    if (!isZoomed && window.matchMedia("(min-width:1081px)").matches) {
      var avail = window.innerHeight - 92 - 34;
      s = Math.min(s, Math.max(0.42, avail / ph));
    }
    paper.style.transform = "translateX(-50%) scale(" + s + ")";
    holder.style.height = Math.round(ph * s) + "px";
  }

  function setZoom(on) {
    isZoomed = !!on;
    var wrap = document.querySelector(".est-preview");
    if (wrap) wrap.classList.toggle("is-zoomed", isZoomed);
    var btn = $("estZoom");
    if (btn) {
      btn.setAttribute("aria-pressed", isZoomed ? "true" : "false");
      btn.textContent = Q[currentLang()][isZoomed ? "zoomOff" : "zoomOn"];
    }
    fit();
    if (isZoomed && wrap) {
      try { wrap.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) { wrap.scrollIntoView(); }
    }
  }

  /* ============================================================
     Direct PDF export
     iOS (and in-app browsers such as WKWebView) silently ignore
     window.print(), so the sheet is also rendered to a real A4 PDF
     with html2canvas + jsPDF and downloaded straight away.
     The libraries are served from this site (assets/js/vendor) and
     fall back to the CDN only if the local copy cannot run.
     ============================================================ */
  var A4 = { w: 210, h: 297, scale: 3 };
  var VENDOR = {
    /* html2canvas-pro 2.6.5, not html2canvas 1.4.1: the original paints the
       text of every table cell a few pixels too low, so the row rules cut
       through the glyphs and the sheet reads as broken. The fork keeps the
       same html2canvas(element, options) API and lays text out correctly. */
    html2canvas: {
      local: "assets/js/vendor/html2canvas.min.js",
      cdn: "https://cdn.jsdelivr.net/npm/html2canvas-pro@2.6.5/dist/html2canvas-pro.min.js",
      ok: function () { return typeof window.html2canvas === "function"; }
    },
    jspdf: {
      local: "assets/js/vendor/jspdf.umd.min.js",
      cdn: "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
      ok: function () { return !!(window.jspdf && window.jspdf.jsPDF); }
    }
  };
  var libPromise = null;
  var pdfState = { busy: false, url: "", name: "", blob: null };

  function nextFrame() {
    return new Promise(function (resolve) {
      if (window.requestAnimationFrame) window.requestAnimationFrame(function () { resolve(); });
      else setTimeout(resolve, 16);
    });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error("could not load " + src)); };
      (document.head || document.documentElement).appendChild(s);
    });
  }

  function ensureLib(spec) {
    if (spec.ok()) return Promise.resolve();
    return loadScript(spec.local)
      .then(function () { if (!spec.ok()) throw new Error("local copy did not initialise"); })
      .catch(function () { return loadScript(spec.cdn); })
      .then(function () { if (!spec.ok()) throw new Error("library unavailable"); });
  }

  function ensurePdfLibs() {
    if (!libPromise) {
      libPromise = ensureLib(VENDOR.html2canvas).then(function () { return ensureLib(VENDOR.jspdf); });
      libPromise.catch(function () { libPromise = null; });
    }
    return libPromise;
  }

  function pdfFileName() {
    var extra = (val("f-company") || val("f-title") || "")
      .replace(/[\\/:*?"<>|\r\n\t]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    var base = Q[currentLang()].printTitle + (extra ? "_" + extra : "");
    return base.slice(0, 90).replace(/\s+$/, "") + ".pdf";
  }

  /* a clean, untransformed copy of the sheet, parked at the top of the
     viewport under the “making the PDF” overlay */
  function paperStage() {
    var src = $("paper");
    if (!src) return null;
    var stage = document.createElement("div");
    stage.className = "pdf-stage";
    stage.setAttribute("aria-hidden", "true");
    var clone = src.cloneNode(true);
    clone.removeAttribute("id");
    stage.appendChild(clone);
    document.body.appendChild(stage);
    return stage;
  }

  function buildPdf() {
    render();
    var stage = paperStage();
    if (!stage) return Promise.reject(new Error("sheet not found"));
    var clone = stage.firstElementChild;
    var w = Math.ceil(clone.offsetWidth) || 794;
    var h = Math.ceil(clone.offsetHeight) || 1123;
    return nextFrame().then(nextFrame).then(function () {
      return window.html2canvas(clone, {
        scale: A4.scale,
        backgroundColor: "#ffffff",
        logging: false,
        useCORS: true,
        windowWidth: Math.max(window.innerWidth, w),
        windowHeight: Math.max(window.innerHeight, h),
        scrollX: 0,
        scrollY: 0
      });
    }).then(function (canvas) {
      var doc = new window.jspdf.jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
      doc.addImage(canvas.toDataURL("image/jpeg", 0.94), "JPEG", 0, 0, A4.w, A4.h, undefined, "FAST");
      var name = pdfFileName();
      doc.setProperties({
        title: name.replace(/\.pdf$/i, ""),
        subject: "PLUSWIN HALL OSAKA - estimate & application sheet",
        author: "PLUSWIN HALL OSAKA",
        creator: "PLUSWIN HALL OSAKA web estimate builder"
      });
      var out = { blob: doc.output("blob"), name: name };
      stage.remove();
      return out;
    }).then(null, function (err) {
      stage.remove();
      throw err;
    });
  }

  function pdfFile(blob, name) {
    try { return new File([blob], name, { type: "application/pdf" }); } catch (e) { return null; }
  }

  function canSharePdf(blob, name) {
    var f = pdfFile(blob, name);
    return !!(f && navigator.canShare && navigator.canShare({ files: [f] }));
  }

  function setPdfBusy(on) {
    pdfState.busy = !!on;
    var btn = $("btnSavePdf");
    var label = btn && btn.querySelector("[data-q]");
    if (btn) {
      btn.classList.toggle("is-loading", !!on);
      btn.setAttribute("aria-busy", on ? "true" : "false");
    }
    if (label) label.textContent = Q[currentLang()][on ? "pdfBusy" : "savePdf"];
    var overlay = $("pdfBusy");
    if (overlay) overlay.hidden = !on;
    document.documentElement.classList.toggle("pdf-is-busy", !!on);
  }

  function showPdfNote(message, url, name, shareable) {
    var note = $("pdfNote"), text = $("pdfNoteText"), link = $("pdfOpen"), share = $("btnShare");
    if (!note) return;
    if (text) text.textContent = message;
    if (link) {
      link.hidden = !url;
      if (url) { link.href = url; link.download = name; }
    }
    if (share) share.hidden = !(url && shareable);
    note.hidden = false;
  }

  function offerPdf(blob, name) {
    if (pdfState.url) { try { URL.revokeObjectURL(pdfState.url); } catch (e) {} }
    var url = URL.createObjectURL(blob);
    pdfState.url = url;
    pdfState.name = name;
    pdfState.blob = blob;

    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    if ("download" in a) a.click();
    setTimeout(function () { a.remove(); }, 4000);

    showPdfNote(Q[currentLang()].pdfDone, url, name, canSharePdf(blob, name));
  }

  function sharePdf() {
    var f = pdfState.blob ? pdfFile(pdfState.blob, pdfState.name) : null;
    if (!f || !navigator.share) return;
    navigator.share({ files: [f], title: pdfState.name.replace(/\.pdf$/i, "") }).catch(function () {});
  }

  function printSheet() {
    var prev = document.title;
    var k = val("f-company") || val("f-title");
    document.title = Q[currentLang()].printTitle + (k ? "_" + k : "");
    var restore = function () {
      document.title = prev;
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    try { window.print(); } catch (e) {}
    /* some browsers never fire afterprint on a cancelled dialog */
    setTimeout(restore, 20000);
  }

  function savePdf() {
    if (pdfState.busy) return;
    var note = $("pdfNote");
    if (note) note.hidden = true;
    setPdfBusy(true);
    ensurePdfLibs()
      .then(buildPdf)
      .then(function (out) {
        setPdfBusy(false);
        offerPdf(out.blob, out.name);
      })
      .catch(function (err) {
        if (window.console && console.warn) console.warn("[estimate] PDF export failed:", err);
        setPdfBusy(false);
        showPdfNote(Q[currentLang()].pdfFail, "", "", false);
        printSheet();
      });
  }


  /* ---------- email the quote (Apps Script → hallrental@, copy to the customer) ---------- */
  function cellText(td) { return (td.textContent || "").replace(/\s+/g, " ").trim(); }
  function quoteSummary() {
    var lines = [];
    var add = function (k, v) { if (v) lines.push(k + "：" + v); };
    add("公演日", val("f-date"));
    add("入り／退出", (val("f-in") || "") + " – " + (val("f-out") || ""));
    add("タイトル", val("f-title"));
    add("出演者", val("f-artist"));
    add("集客予定", val("f-cap") ? val("f-cap") + "名" : "");
    lines.push("");
    lines.push("【お見積り（税別）】");
    var ids = Array.prototype.slice.call(document.querySelectorAll('[id^="s-a-"], #s-o1a, #s-o2a, #s-o3a'));
    ids.forEach(function (el) {
      var amt = cellText(el);
      if (!amt || amt === "0") return;
      var tr = el.closest("tr");
      if (!tr) return;
      var label = Array.prototype.filter.call(tr.cells, function (c) {
        return !c.classList.contains("lb") && !/^s-[qa]-/.test(c.id) && !c.classList.contains("mono") && !/^s-o\da$/.test(c.id);
      }).map(cellText).filter(Boolean).join(" ");
      var q = tr.querySelector('[id^="s-q-"]');
      var qty = q ? cellText(q) : "";
      lines.push("・" + label + (qty && qty !== "1" ? " × " + qty : "") + "　¥" + amt.replace(/^¥/, ""));
    });
    lines.push("小計：¥" + cellText($("s-total")).replace(/^¥/, ""));
    lines.push("消費税：¥" + cellText($("s-tax")).replace(/^¥/, ""));
    lines.push("合計：¥" + cellText($("s-grand")).replace(/^¥/, ""));
    lines.push("※金額は目安です。最終金額は日程・内容を確認のうえご案内します。");
    lines.push("");
    lines.push("【お申込者】");
    add("御社名", val("f-company"));
    add("ご担当者名", val("f-person"));
    add("ご住所", val("f-addr"));
    add("TEL／FAX", val("f-tel"));
    add("携帯電話", val("f-mobile"));
    add("e-mail", val("f-email"));
    return lines.join("\n");
  }
  function mailNote(msg, ok) {
    var n = $("mailNote");
    if (!n) return;
    n.textContent = msg;
    n.hidden = false;
    n.classList.toggle("is-ok", !!ok);
  }
  function sendQuoteMail() {
    var L = Q[currentLang()];
    render();
    var base = location.pathname.replace(/[^\/]*$/, "");
    var lang = document.documentElement.getAttribute("data-lang") || new URLSearchParams(location.search).get("lang") || "ja";
    /* hidden trap: a bot that filled the off-screen field is shown the normal
       success page, but nothing is sent to the endpoint */
    if (val("f-website")) {
      location.href = base + "assets/sent.html?from=estimate&lang=" + lang;
      return;
    }
    var email = val("f-email"), person = val("f-person");
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!person || !emailOk) {
      mailNote(L.mailNeed, false);
      var target = !person ? $("f-person") : $("f-email");
      if (target) { target.focus(); target.scrollIntoView({ block: "center", behavior: "smooth" }); }
      return;
    }
    if (!checked("f-consent")) { mailNote(L.mailConsent, false); return; }
    if (!checked("f-nonsales")) {
      mailNote(L.needNonSales, false);
      var ns = $("f-nonsales");
      if (ns) { ns.focus(); ns.scrollIntoView({ block: "center", behavior: "smooth" }); }
      return;
    }
    var summary = quoteSummary();
    if (window.PLUSWIN_FORM_ENDPOINT && window.PLUSWIN_POST) {
      var btn = $("btnMail");
      if (btn) btn.disabled = true;
      mailNote(L.mailSending || "…", true);
      window.PLUSWIN_POST({
        _form: "estimate",
        _subject: "【見積依頼】PLUSWIN HALL OSAKA " + (val("f-date") || "日程未定") + " / " + (val("f-company") || person),
        _autoresponse: "PLUSWIN HALL OSAKA へのお見積りのご依頼ありがとうございます。以下の内容で承りました。担当者より2〜3営業日以内にご連絡いたします。\n\n" + summary,
        "お名前 / Name": person,
        email: email,
        "見積内容 / Quote": summary,
        "非営業目的の確認 / Non-sales confirmation": "確認済み",
        "プライバシーポリシー同意 / Privacy consent": "同意"
      }).then(function () {
        location.href = base + "assets/sent.html?from=estimate" + (lang ? "&lang=" + lang : "");
      }).catch(function () {
        if (btn) btn.disabled = false;
        mailNote(L.mailFail || "送信できませんでした。hallrental@pluswin.jp までメールでお送りください。", false);
      });
      return;
    }
    /* site.js always provides the endpoint; if it is missing, open the
       visitor's mail app with the same subject and summary filled in */
    var subject = "【見積依頼】PLUSWIN HALL OSAKA " + (val("f-date") || "日程未定") + " / " + (val("f-company") || person);
    var body = summary + "\n\nプラスウイン株式会社 PLUSWIN HALL OSAKA\nTEL 06-6536-2002（受付 平日 10:00–18:00）／ hallrental@pluswin.jp";
    location.href = "mailto:hallrental@pluswin.jp?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    mailNote(L.mailSent, true);
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    var today = new Date();
    var iso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    if ($("f-issued") && !$("f-issued").value) $("f-issued").value = iso;

    var panel = document.querySelector(".est-panel");
    if (panel) {
      panel.addEventListener("input", render);
      panel.addEventListener("change", render);
      /* clear a minus amount from the box itself once the visitor leaves it */
      panel.addEventListener("change", function (e) {
        var t = e.target;
        if (t && t.type === "number" && t.value !== "" && +t.value < 0) { t.value = ""; render(); }
      });
    }

    var btnSave = $("btnSavePdf");
    if (btnSave) btnSave.addEventListener("click", savePdf);

    var btnMail = $("btnMail");
    if (btnMail) btnMail.addEventListener("click", sendQuoteMail);

    var btnShare = $("btnShare");
    if (btnShare) btnShare.addEventListener("click", sharePdf);

    var btnPrint = $("btnPrint");
    if (btnPrint) btnPrint.addEventListener("click", printSheet);

    var btnZoom = $("estZoom");
    if (btnZoom) btnZoom.addEventListener("click", function () { setZoom(!isZoomed); });

    var btnReset = $("btnReset");
    if (btnReset) {
      btnReset.addEventListener("click", function () {
        if (!window.confirm(Q[currentLang()].resetConfirm)) return;
        var pdfNote = $("pdfNote");
        if (pdfNote) pdfNote.hidden = true;
        var mailNoteEl = $("mailNote");
        if (mailNoteEl) { mailNoteEl.hidden = true; mailNoteEl.textContent = ""; }
        ["f-date", "f-rehearsal", "f-open2", "f-start2", "f-end2", "f-title", "f-artist", "f-cap",
         "f-adv", "f-door", "f-o1n", "f-o1a", "f-o2n", "f-o2a", "f-o3n", "f-o3a",
         "f-company", "f-person", "f-addr", "f-tel", "f-mobile", "f-email", "f-website"].forEach(function (id) {
          if ($(id)) $(id).value = "";
        });
        if ($("f-in")) $("f-in").value = "10:00";
        if ($("f-out")) $("f-out").value = "22:00";
        if ($("f-open1")) $("f-open1").value = "17:00";
        if ($("f-start1")) $("f-start1").value = "17:30";
        if ($("f-end1")) $("f-end1").value = "19:30";
        if ($("f-qty")) $("f-qty").value = "1";
        if ($("f-micq")) $("f-micq").value = "1";
        if ($("f-extq")) $("f-extq").value = "1";
        ["f-mic", "f-ext", "f-drum", "f-trash", "f-led", "f-piano", "f-consent", "f-nonsales"].forEach(function (id) {
          if ($(id)) $(id).checked = false;
        });
        if ($("f-rate")) $("f-rate").value = "auto";
        if ($("f-plan")) $("f-plan").value = "12";
        if ($("f-op")) $("f-op").value = "0";
        if ($("f-opmul")) $("f-opmul").value = "1";
        if ($("f-mgmt")) $("f-mgmt").value = "0";
        if ($("f-drink")) $("f-drink").value = "sep";
        if ($("f-pay")) $("f-pay").value = "1";
        if ($("f-issued")) $("f-issued").value = iso;
        if (window.pwFields) window.pwFields.syncAll();
        render();
      });
    }

    applyLang();

    var ro = window.ResizeObserver ? new ResizeObserver(function () { fit(); }) : null;
    if (ro) ro.observe(document.querySelector(".est-preview"));
    window.addEventListener("resize", fit);
    window.addEventListener("beforeprint", fit);
    document.addEventListener("pw:lang", applyLang);
  });
})();
