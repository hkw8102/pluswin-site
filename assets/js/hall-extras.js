/* ============================================================
   PLUSWIN HALL OSAKA — hall.html extras
   · FAQ accordion (12 questions, JP / KR / EN)
   · rental availability calendar (○ / △ / ×) from hall-availability.js
   · picking a date pre-fills the rental enquiry form
   ============================================================ */

/* ---------- FAQ ---------- */
const FAQ_ITEMS = [
  {
    q: { ja: "ドリンク代はかかりますか？", ko: "드링크비가 있나요?", en: "Is there a drink fee?" },
    a: {
      ja: "入場時に、チケット代とは別に1ドリンク代が必要です。2026年12月31日までの公演は ¥600、2027年1月1日以降の公演は ¥700（いずれも税込・現金のみ）です。",
      ko: "입장할 때 티켓 값과는 별도로 1드링크비가 필요합니다. 2026년 12월 31일까지의 공연은 ¥600, 2027년 1월 1일 이후 공연은 ¥700(모두 세금 포함·현금만 가능)입니다.",
      en: "A one-drink fee is required at entry, separate from the ticket price: ¥600 for shows up to December 31, 2026, and ¥700 for shows from January 1, 2027 (tax included, cash only)."
    }
  },
  {
    q: { ja: "ロッカーはありますか？", ko: "사물함이 있나요?", en: "Are there lockers?" },
    a: {
      ja: "会場内に観客用のロッカーはありません（楽屋のロッカーは出演者専用です）。お荷物は、お越しになる前に日本橋駅・なんば駅などの駅のコインロッカーへお預けください。",
      ko: "공연장 안에 관객용 사물함은 없습니다(대기실 사물함은 출연자 전용입니다). 짐은 오시기 전에 니혼바시역·난바역 등 역 코인로커에 맡겨 주세요.",
      en: "There are no lockers for audience members inside the venue (the lockers in the dressing rooms are for performers only). Please leave your belongings in a coin locker at Nihonbashi, Namba or another nearby station before you arrive."
    }
  },
  {
    q: { ja: "途中で再入場できますか？", ko: "중간에 다시 입장할 수 있나요?", en: "Can I re-enter during the show?" },
    a: {
      ja: "再入場の可否は公演により異なります。当日、会場スタッフにご確認ください。",
      ko: "재입장 가능 여부는 공연마다 다릅니다. 당일 현장 스태프에게 확인해 주세요.",
      en: "Re-entry depends on the show. Please ask the venue staff on the day."
    }
  },
  {
    q: { ja: "写真・動画の撮影はできますか？", ko: "사진·영상 촬영을 할 수 있나요?", en: "Can I take photos or videos?" },
    a: {
      ja: "写真・動画の撮影の可否は公演ごとに異なります。特典会の撮影方法も公演により異なるため、各公演の案内・注意事項をご確認のうえ、当日は会場スタッフの指示に従ってください。",
      ko: "사진·영상 촬영 가능 여부는 공연마다 다릅니다. 특전회 촬영 방법도 공연마다 다르므로, 각 공연의 안내·주의사항을 확인해 주시고 당일에는 현장 스태프의 안내에 따라 주세요.",
      en: "Whether photos or videos may be taken differs by show, and fan-event photo rules vary too. Please check each show's notice and follow the venue staff's instructions on the day."
    }
  },
  {
    q: { ja: "年齢制限はありますか？", ko: "나이 제한이 있나요?", en: "Is there an age limit?" },
    a: {
      ja: "3歳未満のお子様はご入場いただけません。公演ごとに条件が異なる場合は、各公演の案内をご確認ください。",
      ko: "만 3세 미만은 입장할 수 없습니다. 공연마다 조건이 다른 경우에는 각 공연 안내를 확인해 주세요.",
      en: "Children under 3 are not admitted. Where a show has different conditions, please check that show's notice."
    }
  },
  {
    q: { ja: "車椅子・ベビーカーで行けますか？", ko: "휠체어·유모차로 갈 수 있나요?", en: "Can I come with a wheelchair or stroller?" },
    a: {
      ja: "会場はビルの地下1階です。車椅子・ベビーカーのご利用や、お足元に不安がある場合は、事前にお問い合わせください。公演ごとにご案内します。",
      ko: "공연장은 빌딩 지하 1층입니다. 휠체어·유모차를 이용하시거나 계단 이용이 불편하신 경우에는 미리 문의해 주세요. 공연마다 안내드립니다.",
      en: "The hall is on B1 of the building. If you use a wheelchair or stroller, or are unsure about the stairs, please contact us in advance — we will advise for each show."
    }
  },
  {
    q: { ja: "スタンド花・バルーンは送れますか？", ko: "스탠드 화환·벌룬을 보낼 수 있나요?", en: "Can I send a flower or balloon stand?" },
    link: { href: "stand.html", ja: "祝花・差し入れのご案内・申請", ko: "축하 화환·선물 안내·신청", en: "Flowers & gifts guide and application" },
    a: {
      ja: "プラスウイン主催公演のみ、事前申請制で受け付けます（開催1か月前から）。搬入・撤去の時間は申請後にお知らせします。お花屋様への引き取り手配もあわせてお願いします。他会場のレンタルイベントは対象外です。主催者様へお問い合わせください。",
      ko: "플러스윈 주최 공연만 사전 신청제로 접수합니다(공연 1개월 전부터). 반입·철수 시간은 신청 후에 안내드립니다. 꽃집에 수거 준비도 함께 부탁해 주세요. 다른 공연장의 대관 이벤트는 대상이 아닙니다. 주최자 측으로 문의해 주세요.",
      en: "Only for PLUSWIN-produced shows, by advance application from one month before the date. Delivery and removal times are confirmed after you apply, and collection must be arranged with your florist. External venues and rental events are excluded. Please contact the event organizer."
    }
  },
  {
    q: { ja: "物販や特典会はありますか？", ko: "굿즈 판매나 특전회가 있나요?", en: "Is there merchandise or a fan event?" },
    a: {
      ja: "物販・特典会の内容は公演ごとに異なります。特典会への参加には、入場チケットと当日配布の参加券が必要です。詳しくは各公演の案内をご確認ください。",
      ko: "굿즈 판매·특전회 내용은 공연마다 다릅니다. 특전회 참가에는 입장권과 당일 배포되는 참가권이 필요합니다. 자세한 내용은 각 공연 안내를 확인해 주세요.",
      en: "Merchandise and fan events differ by show. Entry to a fan event needs your admission ticket plus the participation ticket handed out on the day — see each show's notice."
    }
  },
  {
    q: { ja: "チケットのキャンセル・払い戻しはできますか？", ko: "티켓을 취소하거나 환불받을 수 있나요?", en: "Can I cancel or get a refund?" },
    a: {
      ja: "プラスウイン主催公演では、ご購入後のキャンセル・払い戻し・公演日の変更はできません。公演が中止となった場合は、公式SNSと販売サイトでご案内します。レンタル公演の場合は主催者様へお問い合わせください。",
      ko: "플러스윈 주최 공연은 구매 후 취소·환불·공연일 변경을 할 수 없습니다. 공연이 취소된 경우에는 공식 SNS와 판매 사이트에서 안내합니다. 대관 공연의 경우 주최자 측으로 문의해 주세요.",
      en: "For PLUSWIN-produced shows, cancellations, refunds and date changes are not possible after purchase. If a show is cancelled, we will announce it on our official SNS and at the ticket seller. For rented (hall-rental) shows, please contact the event organiser."
    }
  },
  {
    q: { ja: "落とし物をしたときは？", ko: "분실물이 생기면 어떻게 하나요?", en: "What if I lose something?" },
    a: {
      ja: "会場でお預かりしています。保管期間は公演日から1週間です。1週間を過ぎた場合は処分いたします。公演日・お名前・品物の特徴を添えて、06-6536-2002 または hallrental@pluswin.jp までご連絡ください。",
      ko: "공연장에서 보관하고 있습니다. 보관 기간은 공연일로부터 1주일이며, 1주일이 지나면 처분합니다. 공연일·이름·물건의 특징을 적어 06-6536-2002 또는 hallrental@pluswin.jp로 연락해 주세요.",
      en: "Lost items are kept at the venue for one week from the show date, then disposed of. Please contact 06-6536-2002 or hallrental@pluswin.jp with the show date, your name and a description of the item."
    }
  },
  {
    q: { ja: "会場への行き方を教えてください。", ko: "공연장까지 가는 길을 알려 주세요.", en: "How do I get to the hall?" },
    a: {
      ja: "地下鉄 日本橋駅の2番出口から徒歩約4分、なんば駅から徒歩約8分です。会場は美松ビルの地下1階です。駅からの道順は、上の「アクセス」をご覧ください。",
      ko: "지하철 니혼바시역 2번 출구에서 도보 약 4분, 난바역에서 도보 약 8분입니다. 공연장은 미마츠빌딩 지하 1층입니다. 역에서 오는 길은 위의 '오시는 길'을 봐 주세요.",
      en: "About 4 minutes on foot from Nihonbashi Station Exit 2 and about 8 minutes from Namba Station. The hall is on B1 of the Mimatsu Building — see Access above for the route from each station."
    }
  },
  {
    q: { ja: "開場・開演に遅れた場合は入れますか？", ko: "입장·공연 시작 시간에 늦으면 들어갈 수 있나요?", en: "What if I arrive late?" },
    a: {
      ja: "開場・開演時間はチケットと各公演の案内に記載のとおりです。開演後にご到着の場合は、公演の進行に合わせてスタッフがご案内します。",
      ko: "입장·공연 시작 시간은 티켓과 각 공연 안내에 적힌 대로입니다. 공연 시작 후에 도착하신 경우에는 공연 진행에 맞춰 스태프가 안내합니다.",
      en: "Door and start times are printed on your ticket and each show's notice. If you arrive after the start, staff will seat you at a suitable point in the show."
    }
  }
];

let faqOpenAll = false;
const FAQ_PREVIEW = 5;

function faqToggleLabel() {
  const key = faqOpenAll ? "faq.collapse" : "faq.showAll";
  return t(key).replace("{n}", String(FAQ_ITEMS.length));
}

/* keeps the visitor's language when this browser can't store it */
function faqLinkHref(href) {
  if (typeof LANG_STORE_OK !== "undefined" && !LANG_STORE_OK) return href + "?lang=" + lang;
  return href;
}

function renderFaq() {
  const list = document.getElementById("faqList");
  if (!list) return;
  const total = FAQ_ITEMS.length;
  const shown = faqOpenAll ? total : Math.min(FAQ_PREVIEW, total);
  list.innerHTML = FAQ_ITEMS.map((item, i) => `
    <details class="faq-item"${i >= shown ? " hidden" : ""}>
      <summary>
        <span class="faq-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="faq-q">${esc(item.q[lang] || item.q.ja)}</span>
        <i aria-hidden="true"></i>
      </summary>
      <p class="faq-a">${esc(item.a[lang] || item.a.ja)}${item.link ? ` <a class="faq-link" href="${faqLinkHref(item.link.href)}">${esc(item.link[lang] || item.link.ja)} →</a>` : ""}</p>
    </details>`).join("");

  const btn = document.getElementById("faqMore");
  if (btn) {
    btn.hidden = total <= FAQ_PREVIEW;
    btn.setAttribute("aria-expanded", faqOpenAll ? "true" : "false");
    const lab = btn.querySelector("span");
    if (lab) lab.textContent = faqToggleLabel();
    btn.setAttribute("aria-label", faqToggleLabel());
  }
}

function bindFaqMore() {
  const btn = document.getElementById("faqMore");
  if (!btn || btn.dataset.faqReady) return;
  btn.dataset.faqReady = "1";
  btn.addEventListener("click", () => {
    faqOpenAll = !faqOpenAll;
    renderFaq();
    if (typeof localizeLinks === "function") localizeLinks();
    if (!faqOpenAll) {
      const head = document.getElementById("faq");
      if (head) head.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

/* ---------- equipment tabs (sound / lighting / video / backline) ---------- */
function setEqTab(key, focus) {
  const tabs = Array.from(document.querySelectorAll("[data-eq-tab]"));
  if (!tabs.length) return;
  const keys = tabs.map((b) => b.getAttribute("data-eq-tab"));
  if (keys.indexOf(key) === -1) key = keys[0];
  tabs.forEach((btn) => {
    const on = btn.getAttribute("data-eq-tab") === key;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-selected", on ? "true" : "false");
    btn.tabIndex = on ? 0 : -1;
    if (on && focus) btn.focus();
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (panel) panel.hidden = !on;
  });
}

function bindEqTabs() {
  const tabs = Array.from(document.querySelectorAll("[data-eq-tab]"));
  if (!tabs.length || tabs[0].dataset.eqReady) return;
  tabs[0].dataset.eqReady = "1";
  // the count on each tab is read from its own table, so adding a machine
  // to the list keeps the tab honest without a second edit here
  tabs.forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    const n = panel ? panel.querySelectorAll(".eq-list > div").length : 0;
    const out = btn.querySelector("[data-eq-count]");
    if (out && n) out.textContent = String(n);
  });
  setEqTab(tabs[0].getAttribute("data-eq-tab"));
  tabs.forEach((btn, i) => {
    btn.addEventListener("click", () => setEqTab(btn.getAttribute("data-eq-tab")));
    btn.addEventListener("keydown", (ev) => {
      const step = ev.key === "ArrowRight" || ev.key === "ArrowDown" ? 1
        : ev.key === "ArrowLeft" || ev.key === "ArrowUp" ? -1 : 0;
      if (!step) return;
      ev.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      setEqTab(next.getAttribute("data-eq-tab"), true);
    });
  });
}

/* ---------- in-page shortcut bar: mark the group you are reading ---------- */
const HALL_JUMP_GROUPS = [
  ["specs", ["specs", "photos"]],
  ["access", ["access"]],
  ["rates", ["rates"]],
  ["floorplan", ["floorplan", "equipment"]],
  ["faq", ["faq", "rental-form"]]
];

function updateHallJump() {
  const bar = document.getElementById("hallJump");
  if (!bar) return;
  const header = document.getElementById("siteHeader");
  const barH = getComputedStyle(bar).position === "sticky" ? bar.getBoundingClientRect().height : 0;
  const offset = (header ? header.getBoundingClientRect().height : 0) + barH + 24;
  let current = "";
  HALL_JUMP_GROUPS.forEach(([key, ids]) => {
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top - offset <= 0) current = key;
    });
  });
  Array.from(bar.querySelectorAll("a[data-jump]")).forEach((a) => {
    if (a.getAttribute("data-jump") === current) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}

function bindHallJump() {
  const bar = document.getElementById("hallJump");
  if (!bar || bar.dataset.jumpReady) return;
  bar.dataset.jumpReady = "1";
  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; updateHallJump(); });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateHallJump();
}

function bindHallWidgets() {
  bindEqTabs();
  bindFaqMore();
  bindHallJump();
}

/* ---------- availability calendar ---------- */
const AVAIL_WEEK = {
  ja: ["日", "月", "火", "水", "木", "金", "土"],
  ko: ["일", "월", "화", "수", "목", "금", "토"],
  en: ["S", "M", "T", "W", "T", "F", "S"]
};
const AVAIL_MONTH_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

let availMonth = null;
let availPicked = null;

function monthLabel(key) {
  const [y, m] = key.split("-");
  const mi = Number(m) - 1;
  if (lang === "ko") return `${y}년 ${Number(m)}월`;
  if (lang === "en") return `${AVAIL_MONTH_EN[mi]} ${y}`;
  return `${y}年${Number(m)}月`;
}

function availStateFor(key, day) {
  const map = (typeof HALL_AVAILABILITY !== "undefined" && HALL_AVAILABILITY[key]) || {};
  return map[day] || "o";
}

function renderAvail() {
  const grid = document.getElementById("availGrid");
  const tabs = document.getElementById("availTabs");
  if (!grid || !tabs || typeof HALL_AVAILABILITY === "undefined") return;

  const months = Object.keys(HALL_AVAILABILITY).sort();
  if (!months.length) return;
  if (!availMonth || months.indexOf(availMonth) === -1) availMonth = months[0];

  tabs.innerHTML = months.map((m) => `
    <button type="button" role="tab" class="avail-tab${m === availMonth ? " is-active" : ""}"
      aria-selected="${m === availMonth}" data-avail-month="${m}">${monthLabel(m)}</button>`).join("");

  const [y, mo] = availMonth.split("-").map(Number);
  const daysInMonth = new Date(y, mo, 0).getDate();
  const firstDow = new Date(y, mo - 1, 1).getDay();

  let html = AVAIL_WEEK[lang].map((d) => `<span class="avail-wd">${d}</span>`).join("");
  for (let i = 0; i < firstDow; i += 1) html += `<span class="avail-cell is-empty" aria-hidden="true"></span>`;

  for (let d = 1; d <= daysInMonth; d += 1) {
    const st = availStateFor(availMonth, d);
    const iso = `${availMonth}-${String(d).padStart(2, "0")}`;
    const picked = availPicked === iso ? " is-picked" : "";
    if (st === "x") {
      html += `<span class="avail-cell is-busy${picked}" aria-label="${d} ${t("avail.busy")}"><b>${d}</b><i>×</i></span>`;
    } else {
      const sym = st === "d" ? "△" : "○";
      const cls = st === "d" ? "is-part" : "is-open";
      html += `<button type="button" class="avail-cell ${cls}${picked}" data-avail-day="${iso}"
        aria-label="${iso} ${st === "d" ? t("avail.part") : t("avail.open")}"><b>${d}</b><i>${sym}</i></button>`;
    }
  }
  grid.innerHTML = html;

  const pickedBox = document.getElementById("availPicked");
  if (pickedBox) {
    pickedBox.innerHTML = availPicked
      ? `<b>${availPicked.replace(/-/g, ".")}</b> <span>${t("avail.picked")}</span>
         <a href="#rental-form" class="avail-cta">${t("avail.ask")}</a>`
      : "";
    pickedBox.classList.toggle("is-on", !!availPicked);
  }
}

function pickAvailDate(iso) {
  availPicked = iso;
  const field = document.getElementById("f-date");
  if (field) {
    field.value = iso;
    /* the form's date field draws its own label in the page language; tell it
       the value changed (a bare .value = … would leave the label behind) */
    try { field.dispatchEvent(new Event("change", { bubbles: true })); } catch (e) { /* ignore */ }
  }
  renderAvail();
  const form = document.getElementById("rental-form");
  if (form) form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function bindAvail() {
  const tabs = document.getElementById("availTabs");
  const grid = document.getElementById("availGrid");
  if (tabs) {
    tabs.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-avail-month]");
      if (!btn) return;
      availMonth = btn.getAttribute("data-avail-month");
      renderAvail();
    });
  }
  if (grid) {
    grid.addEventListener("click", (ev) => {
      const cell = ev.target.closest("[data-avail-day]");
      if (!cell) return;
      pickAvailDate(cell.getAttribute("data-avail-day"));
    });
  }
}

function renderHallExtras() {
  const _l = typeof lang === "string" ? lang : "ja";
  document.querySelectorAll("[data-inc]").forEach((el) => {
    const amt = el.getAttribute("data-inc");
    if (!amt) return;
    el.textContent = _l === "ko" ? `(세금 포함 ¥${amt})` : _l === "en" ? `(¥${amt} incl. tax)` : `（税込 ¥${amt}）`;
  });
  renderFaq();
  renderAvail();
}

/* fonts of the calendar/FAQ are rebuilt after content changes; nothing to preload here */
