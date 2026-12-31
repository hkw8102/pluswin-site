/* ============================================================
   PLUSWIN — i18n data, page content and rendering helpers
   ============================================================ */

const LANGS = ["ja", "ko", "en"];
const LANG_KEY = "pluswin.lang";
const MAIL_RENTAL = "hallrental@pluswin.jp";
const MAIL_CONTACT = "contact@pluswin.jp";

/* ---------- UI dictionary ---------- */
const T = {
  ja: {
    metaTitle: "PLUSWIN | プラスウイン株式会社 — ライブホール PLUSWIN HALL OSAKA・イベント制作",
    metaDesc: "プラスウイン株式会社（PLUSWIN Co., Ltd.）は大阪・心斎橋のライブホール PLUSWIN HALL OSAKA を拠点に、ホールの運営・レンタルとイベントの企画・制作・運営を行うライブエンターテインメントカンパニーです。",
    "brand.sub": "プラスウイン株式会社",
    "nav.events": "公演情報",
    "nav.business": "事業内容",
    "nav.venues": "ホール",
    "nav.rental": "レンタル",
        "nav.about": "会社概要",
    "nav.contactCta": "お問い合わせ",
    "hero.eyebrow": "LIVE ENTERTAINMENT COMPANY · OSAKA",
    "hero.title": "舞台から、<br>エンターテインメントを<br class=\"only-m\"><span class=\"hl\">動かす</span>。",
    "hero.sub": "大阪・心斎橋のライブホール PLUSWIN HALL OSAKA を拠点に、ホールの運営・レンタルと、イベントの企画・制作・運営を一社で手がけています。",
    "hero.cta1": "公演情報を見る",
    "hero.cta2": "ホール利用の相談",
    "hero.next": "NEXT",
    "hero.stat1": "着席収容",
    "hero.stat2": "スタンディング",
    "hero.stat3": "設立",
    "events.eyebrow": "UPCOMING",
    "events.title": "公演情報",
    "events.desc": "PLUSWIN HALL OSAKA をはじめ、大阪・東京で開催する公演。各公演の詳細・チケット・会場アクセスはカードから。",
    "events.filterAll": "すべて",
    "events.filterOsaka": "大阪",
    "events.filterTokyo": "東京",
    "events.pastHead": "PAST 2026",
    "events.pastEyebrow": "TRACK RECORD",
"events.guideHint": "各公演の注意事項・特典会ルールは、カードの「詳細」からご確認ください。",
    "events.pastTitle": "過去公演アーカイブ",
    "events.pastDesc": "2018年以降、プラスウインが企画・制作・運営してきた公演の一部です。公演日と会場を一覧でご覧いただけます。",
    "meta.kloversTitle": "K-LOVERS FES アーカイブ | PLUSWIN — プラスウイン株式会社",
    "meta.kloversDesc": "2018年から続く、プラスウイン主催のK-POPライブフェス「K-LOVERS FES」の歴代開催アーカイブ。",
    "klovers.eyebrow": "K-POP LIVE FES",
    "klovers.title": "K-LOVERS FES",
    "klovers.lead": "2018年のなんばHatchから始まった、プラスウイン主催の<span class=\"nw\">K-POP</span>ライブフェス。人気アーティストから未来のスターまでが出演してきた歴代の開催記録です。",
    "klovers.count": "回の開催",
    "nav.klovers": "K-LOVERS FES",
    "archive.kloversCta": "K-LOVERS FES の歴代開催はこちら",
    "events.pastAll": "すべて",
    "events.pastMore": "もっと見る",
    "events.pastLess": "閉じる",
    "events.pastShows": "公演",
    "archive.totalNote": "全公演 {total}（K-LOVERS FES {kl}回・定期公演を含む）",
    "archpress.eyebrow": "MEDIA / PRESS",
    "archpress.title": "過去公演のメディア掲載",
    "archpress.desc": "プラスウインが企画・制作・運営してきた過去の公演を取り上げた、プレスリリース配信サイト・メディアの記事をまとめています。",
    "archpress.aria": "過去公演のメディア掲載一覧",
    "archpress.navLabel": "YEAR",
    "archpress.navAria": "掲載年で絞り込み",
    "archpress.tabAll": "すべて",
    "guide.title": "注意事項・ガイドライン",
    "guide.lead": "以下はプラスウイン主催公演に共通するルールです。公演ごとに内容が異なる場合がありますので、各公演の案内もあわせてご確認ください。",
    "events.ticket": "チケット",
    "events.access": "アクセス",
    "events.detail": "詳細",
    "events.onsale": "販売中",
    "events.soon": "まもなく発売",
    "events.ended": "終了",
    "stand.eyebrow": "FLOWERS & GIFTS",
    "stand.title": "祝花・差し入れのご案内",
    "stand.lead": "プラスウイン主催公演への祝花（スタンド花・バルーンスタンド）と差し入れ・プレゼントは事前申請制です。下記の注意事項をご確認のうえ、開催1か月前から申請フォームよりお申し込みください。",
    "stand.cta": "申請フォームを開く",
    "stand.ctaShort": "案内・申請",
    "stand.note": "事前申請制・開催1か月前より受付",
    "stand.hintTitle": "祝花・差し入れのご案内",
    "stand.hintText": "スタンド花・バルーンスタンド、差し入れ・プレゼントは事前申請制です。",
    "stand.rulesHead": "祝花の設置について",
    "stand.rulesLead": "スタンド花・バルーンスタンドは、プラスウインが主催するアーティスト公演のみ事前申請制で受け付けます。他会場のレンタルイベントは主催者様へ直接お問い合わせください。",
    "stand.formTitle": "祝花・差し入れ 申請",
    "stand.formSub": "注意事項をご確認のうえ、必要事項をご記入ください。",
    "stand.formHead": "申請内容",
    "stand.fPerf": "公演名・出演者名",
    "stand.fPerfPh": "2026 ○○ FANMEETING IN OSAKA",
    "stand.fDate": "開催日",
    "stand.fTime": "開催時間",
    "stand.fVenue": "会場",
    "stand.fVenueHall": "PLUSWIN HALL OSAKA",
    "stand.fVenueOther": "その他会場",
    "stand.fVenueName": "会場名（PLUSWIN HALL OSAKA 以外の場合）",
    "stand.fVenueNamePh": "例）○○ホール（東京）",
    "stand.fType": "お申し込みの種別",
    "stand.fTypeFlower": "スタンド花",
    "stand.fTypeBalloon": "バルーンスタンド",
    "stand.fTypeFood": "差し入れ・お弁当・ケータリング",
    "stand.fTypeGift": "一般の贈り物",
    "stand.fItems": "品目・数量",
    "stand.fItemsPh": "スタンド花 2基／お弁当 30個／ぬいぐるみ 1点 など",
    "stand.fVendor": "業者名（お花屋・ケータリングなど）",
    "stand.fVendorPh": "○○フラワー／○○ケータリング",
    "stand.fName": "申請者名",
    "stand.fNamePh": "山田 花子",
    "stand.fEmail": "メールアドレス",
    "stand.fEmailPh": "you@example.com",
    "stand.fTel": "電話番号",
    "stand.fTelPh": "090-0000-0000",
    "stand.fNotes": "備考",
    "stand.fNotesPh": "ご希望の到着時間、アレルギーの有無、保温・冷蔵の要否など",
    "stand.formNote": "送信後、担当者が内容を確認のうえご連絡します。",
    "stand.submit": "申請内容を送信する",
    "stand.status": "送信しました。内容を確認のうえ、担当者よりご連絡します。",
    "stand.mailSubject": "祝花・差し入れ申請",
    "stand.contactLabel": "お問い合わせ",
    "gift.eyebrow": "FOOD & GIFTS",
    "gift.title": "差し入れ・プレゼントのご案内",
    "gift.lead": "市販の個包装の常温品と一般的な贈り物は搬入できます。お弁当・ケータリングなどのフードサポートは事前申請で承ります。いずれも下のフォームからお申し込みください。",
    "gift.note": "内容や主催者・アーティストのご意向により、お受けできない場合があります。",
    "sns.label": "OFFICIAL SNS",
    "sns.xLink": "X（旧Twitter）",
    "sns.igLink": "Instagram",
    "sns.lineLink": "LINE公式アカウント",
    "business.eyebrow": "WHAT WE DO",
    "business.title": "事業内容",
    "artists.eyebrow": "ARTIST",
    "artists.title": "所属アーティスト",
    "artists.more": "プロフィールを見る",
    "artists.contact": "出演のご依頼・お問い合わせ",
    "business.desc": "ホールを貸すだけでは終わらない。企画・制作・運営まで、ライブに必要な機能を自社で持っています。",
    "venues.eyebrow": "VENUE",
    "venues.title": "ホール",
    "venues.desc": "平面図・設備・料金表、レンタルのご相談はホールページへ。",
    "venues.tagOsaka": "OSAKA / SHINSAIBASHI",
    "venues.osakaLead": "心斎橋の中心に生まれた多目的ライブスペース。最新の音響・照明設備と高精細LEDパネルを常設しています。",
    "venues.specAddress": "所在地",
    "venues.specCapacity": "収容",
    "venues.specStage": "ステージ",
    "venues.specLed": "LED",
    "venues.specEquip": "設備",
    "venues.osakaAddress": "〒542-0084 大阪市中央区宗右衛門町2-3 美松ビル B1",
    "venues.osakaCapacity": "着席 220名 / スタンディング 350名",
    "venues.osakaLed": "W600 × H250 cm 高精細ピッチパネル",
    "venues.osakaEquip": "音響・照明・映像・LED",
    "venues.specFacility": "付帯施設",
    "venues.osakaFacility": "楽屋2室・物販所・受付・エントランスホール",
    "venues.rateCta": "レンタル料金表",
    "venues.floorKicker": "FLOOR MAP",
    "venues.floorTitle": "座席平面図",
    "venues.floorLead": "客席は可動式で、自由にレイアウトを組めます。",
    "venues.fpDimNote": "図の下段の数字は、客席ブロックの幅（mm）です。",
    "venues.fpSeats": "着席（A〜W列）",
    "venues.fpRooms": "楽屋",
    "venues.fpStage": "ステージ幅 cm",
    "venues.accessEyebrow": "ACCESS",
    "venues.accessTitle": "アクセス",
    "venues.access1t": "地下鉄 日本橋駅",
    "venues.access1": "2番出口より徒歩4分（堺筋近く）",
    "venues.access2t": "なんば駅",
    "venues.access2": "南海線・近鉄線・御堂筋線より徒歩8分",
    "venues.access3t": "心斎橋駅・長堀橋駅",
    "venues.access3": "地下鉄御堂筋線・堺筋線・長堀鶴見緑地線も利用可",
    "venues.rentalCta": "レンタルの相談",
    "venues.singleNote": "レンタル（貸出）は PLUSWIN HALL OSAKA で承ります。",
    "rental.eyebrow": "VENUE RENTAL",
    "rental.title": "ホールレンタル",
    "rental.lead": "心斎橋・宗右衛門町。ライブ、ファンミーティング、ショーケース、撮影、リハーサルまで。常設の音響・照明・高精細LEDを備えたホールを、1日単位でご利用いただけます。見学も随時受け付けています。",
    "rental.point1": "音響・照明・高精細LED（W600 × H250cm）を常設",
    "rental.point2": "着席220名／スタンディング350名、ステージ W762.5 × D500 × H50cm",
    "rental.point4": "レンタルは PLUSWIN HALL OSAKA のみ（他会場の貸出は行っていません）",
    "rental.contactLabel": "レンタル窓口",
    "rental.priceNote": "ご希望の日程は下のフォームからお知らせください。見学のご希望もこちらから承ります。レンタルは PLUSWIN HALL OSAKA のみです<span class=\"nw\">（他会場の貸出は行っていません）</span>。",
    "rental.rateEyebrow": "RATE CARD",
    "rental.rateTitle": "レンタル料金表",
    "rental.rateBadge": "PLUSWIN HALL OSAKA・税別（税込併記）",
    "rental.thDay": "区分",
    "rental.thTime": "時間",
    "rental.thPrice": "料金",
    "rental.dayWeekday": "平日",
    "rental.dayWeekend": "土日祝",
    "rental.dayCommon": "共通",
    "rental.timeWk6": "10:00 – 16:00 または<br><span class=\"nw\">16:00 – 22:00 <span class=\"rate-note\">6時間</span></span>",
    "rental.timeWk12": "<span class=\"nw\">10:00 – 22:00 <span class=\"rate-note\">12時間</span></span>",
    "rental.timeExt": "延長 <span class=\"rate-note\">1時間</span>",
    "rental.timeOp": "音響・照明オペレーター<br>技術費 <span class=\"rate-note\">1公演</span>",
    "rental.timeOpSingle": "音響のみ / 照明のみ<br>オペレーター技術費 <span class=\"rate-note\">1公演・各</span>",
    "rental.optTitle": "オプション",
    "rental.optLed": "舞台背面LED",
    "rental.optDrum": "ドラムセット",
    "rental.optPiano": "ステージピアノ <span class=\"rate-note\">YAMAHA CP4 STAGE</span>",
    "rental.optMic": "ワイヤレスマイク <span class=\"rate-note\">1本</span>",
    "rental.optMgmt": "持込みオペレーター管理費 <span class=\"rate-note\">音響・照明 各</span>",
    "rental.optTrash": "ごみ処理費 <span class=\"rate-note\">ホール処理時</span>",
    "quote.title": "見積書・利用申込書をその場で作成",
    "quote.lead": "日程区分・時間・オプションを選ぶだけで、税別の見積りと「ご利用申込書」（A4）をPDFで保存したり、メールで送ったりできます。金額は目安で、最終金額は日程・内容を確認のうえご案内します。",
    "quote.cta": "見積書をつくる",
    "rental.rateTax": "表示金額はすべて税別です。オペレーター技術費は、1日2公演または1公演が3時間を超える場合 1.5倍になります。",
    "rental.term1": "使用時間には設営・リハーサル・本番・撤収の時間まで含みます。楽屋の使用可能時間もこれに準じます。",
    "rental.term2": "客席の椅子は設置済みの状態です。椅子の数を変更・撤去する場合は、退館時に原状復帰をお願いします。",
    "rental.term3": "ご入場時にはドリンク代が別途必要です（2026年12月31日までの公演は ¥600、2027年1月1日以降の公演は ¥700・いずれも税込・現金のみ）。",
    "rental.term4": "受付・設営などの人員は主催者様でご手配ください。ドリンクスタッフは弊社で担当します。",
    "rental.term5": "舞台背面LEDを演出に使う場合は、映像オペレーターを主催者様でご手配ください。",
    "rental.term6": "オペレーターはお任せの場合のみ承ります。稽古への参加や凝った演出への対応はできかねます。",
    "rental.formTitle": "レンタル・見学のお問い合わせ",
    "rental.formSub": "必要事項をご記入のうえ送信してください。担当者より<span class=\"nw\">2〜3営業日</span>以内にご連絡します。",
    "form.name": "お名前",
    "form.company": "会社・団体名",
    "form.email": "メールアドレス",
    "form.tel": "電話番号",
    "form.date": "ご希望の日程",
    "form.purpose": "利用目的",
    "form.people": "予定人数",
    "form.message": "ご相談内容",
    "form.namePh": "山田 太郎",
    "form.companyPh": "株式会社〇〇",
    "form.emailPh": "you@example.com",
    "form.telPh": "090-0000-0000",
    "form.messagePh": "公演内容、ご希望の時間帯、機材の有無など",
    "form.purpose1": "ライブ・コンサート",
    "form.purpose2": "ファンミーティング・イベント",
    "form.purpose3": "撮影・収録",
    "form.purpose4": "リハーサル・稽古",
    "form.purpose5": "その他",
    "form.submit": "入力内容を送信する",
    "form.note": "送信後、担当者より2〜3営業日以内にご連絡します。",
    "form.status": "送信しました。担当者より2〜3営業日以内にご連絡します。",
    "form.required": "必須",
    "about.eyebrow": "COMPANY",
    "about.title": "会社概要",
    "about.lead": "2005年の設立以来、大阪・心斎橋を拠点に、ライブホールという「場」と、イベントの企画・制作・運営という「中身」の両方を持ち続けてきました。韓国アーティストの来日公演も数多く手がけています。",
    "about.hqLabel": "本社・ホール",
    "about.hqAddress": "〒542-0084 大阪市中央区宗右衛門町2-3 美松ビル B1",
    "about.mapLink": "Google マップで見る",
    "about.rowNameK": "社名",
    "about.rowNameV": "プラスウイン株式会社（PLUSWIN Co., Ltd.）",
    "about.rowFoundedK": "設立",
    "about.rowFoundedV": "2005年3月31日",
    "about.rowCapitalK": "資本金",
    "about.rowCapitalV": "4,000万円",
    "about.rowRepK": "代表者",
    "about.rowRepV": "代表取締役 松下 宜敬",
    "about.rowTelK": "TEL",
    "about.rowFaxK": "FAX",
    "about.rowMailK": "MAIL",
    "about.rowHoursK": "受付時間",
    "about.rowHoursV": "平日 10:00 – 18:00",
    "about.rowTicketK": "チケット窓口",
    "about.rowBizK": "事業内容",
    "about.rowBizV": "ライブホール運営・レンタル（PLUSWIN HALL OSAKA）／イベント企画・制作・運営",
    "contact.eyebrow": "CONTACT",
    "contact.title": "お問い合わせ",
    "contact.desc": "公演・チケット、ホールの利用・レンタル、イベント制作のご相談まで。内容に合わせた窓口へご連絡ください。",
    "contact.card1k": "TICKETS / SHOWS",
    "contact.card1t": "公演・チケットについて",
    "contact.card1h": "平日 10:00 – 18:00",
    "contact.card2k": "HALL & RENTAL",
    "contact.card2t": "ホールの利用・レンタルについて",
    "contact.card2h": "平日 10:00 – 18:00",
    "contact.rentalHours": "受付 平日 10:00 – 18:00",
    "contact.card3k": "PRODUCTION / OTHER",
    "contact.card3t": "イベント制作・その他のご相談",
    "contact.card3h": "平日 10:00 – 18:00",
    "contact.addrLabel": "本社",
    "contact.addr": "〒542-0084 大阪市中央区宗右衛門町2-3 美松ビル B1",
    "contact.hallLabel": "PLUSWIN HALL OSAKA",
    "contact.hallAddr": "〒542-0084 大阪市中央区宗右衛門町2-3 美松ビル B1",
    "press.eyebrow": "MEDIA / PRESS",
    "press.title": "アーティスト別リリース",
    "press.desc": "プラスウインのアーティストごとに、プレスリリース配信サイト・メディア・公演情報サイトで紹介された記事をまとめています。",
    "press.read": "記事を読む",
    "press.navLabel": "ARTISTS",
    "press.tabAll": "すべて（最新6件）",
    "press.newTab": "新しいタブで開く",
    "press.count": "{n} 件のリリース",
    "press.countOne": "{n} 件のリリース",
    "footer.tagline": "舞台から、エンターテインメントを動かす。",
    "footer.menuHead": "MENU",
    "footer.contactHead": "CONTACT",
    "footer.infoHead": "INFORMATION",
    "footer.telEvent": "公演・チケット 06-6539-9770",
    "footer.telMain": "代表 06-6536-2002",
    "footer.addr": "〒542-0084 大阪市中央区宗右衛門町<span class=\"nw\">2-3</span> 美松ビル B1",
    "footer.hours": "受付時間 平日 10:00 – 18:00",
    "footer.copyright": "© 2026 PLUSWIN Co., Ltd. プラスウイン株式会社",
    "footer.notice": "掲載している写真・ポスター・文章の無断転載・二次利用を禁じます。公演情報は変更になる場合があります。最新の情報は各チケット販売サイトでご確認ください。",
    "footer.toTop": "ページ上部へ",
    labels: { open: "開場", start: "開演", venue: "会場", sessions: "公演スケジュール", notes: "ご案内", tickets: "チケット", access: "アクセス" },
    dateFmt: (y, m, d, w) => `${y}.${String(m).padStart(2, "0")}.${String(d).padStart(2, "0")} (${w})`
  },

  ko: {
    metaTitle: "PLUSWIN | 플러스윈 주식회사 — 라이브홀 PLUSWIN HALL OSAKA·이벤트 제작",
    metaDesc: "플러스윈(PLUSWIN Co., Ltd.)은 오사카 신사이바시의 라이브홀 PLUSWIN HALL OSAKA를 거점으로 홀 운영·대관과 이벤트 기획·제작·운영을 하는 라이브 엔터테인먼트 기업입니다.",
    "brand.sub": "플러스윈 주식회사",
    "nav.events": "공연 정보",
    "nav.business": "사업 내용",
    "nav.venues": "홀",
    "nav.rental": "대관",
        "nav.about": "회사 개요",
    "nav.contactCta": "문의하기",
    "hero.eyebrow": "LIVE ENTERTAINMENT COMPANY · OSAKA",
    "hero.title": "무대에서,<br>엔터테인먼트를<br class=\"only-m\"> <span class=\"hl\">움직입니다</span>.",
    "hero.sub": "오사카 신사이바시의 라이브홀 PLUSWIN HALL OSAKA를 거점으로, 홀 운영·대관과 이벤트 <span class=\"nw\">기획·제작·운영을</span> 한 회사가 맡습니다.",
    "hero.cta1": "공연 정보 보기",
    "hero.cta2": "홀 대관 상담",
    "hero.next": "NEXT",
    "hero.stat1": "지정석 수용",
    "hero.stat2": "스탠딩",
    "hero.stat3": "설립",
    "events.eyebrow": "UPCOMING",
    "events.title": "공연 정보",
    "events.desc": "PLUSWIN HALL OSAKA를 비롯해 오사카·도쿄에서 열리는 공연. 상세 정보와 예매, 오시는 길은 카드에서 확인하세요.",
    "events.filterAll": "전체",
    "events.filterOsaka": "오사카",
    "events.filterTokyo": "도쿄",
    "events.pastHead": "PAST 2026",
    "events.pastEyebrow": "TRACK RECORD",
"events.guideHint": "각 공연의 주의사항·특전회 규칙은 카드의 '상세'에서 확인할 수 있습니다.",
    "events.pastTitle": "지난 공연 아카이브",
    "events.pastDesc": "2018년 이후 플러스윈이 기획·제작·운영한 공연들입니다. 공연 날짜와 공연장을 한눈에 볼 수 있습니다.",
    "meta.kloversTitle": "K-LOVERS FES 아카이브 | PLUSWIN — 플러스윈 주식회사",
    "meta.kloversDesc": "2018년부터 이어진 플러스윈 주최 K-POP 라이브 페스티벌 「K-LOVERS FES」의 역대 개최 기록.",
    "klovers.eyebrow": "K-POP LIVE FES",
    "klovers.title": "K-LOVERS FES",
    "klovers.lead": "2018년 난바 Hatch에서 시작한 플러스윈 주최 <span class=\"nw\">K-POP</span> 라이브 페스티벌. 인기 아티스트부터 미래의 스타까지 함께한 역대 개최 기록입니다.",
    "klovers.count": "회 개최",
    "nav.klovers": "K-LOVERS FES",
    "archive.kloversCta": "K-LOVERS FES 역대 개최 보기",
    "events.pastAll": "전체",
    "events.pastMore": "더 보기",
    "events.pastLess": "접기",
    "events.pastShows": "공연",
    "archive.totalNote": "전체 공연 {total} (K-LOVERS FES {kl}회·정기 공연 포함)",
    "archpress.eyebrow": "MEDIA / PRESS",
    "archpress.title": "지난 공연 언론 보도",
    "archpress.desc": "플러스윈이 기획·제작·운영한 지난 공연을 소개한 보도자료 배포 사이트·미디어 기사를 모았습니다.",
    "archpress.aria": "지난 공연 언론 보도 목록",
    "archpress.navLabel": "연도",
    "archpress.navAria": "게재 연도로 거르기",
    "archpress.tabAll": "전체",
    "guide.title": "공연·특전회 주의사항",
    "guide.lead": "아래는 플러스윈 주최 공연의 공통 규칙입니다. 공연마다 내용이 다를 수 있으니 각 공연 안내도 함께 확인해 주세요.",
    "events.ticket": "예매하기",
    "events.access": "오시는 길",
    "events.detail": "상세",
    "events.onsale": "판매 중",
    "events.soon": "곧 발매",
    "events.ended": "종료",
    "stand.eyebrow": "FLOWERS & GIFTS",
    "stand.title": "축하 화환 · 음식·선물 서포트 안내",
    "stand.lead": "플러스윈 주최 공연에 보내는 축하 화환(스탠드 화환·벌룬 스탠드)과 음식·선물은 사전 신청제입니다. 아래 안내를 확인하신 뒤 공연 1개월 전부터 신청 폼으로 신청해 주세요.",
    "stand.cta": "신청 폼 열기",
    "stand.ctaShort": "안내·신청",
    "stand.note": "사전 신청제·공연 1개월 전부터 접수",
    "stand.hintTitle": "축하 화환·음식·선물",
    "stand.hintText": "스탠드 화환·벌룬 스탠드, 음식·선물은 사전 신청제입니다.",
    "stand.rulesHead": "축하 화환 설치 안내",
    "stand.rulesLead": "스탠드 화환·벌룬 스탠드는 플러스윈이 주최하는 아티스트 공연만 사전 신청제로 접수합니다. 다른 공연장의 대관 이벤트는 주최자에게 직접 문의해 주세요.",
    "stand.formTitle": "축하 화환·음식·선물 신청",
    "stand.formSub": "안내를 확인하신 뒤 필요한 내용을 적어 주세요.",
    "stand.formHead": "신청 내용",
    "stand.fPerf": "공연명·출연자명",
    "stand.fPerfPh": "2026 ○○ FANMEETING IN OSAKA",
    "stand.fDate": "공연일",
    "stand.fTime": "공연 시간",
    "stand.fVenue": "공연장",
    "stand.fVenueHall": "PLUSWIN HALL OSAKA",
    "stand.fVenueOther": "다른 공연장",
    "stand.fVenueName": "공연장 이름(PLUSWIN HALL OSAKA 가 아닌 경우)",
    "stand.fVenueNamePh": "예) ○○홀 (도쿄)",
    "stand.fType": "신청 구분",
    "stand.fTypeFlower": "스탠드 화환",
    "stand.fTypeBalloon": "벌룬 스탠드",
    "stand.fTypeFood": "음식·도시락·케이터링",
    "stand.fTypeGift": "일반 선물",
    "stand.fItems": "품목·수량",
    "stand.fItemsPh": "스탠드 화환 2기／도시락 30개／인형 1점 등",
    "stand.fVendor": "업체명(꽃집·케이터링 등)",
    "stand.fVendorPh": "○○플라워／○○케이터링",
    "stand.fName": "신청자 이름",
    "stand.fNamePh": "홍길동",
    "stand.fEmail": "이메일",
    "stand.fEmailPh": "you@example.com",
    "stand.fTel": "전화번호",
    "stand.fTelPh": "010-0000-0000",
    "stand.fNotes": "비고",
    "stand.fNotesPh": "도착 희망 시간, 알레르기 여부, 보온·냉장 필요 여부 등",
    "stand.formNote": "보내신 뒤 담당자가 내용을 확인하고 연락드립니다.",
    "stand.submit": "신청 내용 보내기",
    "stand.status": "보냈습니다. 내용을 확인한 뒤 담당자가 연락드립니다.",
    "stand.mailSubject": "축하 화환·음식·선물 신청",
    "stand.contactLabel": "문의",
    "gift.eyebrow": "FOOD & GIFTS",
    "gift.title": "음식·선물 반입 안내",
    "gift.lead": "시판 개별 포장 상온 식품과 일반 선물은 반입할 수 있습니다. 도시락·케이터링 등 음식 서포트는 사전 신청으로 가능합니다. 모두 아래 폼으로 신청해 주세요.",
    "gift.note": "내용과 주최자·아티스트의 의향에 따라 받지 못할 수 있습니다.",
    "sns.label": "OFFICIAL SNS",
    "sns.xLink": "X(구 트위터)",
    "sns.igLink": "인스타그램",
    "sns.lineLink": "LINE 공식 계정",
    "business.eyebrow": "WHAT WE DO",
    "business.title": "사업 내용",
    "artists.eyebrow": "ARTIST",
    "artists.title": "소속 아티스트",
    "artists.more": "프로필 자세히 보기",
    "artists.contact": "출연 의뢰·문의",
    "business.desc": "홀을 빌려주는 데서 끝나지 않습니다. 기획·제작·운영까지, 공연에 필요한 기능을 자사가 갖추고 있습니다.",
    "venues.eyebrow": "VENUE",
    "venues.title": "홀",
    "venues.desc": "평면도·설비·요금표와 대관 상담은 홀 페이지에서 확인하세요.",
    "venues.tagOsaka": "OSAKA / SHINSAIBASHI",
    "venues.osakaLead": "신사이바시 중심에 자리한 다목적 라이브 공간. 최신 음향·조명 설비와 고정밀 LED 패널을 상설로 갖추고 있습니다.",
    "venues.specAddress": "주소",
    "venues.specCapacity": "수용 인원",
    "venues.specStage": "무대",
    "venues.specLed": "LED",
    "venues.specEquip": "설비",
    "venues.osakaAddress": "〒542-0084 오사카시 주오구 소에몬초 2-3 미마츠빌딩 B1",
    "venues.osakaCapacity": "지정석 220석 / 스탠딩 350명",
    "venues.osakaLed": "W600 × H250 cm 고정밀 피치 패널",
    "venues.osakaEquip": "음향·조명·영상·LED",
    "venues.specFacility": "부대 시설",
    "venues.osakaFacility": "대기실 2실·굿즈 판매 공간·접수·입구 홀",
    "venues.rateCta": "대관 요금표",
    "venues.floorKicker": "FLOOR MAP",
    "venues.floorTitle": "좌석 평면도",
    "venues.floorLead": "좌석은 가동식이라 자유롭게 배치할 수 있습니다.",
    "venues.fpDimNote": "도면 아래 숫자는 좌석 블록의 폭(mm)입니다.",
    "venues.fpSeats": "지정석(A~W열)",
    "venues.fpRooms": "대기실",
    "venues.fpStage": "무대 폭 cm",
    "venues.accessEyebrow": "ACCESS",
    "venues.accessTitle": "오시는 길",
    "venues.access1t": "지하철 니혼바시역",
    "venues.access1": "2번 출구에서 도보 4분(사카이스지 근처)",
    "venues.access2t": "난바역",
    "venues.access2": "난카이선·긴테쓰선·미도스지선에서 도보 8분",
    "venues.access3t": "신사이바시역·나가호리바시역",
    "venues.access3": "지하철 미도스지선·사카이스지선·나가호리쓰루미료쿠치선도 이용 가능",
    "venues.rentalCta": "대관 상담",
    "venues.singleNote": "대관(임대)은 PLUSWIN HALL OSAKA에서 진행합니다.",
    "rental.eyebrow": "VENUE RENTAL",
    "rental.title": "홀 대관",
    "rental.lead": "신사이바시 소에몬초. 라이브, 팬미팅, 쇼케이스, 촬영, 리허설까지. 상설 음향·조명·고정밀 LED를 갖춘 홀을 일 단위로 이용하실 수 있습니다. 사전 답사도 언제든 환영합니다.",
    "rental.point1": "음향·조명·고정밀 LED(W600 × H250cm) 상설",
    "rental.point2": "지정석 220석 / 스탠딩 350명, 무대 W762.5 × D500 × H50cm",
    "rental.point4": "대관은 PLUSWIN HALL OSAKA만 진행합니다(타 공연장 임대는 하지 않습니다)",
    "rental.contactLabel": "대관 문의",
    "rental.priceNote": "희망 일시는 아래 폼으로 보내 주세요. 답사 희망도 여기서 받습니다. 대관은 PLUSWIN HALL OSAKA만 진행합니다<span class=\"nw\">(타 공연장 임대 없음)</span>.",
    "rental.rateEyebrow": "RATE CARD",
    "rental.rateTitle": "대관 요금표",
    "rental.rateBadge": "PLUSWIN HALL OSAKA·세금 별도(세금 포함 병기)",
    "rental.thDay": "구분",
    "rental.thTime": "시간",
    "rental.thPrice": "요금",
    "rental.dayWeekday": "평일",
    "rental.dayWeekend": "주말·공휴일",
    "rental.dayCommon": "공통",
    "rental.timeWk6": "10:00 – 16:00 또는<br><span class=\"nw\">16:00 – 22:00 <span class=\"rate-note\">6시간</span></span>",
    "rental.timeWk12": "<span class=\"nw\">10:00 – 22:00 <span class=\"rate-note\">12시간</span></span>",
    "rental.timeExt": "연장 <span class=\"rate-note\">1시간</span>",
    "rental.timeOp": "음향·조명 오퍼레이터<br>기술료 <span class=\"rate-note\">공연 1회</span>",
    "rental.timeOpSingle": "음향만 / 조명만<br>오퍼레이터 기술료 <span class=\"rate-note\">공연 1회·각</span>",
    "rental.optTitle": "옵션",
    "rental.optLed": "무대 뒤 LED",
    "rental.optDrum": "드럼 세트",
    "rental.optPiano": "스테이지 피아노 <span class=\"rate-note\">YAMAHA CP4 STAGE</span>",
    "rental.optMic": "무선 마이크 <span class=\"rate-note\">1개</span>",
    "rental.optMgmt": "외부 오퍼레이터 관리비 <span class=\"rate-note\">음향·조명 각각</span>",
    "rental.optTrash": "쓰레기 처리비 <span class=\"rate-note\">홀에서 처리 시</span>",
    "quote.title": "견적서·이용신청서를 바로 작성",
    "quote.lead": "요일 구분·시간·옵션을 고르기만 하면 세금 별도 견적과 「이용신청서」(A4)를 PDF로 저장하거나 메일로 보낼 수 있습니다. 금액은 참고용이며, 최종 금액은 일정과 내용을 확인한 뒤 안내해 드립니다.",
    "quote.cta": "견적서 만들기",
    "rental.rateTax": "표시 금액은 모두 세금 별도입니다. 오퍼레이터 기술료는 하루 2회 공연 또는 1회 공연이 3시간을 넘을 때 1.5배가 됩니다.",
    "rental.term1": "사용 시간에는 설치·리허설·본 공연·철수 시간이 모두 포함됩니다. 대기실 사용 가능 시간도 이에 준합니다.",
    "rental.term2": "객석 의자는 설치된 상태로 제공됩니다. 의자 수를 바꾸거나 철거할 때는 퇴실 시 원상 복구해 주세요.",
    "rental.term3": "입장 시 드링크비가 별도로 필요합니다(2026년 12월 31일까지의 공연은 ¥600, 2027년 1월 1일 이후 공연은 ¥700·모두 세금 포함·현금만 가능).",
    "rental.term4": "접수·설치 등 인력은 주최자 측에서 준비해 주세요. 음료 스태프는 당사가 담당합니다.",
    "rental.term5": "무대 뒤 LED를 연출에 사용할 때는 영상 오퍼레이터를 주최자 측에서 준비해 주세요.",
    "rental.term6": "오퍼레이터는 맡겨 주시는 경우에만 진행합니다. 연습 참여나 복잡한 연출 대응은 어렵습니다.",
    "rental.formTitle": "대관·답사 문의",
    "rental.formSub": "필요한 내용을 적어 보내 주세요. 담당자가 <span class=\"nw\">2~3영업일</span> 안에 연락드립니다.",
    "form.name": "이름",
    "form.company": "회사·단체명",
    "form.email": "이메일",
    "form.tel": "전화번호",
    "form.date": "희망 일자",
    "form.purpose": "이용 목적",
    "form.people": "예상 인원",
    "form.message": "문의 내용",
    "form.namePh": "홍길동",
    "form.companyPh": "(주)○○",
    "form.emailPh": "you@example.com",
    "form.telPh": "010-0000-0000",
    "form.messagePh": "공연 내용, 희망 시간대, 장비 사용 여부 등",
    "form.purpose1": "라이브·콘서트",
    "form.purpose2": "팬미팅·이벤트",
    "form.purpose3": "촬영·녹화",
    "form.purpose4": "리허설·연습",
    "form.purpose5": "기타",
    "form.submit": "입력한 내용 보내기",
    "form.note": "보내신 뒤 담당자가 2~3영업일 내에 연락드립니다.",
    "form.status": "보냈습니다. 담당자가 2~3영업일 내에 연락드립니다.",
    "form.required": "필수",
    "about.eyebrow": "COMPANY",
    "about.title": "회사 개요",
    "about.lead": "2005년 설립 이래 오사카 신사이바시를 거점으로 라이브홀이라는 '공간'과 이벤트 기획·제작·운영이라는 '내용'을 함께 갖춰 왔습니다. 한국 아티스트의 일본 공연도 다수 진행했습니다.",
    "about.hqLabel": "본사·공연장",
    "about.hqAddress": "〒542-0084 오사카시 주오구 소에몬초 2-3 미마츠빌딩 B1",
    "about.mapLink": "Google 지도에서 보기",
    "about.rowNameK": "회사명",
    "about.rowNameV": "플러스윈 주식회사(PLUSWIN Co., Ltd.)",
    "about.rowFoundedK": "설립",
    "about.rowFoundedV": "2005년 3월 31일",
    "about.rowCapitalK": "자본금",
    "about.rowCapitalV": "4,000만 엔",
    "about.rowRepK": "대표자",
    "about.rowRepV": "대표이사 마츠시타 요시히로",
    "about.rowTelK": "TEL",
    "about.rowFaxK": "FAX",
    "about.rowMailK": "MAIL",
    "about.rowHoursK": "상담 시간",
    "about.rowHoursV": "평일 10:00 – 18:00",
    "about.rowTicketK": "티켓 창구",
    "about.rowBizK": "사업 내용",
    "about.rowBizV": "라이브홀 운영·대관(PLUSWIN HALL OSAKA)／이벤트 기획·제작·운영",
    "contact.eyebrow": "CONTACT",
    "contact.title": "문의",
    "contact.desc": "공연·티켓, 홀 이용·대관, 이벤트 제작 상담까지. 내용에 맞는 창구로 연락 주세요.",
    "contact.card1k": "TICKETS / SHOWS",
    "contact.card1t": "공연·티켓 문의",
    "contact.card1h": "평일 10:00 – 18:00",
    "contact.card2k": "HALL & RENTAL",
    "contact.card2t": "홀 이용·대관 문의",
    "contact.card2h": "평일 10:00 – 18:00",
    "contact.rentalHours": "접수 평일 10:00 – 18:00",
    "contact.card3k": "PRODUCTION / OTHER",
    "contact.card3t": "이벤트 제작·기타 문의",
    "contact.card3h": "평일 10:00 – 18:00",
    "contact.addrLabel": "본사",
    "contact.addr": "〒542-0084 오사카시 주오구 소에몬초 2-3 미마츠빌딩 B1",
    "contact.hallLabel": "PLUSWIN HALL OSAKA",
    "contact.hallAddr": "〒542-0084 오사카시 주오구 소에몬초 2-3 미마츠빌딩 B1",
    "press.eyebrow": "MEDIA / PRESS",
    "press.title": "아티스트별 릴리즈",
    "press.desc": "플러스윈 아티스트별로 보도자료 배포 사이트·미디어·공연 정보 사이트에 소개된 기사를 모았습니다.",
    "press.read": "기사 보기",
    "press.navLabel": "아티스트",
    "press.tabAll": "전체 (최신 6건)",
    "press.newTab": "새 탭에서 열림",
    "press.count": "{n}건 릴리즈",
    "press.countOne": "{n}건 릴리즈",
    "footer.tagline": "무대에서, 엔터테인먼트를 움직입니다.",
    "footer.menuHead": "MENU",
    "footer.contactHead": "CONTACT",
    "footer.infoHead": "INFORMATION",
    "footer.telEvent": "공연·티켓 06-6539-9770",
    "footer.telMain": "대표 06-6536-2002",
    "footer.addr": "〒542-0084 오사카시 주오구 소에몬초 <span class=\"nw\">2-3</span> 미마츠빌딩 B1",
    "footer.hours": "상담 시간 평일 10:00 – 18:00",
    "footer.copyright": "© 2026 PLUSWIN Co., Ltd. 플러스윈 주식회사",
    "footer.notice": "사이트의 사진·포스터·글은 무단 전재·2차 이용을 금지합니다. 공연 정보는 변경될 수 있으니 최신 정보는 각 티켓 판매처에서 확인해 주세요.",
    "footer.toTop": "맨 위로",
    labels: { open: "입장", start: "공연 시작", venue: "공연장", sessions: "공연 일정", notes: "안내", tickets: "티켓", access: "오시는 길" },
    dateFmt: (y, m, d, w) => `${y}.${String(m).padStart(2, "0")}.${String(d).padStart(2, "0")} (${w})`
  },

  en: {
    metaTitle: "PLUSWIN | PLUSWIN Co., Ltd. — Live Hall PLUSWIN HALL OSAKA & Event Production",
    metaDesc: "PLUSWIN Co., Ltd. is a live entertainment company based at PLUSWIN HALL OSAKA in Shinsaibashi, Osaka — operating a live hall and rental venue and producing events.",
    "brand.sub": "PLUSWIN Co., Ltd.",
    "nav.events": "Events",
    "nav.business": "Business",
    "nav.venues": "Hall",
    "nav.rental": "Rental",
        "nav.about": "Company",
    "nav.contactCta": "Contact",
    "hero.eyebrow": "LIVE ENTERTAINMENT COMPANY · OSAKA",
    "hero.title": "We move<br>entertainment from<br class=\"only-m\"> <span class=\"hl\">the stage</span>.",
    "hero.sub": "A live hall and rental venue in Shinsaibashi, Osaka — PLUSWIN HALL OSAKA — with event production in house, from first plan to show night.",
    "hero.cta1": "See upcoming shows",
    "hero.cta2": "Ask about the hall",
    "hero.next": "NEXT",
    "hero.stat1": "Seated",
    "hero.stat2": "Standing",
    "hero.stat3": "Established",
    "events.eyebrow": "UPCOMING",
    "events.title": "Upcoming events",
    "events.desc": "Shows at PLUSWIN HALL OSAKA and venues in Osaka and Tokyo. Open a card for details, tickets and access.",
    "events.filterAll": "All",
    "events.filterOsaka": "Osaka",
    "events.filterTokyo": "Tokyo",
    "events.pastHead": "PAST 2026",
    "events.pastEyebrow": "TRACK RECORD",
"events.guideHint": "Guidelines and fan-event rules for each show are inside the card's details.",
    "events.pastTitle": "Past events",
    "events.pastDesc": "A selection of shows PLUSWIN has planned, produced and operated since 2018 — when and where each one took place.",
    "meta.kloversTitle": "K-LOVERS FES archive | PLUSWIN — PLUSWIN Co., Ltd.",
    "meta.kloversDesc": "Every edition of K-LOVERS FES, the K-POP live festival produced by PLUSWIN since 2018.",
    "klovers.eyebrow": "K-POP LIVE FES",
    "klovers.title": "K-LOVERS FES",
    "klovers.lead": "The <span class=\"nw\">K-POP</span> live festival PLUSWIN has produced since its first night at Namba Hatch in 2018 — from popular artists to the stars of tomorrow. Every edition so far.",
    "klovers.count": "editions",
    "nav.klovers": "K-LOVERS FES",
    "archive.kloversCta": "See every K-LOVERS FES edition",
    "events.pastAll": "All",
    "events.pastMore": "Show more",
    "events.pastLess": "Show less",
    "events.pastShows": "shows",
    "archive.totalNote": "All shows: {total} (incl. {kl} K-LOVERS FES editions and the monthly series)",
    "archpress.eyebrow": "MEDIA / PRESS",
    "archpress.title": "Past Shows in the Media",
    "archpress.desc": "Press releases and media articles featuring past shows PLUSWIN has planned, produced and operated.",
    "archpress.aria": "Past show media coverage",
    "archpress.navLabel": "YEAR",
    "archpress.navAria": "Filter by year",
    "archpress.tabAll": "All",
    "guide.title": "Guidelines & precautions",
    "guide.lead": "These rules apply to PLUSWIN-produced shows. Details can differ by event, so please also check each show's own notice.",
    "events.ticket": "Tickets",
    "events.access": "Access",
    "events.detail": "Details",
    "events.onsale": "On sale",
    "events.soon": "On sale soon",
    "events.ended": "Ended",
    "stand.eyebrow": "FLOWERS & GIFTS",
    "stand.title": "Flowers & Gifts Guide",
    "stand.lead": "Flower and balloon stands, food and gifts for PLUSWIN-produced shows are accepted by advance application only. Please read the guidelines below and apply from one month before the show.",
    "stand.cta": "Open application form",
    "stand.ctaShort": "Guide & apply",
    "stand.note": "Advance application — opens one month before the show",
    "stand.hintTitle": "Flowers & gifts",
    "stand.hintText": "Flower and balloon stands, food and gifts are by advance application.",
    "stand.rulesHead": "About flower stands",
    "stand.rulesLead": "Flower stands and balloon stands are accepted only for artist shows produced by PLUSWIN, by advance application. For rental events at other venues, please contact that event's organiser directly.",
    "stand.formTitle": "Flowers & gifts application",
    "stand.formSub": "Please read the guidelines above, then fill in the details.",
    "stand.formHead": "Application",
    "stand.fPerf": "Show / artist",
    "stand.fPerfPh": "2026 ○○ FANMEETING IN OSAKA",
    "stand.fDate": "Show date",
    "stand.fTime": "Show time",
    "stand.fVenue": "Venue",
    "stand.fVenueHall": "PLUSWIN HALL OSAKA",
    "stand.fVenueOther": "Another venue",
    "stand.fVenueName": "Venue name (if not PLUSWIN HALL OSAKA)",
    "stand.fVenueNamePh": "e.g. ○○ Hall, Tokyo",
    "stand.fType": "Category",
    "stand.fTypeFlower": "Flower stand",
    "stand.fTypeBalloon": "Balloon stand",
    "stand.fTypeFood": "Food, boxed meals & catering",
    "stand.fTypeGift": "General gift",
    "stand.fItems": "Items & quantity",
    "stand.fItemsPh": "e.g. 2 flower stands / 30 boxed meals / 1 plush toy",
    "stand.fVendor": "Vendor (florist, caterer, …)",
    "stand.fVendorPh": "○○ Flowers / ○○ Catering",
    "stand.fName": "Applicant name",
    "stand.fNamePh": "Hanako Yamada",
    "stand.fEmail": "Email",
    "stand.fEmailPh": "you@example.com",
    "stand.fTel": "Phone",
    "stand.fTelPh": "+81 90 0000 0000",
    "stand.fNotes": "Notes",
    "stand.fNotesPh": "Preferred arrival time, allergies, whether heating or chilling is needed…",
    "stand.formNote": "We review your application and reply as soon as we can.",
    "stand.submit": "Send application",
    "stand.status": "Sent — we will review your application and get back to you.",
    "stand.mailSubject": "Flowers & gifts application",
    "stand.contactLabel": "Contact",
    "gift.eyebrow": "FOOD & GIFTS",
    "gift.title": "Food & gifts",
    "gift.lead": "Individually packaged, shelf-stable shop-bought food and ordinary gifts can be brought in. Food support such as boxed meals or catering is available by advance application — please apply for either through the form below.",
    "gift.note": "Depending on the contents or the wishes of the organiser or artist, we may not be able to accept them.",
    "sns.label": "OFFICIAL SNS",
    "sns.xLink": "X (formerly Twitter)",
    "sns.igLink": "Instagram",
    "sns.lineLink": "LINE Official Account",
    "business.eyebrow": "WHAT WE DO",
    "business.title": "What we do",
    "artists.eyebrow": "ARTIST",
    "artists.title": "Our artists",
    "artists.more": "Full profile",
    "artists.contact": "Booking & enquiries",
    "business.desc": "Not just a hall for hire. Planning, production and operation — the capabilities a live show needs, in house.",
    "venues.eyebrow": "VENUE",
    "venues.title": "The hall",
    "venues.desc": "Floor plan, equipment, rates and rental enquiries are on the hall page.",
    "venues.tagOsaka": "OSAKA / SHINSAIBASHI",
    "venues.osakaLead": "A multipurpose live space in the heart of Shinsaibashi, with the latest sound and lighting and a high-definition LED panel.",
    "venues.specAddress": "Address",
    "venues.specCapacity": "Capacity",
    "venues.specStage": "Stage",
    "venues.specLed": "LED",
    "venues.specEquip": "Equipment",
    "venues.osakaAddress": "B1 Mimatsu Bldg., 2-3 Soemoncho, Chuo-ku, Osaka 542-0084",
    "venues.osakaCapacity": "220 seated / 350 standing",
    "venues.osakaLed": "600 × 250 cm high-density pitch panel",
    "venues.osakaEquip": "Sound, lighting, video, LED",
    "venues.specFacility": "Facilities",
    "venues.osakaFacility": "2 dressing rooms, merch area, reception, entrance hall",
    "venues.rateCta": "Rental rates",
    "venues.floorKicker": "FLOOR MAP",
    "venues.floorTitle": "Floor plan",
    "venues.floorLead": "The seating is movable, so the room can be laid out freely.",
    "venues.fpDimNote": "The numbers under the plan are seat-block widths in mm.",
    "venues.fpSeats": "seats (rows A–W)",
    "venues.fpRooms": "dressing rooms",
    "venues.fpStage": "stage width in cm",
    "venues.accessEyebrow": "ACCESS",
    "venues.accessTitle": "Access",
    "venues.access1t": "Nihonbashi Station (subway)",
    "venues.access1": "4 min walk from Exit 2 — near Sakaisuji",
    "venues.access2t": "Namba Station",
    "venues.access2": "8 min walk via the Nankai, Kintetsu or Midosuji line",
    "venues.access3t": "Shinsaibashi / Nagahoribashi",
    "venues.access3": "The Midosuji, Sakaisuji and Nagahori-Tsurumi-ryokuchi lines also serve the area",
    "venues.rentalCta": "Rental enquiry",
    "venues.singleNote": "Venue rental is offered for PLUSWIN HALL OSAKA.",
    "rental.eyebrow": "VENUE RENTAL",
    "rental.title": "Hall rental",
    "rental.lead": "Soemoncho, Shinsaibashi. Live shows, fan meetings, showcases, filming, rehearsals. A hall with permanent sound, lighting and high-definition LED, available by the day. Site visits are welcome any time.",
    "rental.point1": "Permanent sound, lighting and high-definition LED (600 × 250 cm)",
    "rental.point2": "220 seated / 350 standing; stage W762.5 × D500 × H50 cm",
    "rental.point4": "Rental is only at PLUSWIN HALL OSAKA — we do not rent other venues",
    "rental.contactLabel": "Rental desk",
    "rental.priceNote": "Send your preferred dates through the form below — site visits too. Rental is only at PLUSWIN HALL OSAKA (we do not rent other venues).",
    "rental.rateEyebrow": "RATE CARD",
    "rental.rateTitle": "Rental rates",
    "rental.rateBadge": "PLUSWIN HALL OSAKA — excl. / incl. tax",
    "rental.thDay": "Day",
    "rental.thTime": "Hours",
    "rental.thPrice": "Rate",
    "rental.dayWeekday": "Weekdays",
    "rental.dayWeekend": "Weekends & holidays",
    "rental.dayCommon": "All days",
    "rental.timeWk6": "10:00 – 16:00 or<br><span class=\"nw\">16:00 – 22:00 <span class=\"rate-note\">6 h</span></span>",
    "rental.timeWk12": "<span class=\"nw\">10:00 – 22:00 <span class=\"rate-note\">12 h</span></span>",
    "rental.timeExt": "Extension <span class=\"rate-note\">per hour</span>",
    "rental.timeOp": "Sound & lighting<br>operator fee <span class=\"rate-note\">per show</span>",
    "rental.timeOpSingle": "Sound only / Lighting only<br>operator fee <span class=\"rate-note\">per show, each</span>",
    "rental.optTitle": "Options",
    "rental.optLed": "Stage-rear LED",
    "rental.optDrum": "Drum kit",
    "rental.optPiano": "Stage piano <span class=\"rate-note\">YAMAHA CP4 STAGE</span>",
    "rental.optMic": "Wireless mic <span class=\"rate-note\">each</span>",
    "rental.optMgmt": "Own-operator fee <span class=\"rate-note\">sound / lighting, each</span>",
    "rental.optTrash": "Waste disposal <span class=\"rate-note\">by the hall</span>",
    "quote.title": "Make a quote and application sheet now",
    "quote.lead": "Choose the day type, hours and options to get a tax-excluded quote and the A4 application sheet as a PDF, or send it by email. Amounts are estimates; we confirm the final amount once we have checked your date and plans.",
    "quote.cta": "Make a quote",
    "rental.rateTax": "All rates exclude consumption tax. The operator fee is ×1.5 for two shows in a day, or a show longer than three hours.",
    "rental.term1": "Hire time includes setup, rehearsal, the show itself and load-out. Dressing-room hours follow the same rule.",
    "rental.term2": "Seats are supplied set up. If you change or remove seats, please restore the room before leaving.",
    "rental.term3": "A drink charge applies to each guest on entry (¥600 for shows up to December 31, 2026; ¥700 for shows from January 1, 2027 — tax included, cash only).",
    "rental.term4": "Please provide your own reception and setup staff; our team handles drink staff.",
    "rental.term5": "If you use the stage-rear LED for visuals, please bring your own video operator.",
    "rental.term6": "Our operators work on a leave-it-to-us basis only; they cannot join rehearsals or handle complex staging.",
    "rental.formTitle": "Rental & site visit enquiry",
    "rental.formSub": "Tell us what you need. Our team replies within <span class=\"nw\">2–3 business days</span>.",
    "form.name": "Name",
    "form.company": "Company / organisation",
    "form.email": "Email",
    "form.tel": "Phone",
    "form.date": "Preferred date",
    "form.purpose": "Purpose",
    "form.people": "Expected attendance",
    "form.message": "Your enquiry",
    "form.namePh": "Taro Yamada",
    "form.companyPh": "Company name",
    "form.emailPh": "you@example.com",
    "form.telPh": "+81 90 0000 0000",
    "form.messagePh": "Show details, preferred time slot, equipment needs…",
    "form.purpose1": "Live / concert",
    "form.purpose2": "Fan meeting / event",
    "form.purpose3": "Filming / recording",
    "form.purpose4": "Rehearsal",
    "form.purpose5": "Other",
    "form.submit": "Send enquiry",
    "form.note": "Our team replies within 2–3 business days.",
    "form.status": "Sent — our team will reply within 2–3 business days.",
    "form.required": "required",
    "about.eyebrow": "COMPANY",
    "about.title": "Company",
    "about.lead": "Since 2005, from our base in Shinsaibashi, Osaka, we have kept both halves of the business: the room — a live hall — and the content — event planning, production and operation. We have produced many Japan shows for Korean artists.",
    "about.hqLabel": "Head office & Hall",
    "about.hqAddress": "B1 Mimatsu Building, 2-3 Soemoncho, Chuo-ku, Osaka 542-0084",
    "about.mapLink": "Open in Google Maps",
    "about.rowNameK": "Company",
    "about.rowNameV": "PLUSWIN Co., Ltd.",
    "about.rowFoundedK": "Founded",
    "about.rowFoundedV": "31 March 2005",
    "about.rowCapitalK": "Capital",
    "about.rowCapitalV": "¥40,000,000",
    "about.rowRepK": "Representative",
    "about.rowRepV": "Yoshihiro Matsushita, Representative Director",
    "about.rowTelK": "TEL",
    "about.rowFaxK": "FAX",
    "about.rowMailK": "MAIL",
    "about.rowHoursK": "Office hours",
    "about.rowHoursV": "Weekdays 10:00 – 18:00",
    "about.rowTicketK": "Tickets",
    "about.rowBizK": "Business",
    "about.rowBizV": "Live hall operation & rental (PLUSWIN HALL OSAKA) / event planning, production & operation",
    "contact.eyebrow": "CONTACT",
    "contact.title": "Contact",
    "contact.desc": "Tickets and shows, hall hire and rental, production enquiries — reach the right desk.",
    "contact.card1k": "TICKETS / SHOWS",
    "contact.card1t": "Tickets & shows",
    "contact.card1h": "Weekdays 10:00 – 18:00",
    "contact.card2k": "HALL & RENTAL",
    "contact.card2t": "Hall hire & rental",
    "contact.card2h": "Weekdays 10:00 – 18:00",
    "contact.rentalHours": "Weekdays 10:00 – 18:00",
    "contact.card3k": "PRODUCTION / OTHER",
    "contact.card3t": "Production & general enquiries",
    "contact.card3h": "Weekdays 10:00 – 18:00",
    "contact.addrLabel": "Head office",
    "contact.addr": "B1 Mimatsu Building, 2-3 Soemoncho, Chuo-ku, Osaka 542-0084",
    "contact.hallLabel": "PLUSWIN HALL OSAKA",
    "contact.hallAddr": "B1 Mimatsu Bldg., 2-3 Soemoncho, Chuo-ku, Osaka 542-0084",
    "press.eyebrow": "MEDIA / PRESS",
    "press.title": "Artist releases",
    "press.desc": "Press releases, media articles and event-guide listings for each PLUSWIN artist.",
    "press.read": "Read article",
    "press.navLabel": "ARTISTS",
    "press.tabAll": "All (Latest 6)",
    "press.newTab": "Opens in a new tab",
    "press.count": "{n} releases",
    "press.countOne": "{n} release",
    "footer.tagline": "We move entertainment from the stage.",
    "footer.menuHead": "MENU",
    "footer.contactHead": "CONTACT",
    "footer.infoHead": "INFORMATION",
    "footer.telEvent": "Tickets 06-6539-9770",
    "footer.telMain": "Office 06-6536-2002",
    "footer.addr": "B1 Mimatsu Building, 2-3 Soemoncho, Chuo-ku, Osaka 542-0084",
    "footer.hours": "Office hours: weekdays 10:00 – 18:00",
    "footer.copyright": "© 2026 PLUSWIN Co., Ltd.",
    "footer.notice": "Photos, posters and text on this site may not be reproduced or reused without permission. Show details may change; please check the ticket seller for the latest information.",
    "footer.toTop": "Back to top",
    labels: { open: "Doors", start: "Show", venue: "Venue", sessions: "Schedule", notes: "Notes", tickets: "Tickets", access: "Access" },
    dateFmt: (y, m, d, w) => `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y} (${w})`
  }
};

/* ---------- venue constants ---------- */
const HALL_OSAKA_MAP = "https://www.google.com/maps/search/?api=1&query=PLUSWIN+HALL+OSAKA+%E5%A4%A7%E9%98%AA%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%AE%97%E5%8F%B3%E8%A1%9B%E9%96%80%E7%94%BA2-3";
const HALL_OSAKA = {
  name: "PLUSWIN HALL OSAKA",
  addrJa: "〒542-0084 大阪市中央区宗右衛門町2-3 美松ビル B1",
  addrKo: "〒542-0084 오사카시 주오구 소에몬초 2-3 미마츠빌딩 B1",
  addrEn: "B1 Mimatsu Bldg., 2-3 Soemoncho, Chuo-ku, Osaka 542-0084",
  map: HALL_OSAKA_MAP
};
const SONORRA = { name: "SONORRA", addrJa: "〒140-0002 東京都品川区東品川2-1-3", addrKo: "〒140-0002 도쿄도 시나가와구 히가시시나가와 2-1-3", addrEn: "2-1-3 Higashi-Shinagawa, Shinagawa-ku, Tokyo 140-0002", map: "https://sonorra.net/access/" };
const VILLEBOA = {
  name: "PLUSWIN HALL VILLEBOA",
  addrJa: "〒550-0015 大阪市西区南堀江1-15-11 WINビル 2F",
  addrKo: "〒550-0015 오사카시 니시구 미나미호리에 1-15-11 WIN빌딩 2F",
  addrEn: "2F WIN Bldg., 1-15-11 Minamihorie, Nishi-ku, Osaka 550-0015",
  map: "https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%98%AA%E5%B8%82%E8%A5%BF%E5%8C%BA%E5%8D%97%E5%A0%80%E6%B1%9F1-15-11"
};
const PO_HALL = { name: "P.O. Minamiaoyama Hall", addrJa: "〒107-0062 東京都港区南青山2-5-17 ポーラ青山ビルディング B1", addrKo: "〒107-0062 도쿄도 미나토구 미나미아오야마 2-5-17 POLA 아오야마 빌딩 B1", addrEn: "B1 POLA Aoyama Bldg., 2-5-17 Minamiaoyama, Minato-ku, Tokyo 107-0062", map: "https://po-hall.jp/#access" };
const TOKYO_CULTURE = { name: "TOKYO CULTURE CULTURE", addrJa: "〒150-0002 東京都渋谷区渋谷1-23-16 cocoti SHIBUYA 4F", addrKo: "〒150-0002 도쿄도 시부야구 시부야 1-23-16 cocoti SHIBUYA 4F", addrEn: "4F cocoti SHIBUYA, 1-23-16 Shibuya, Shibuya-ku, Tokyo 150-0002", map: "https://tokyocultureculture.com/access" };

/* ---------- events ---------- */
const EVENTS = [
  {
    id: "ken",
    page: "events/ken/",   // DMJK artist page (/events/ken/)
    dmjk: true,   // DMJK-produced show: common guide accordion + flower/gift support box are shown
    // Osaka (12/05–06) is over: the card shows the Tokyo run only. The archive line below keeps both cities.
    standDays: [{ d: "2026-12-19", v: "P.O. Minamiaoyama Hall", t: ["13:00", "18:00"] }, { d: "2026-12-20", v: "P.O. Minamiaoyama Hall", t: ["13:00", "18:00"] }],
    poster: "assets/img/event-ken.jpg",
    title: "2026 KEN MEET&GREET IN JAPAN",
    city: "tokyo",
    cityLabel: "TOKYO",
    month: 12, day: 19, weekday: { ja: "土", ko: "토", en: "SAT" },
    dateShort: "12.19",
    year: 2026,
    artist: "KEN",
    startDate: "2026-12-19",
    endDate: "2026-12-20",
    sort: "2026-12-20",
    archiveDate: "2026.12.05 - 12.20",
    archiveVenue: "PLUSWIN HALL OSAKA / P.O. Minamiaoyama Hall",
    status: "ended",   // run finished 2026-12-20: no ticket links (the e+ page is gone)
    venueShort: { ja: "P.O. Minamiaoyama Hall", ko: "P.O. Minamiaoyama Hall", en: "P.O. Minamiaoyama Hall" },
    sub: {
      ja: "VIXXのメインボーカル、KEN。ミュージカル俳優としても活躍する彼と過ごす、冬のひととき。",
      ko: "VIXX 메인보컬 KEN. 뮤지컬 배우로도 활약하는 그와 함께하는 겨울의 시간.",
      en: "KEN, main vocalist of VIXX and a musical actor in his own right — an intimate winter meet & greet."
    },
    priceLabel: { ja: "全席指定 ¥12,000", ko: "전석 지정석 ¥12,000", en: "Reserved ¥12,000" },
    priceFrom: "¥12,000",
    venues: [PO_HALL],
    dates: [
      { ja: "2026.12.19 (土)・12.20 (日) — P.O. Minamiaoyama Hall", ko: "2026.12.19 (토)·12.20 (일) — P.O. Minamiaoyama Hall", en: "19–20 Dec 2026 (Sat–Sun) — P.O. Minamiaoyama Hall" }
    ],
    sessions: [
      { name: { ja: "1部", ko: "1부", en: "Part 1" }, open: "12:00", start: "13:00", price: "¥12,000", seat: { ja: "全席指定", ko: "전석 지정석", en: "Reserved seating" }, note: { ja: "当日券 ¥13,000", ko: "당일권 ¥13,000", en: "Door ¥13,000" } },
      { name: { ja: "2部", ko: "2부", en: "Part 2" }, open: "17:00", start: "18:00", price: "¥12,000", seat: { ja: "全席指定", ko: "전석 지정석", en: "Reserved seating" }, note: { ja: "当日券 ¥13,000", ko: "당일권 ¥13,000", en: "Door ¥13,000" } }
    ],
    notes: [
      { ja: "各公演後に特典会を予定しています。", ko: "각 공연 후 팬사인회(특전회)를 예정하고 있습니다.", en: "A fan event follows each show." },
      { ja: "東京公演は日程・会場が変更になりました。最新の案内をご確認ください。", ko: "도쿄 공연은 일정·공연장이 변경되었습니다. 최신 안내를 확인해 주세요.", en: "The Tokyo dates and venue have changed — please check the latest notice." },
      { ja: "お一人様4枚まで予約可。3歳未満は入場不可。", ko: "1인 4매까지 예매 가능. 만 3세 미만 입장 불가.", en: "Up to 4 tickets per person. Children under 3 not admitted." },
      { ja: "入場時、別途1ドリンク代 ¥600 が必要です。", ko: "입장 시 별도 1드링크비 ¥600이 필요합니다.", en: "Separate ¥600 1-drink fee required at entry" }
    ],
    ticketNote: { ja: "発売中（イープラス・先着）", ko: "판매 중 (이플러스·선착순)", en: "On sale now (e+, first come)" }
  },
  {
    id: "eru",
    dmjk: true,
    page: "events/eru/",   // DMJK artist page (/events/eru/)
    standDays: [{ d: "2026-12-11", v: "PLUSWIN HALL OSAKA", t: ["19:00"] }, { d: "2026-12-12", v: "PLUSWIN HALL OSAKA", t: ["18:00"] }],
    poster: "assets/img/event-eru.jpg",
    stampPos: "body",
    title: "2026 ERU FAN MEETING [Winter Memories] IN JAPAN",
    city: "osaka",
    cityLabel: "OSAKA",
    month: 12, day: 11, weekday: { ja: "金", ko: "금", en: "FRI" },
    dateShort: "12.11",
    year: 2026,
    artist: "ERU",
    startDate: "2026-12-11",
    endDate: "2026-12-12",
    sort: "2026-12-12",
    archiveDate: "2026.12.11 - 12.12",
    archiveVenue: "PLUSWIN HALL OSAKA",
    status: "ended",   // run finished 2026-12-12
    venueShort: { ja: "PLUSWIN HALL OSAKA", ko: "PLUSWIN HALL OSAKA", en: "PLUSWIN HALL OSAKA" },
    sub: {
      ja: "韓国の実力派バラード歌手・ERU、日本初のファンミーティング。",
      ko: "한국의 실력파 발라드 가수 ERU, 일본 첫 팬미팅.",
      en: "Korean ballad singer ERU's first fan meeting in Japan."
    },
    priceLabel: { ja: "自由席 ¥11,000", ko: "자유석 ¥11,000", en: "Unreserved ¥11,000" },
    priceFrom: "¥11,000",
    venues: [HALL_OSAKA],
    dates: [
      { ja: "2026.12.11 (金) 19:00 開演", ko: "2026.12.11 (금) 19:00 시작", en: "11 Dec 2026 (Fri) — show 19:00" },
      { ja: "2026.12.12 (土) 18:00 開演", ko: "2026.12.12 (토) 18:00 시작", en: "12 Dec 2026 (Sat) — show 18:00" }
    ],
    sessions: [
      { name: { ja: "12/11 (金)", ko: "12/11 (금)", en: "11 Dec (Fri)" }, open: "18:30", start: "19:00", price: "¥11,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "当日券 ¥12,000", ko: "당일권 ¥12,000", en: "Door ¥12,000" } },
      { name: { ja: "12/12 (土)", ko: "12/12 (토)", en: "12 Dec (Sat)" }, open: "17:30", start: "18:00", price: "¥11,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "当日券 ¥12,000", ko: "당일권 ¥12,000", en: "Door ¥12,000" } }
    ],
    notes: [
      { ja: "各公演後に特典会を予定しています。", ko: "각 공연 후 특전회를 예정하고 있습니다.", en: "A fan event follows each show." },
      { ja: "整理番号付き自由席・先着販売。お一人様4枚まで。", ko: "정리번호 있는 자유석·선착순 판매. 1인 4매까지.", en: "Free seating (numbered), first come. Up to 4 tickets per person." },
      { ja: "3歳未満は入場不可。", ko: "만 3세 미만 입장 불가.", en: "Children under 3 not admitted." },
      { ja: "入場時、別途1ドリンク代 ¥600 が必要です。", ko: "입장 시 별도 1드링크비 ¥600이 필요합니다.", en: "Separate ¥600 1-drink fee required at entry" },
      { ja: "海外の方でチケットのお求めが難しい場合は、メール（contact@pluswin.jp）でご連絡ください。", ko: "해외에서 표를 사기 어려우신 분은 contact@pluswin.jp 로 메일을 보내 주세요.", en: "Overseas fans who have trouble buying tickets: please email contact@pluswin.jp." }
    ],
    ticketNote: { ja: "発売中（LivePocket・先着）", ko: "판매 중 (LivePocket·선착순)", en: "On sale now (LivePocket, first come)" }
  },
  {
    id: "hanse",
    page: "events/hanse/",   // DMJK artist page (/events/hanse/)
    standDays: [{ d: "2026-12-07", v: "PLUSWIN HALL OSAKA", t: ["19:00"] }, { d: "2026-12-08", v: "PLUSWIN HALL OSAKA", t: ["19:00"] }, { d: "2026-12-09", v: "PLUSWIN HALL OSAKA", t: ["19:00"] }, { d: "2027-01-08", v: "PLUSWIN HALL OSAKA", t: ["19:00"] }, { d: "2027-01-09", v: "PLUSWIN HALL OSAKA", t: ["18:00"] }, { d: "2027-01-11", v: "PLUSWIN HALL OSAKA", t: ["18:00"] }, { d: "2027-01-14", v: "PLUSWIN HALL OSAKA", t: ["19:00"] }, { d: "2027-01-15", v: "PLUSWIN HALL OSAKA", t: ["19:00"] }, { d: "2027-02-23", v: "PLUSWIN HALL OSAKA", t: ["18:00"] }, { d: "2027-02-25", v: "PLUSWIN HALL OSAKA", t: ["19:00"] }, { d: "2027-02-26", v: "PLUSWIN HALL OSAKA", t: ["19:00"] }, { d: "2027-02-27", v: "PLUSWIN HALL OSAKA", t: ["18:00"] }],
    poster: "assets/img/event-hanse.jpg",
    archive: false,   // a running monthly series — kept out of the past archive
    showDates: ["2026-12-07", "2026-12-08", "2026-12-09", "2027-01-08", "2027-01-09", "2027-01-11", "2027-01-14", "2027-01-15", "2027-02-23", "2027-02-25", "2027-02-26", "2027-02-27"],
    stampPos: "body",
    title: "2027 HANSE IN JAPAN THE LIVE",
    city: "osaka",
    cityLabel: "OSAKA",
    month: 12, day: 7, weekday: { ja: "月", ko: "월", en: "MON" },
    dateShort: "12.07",
    year: 2026,
    artist: "HANSE",
    startDate: "2026-12-07",
    endDate: "2027-02-27",
    sort: "2027-02-27",
    archiveDate: "2026.12 - 2027.02",
    archiveVenue: "PLUSWIN HALL OSAKA",
    status: "onsale",
    ticket: "https://livepocket.jp/t/hanse-",
    saleStart: "2026-12-14T18:00:00+09:00",   // Jan/Feb shows went on sale 12.14 18:00 JST (shown in dates/ticketNote); used as Offer.validFrom
    venueShort: { ja: "PLUSWIN HALL OSAKA（毎月公演）", ko: "PLUSWIN HALL OSAKA (매달 공연)", en: "PLUSWIN HALL OSAKA (monthly)" },
    sub: {
      ja: "VICTON出身・HANSEの大阪定期ライブ。12月・1月・2月、毎月開催。",
      ko: "VICTON 출신 HANSE의 오사카 정기 라이브. 12월·1월·2월 매달 개최.",
      en: "HANSE (ex-VICTON) monthly live in Osaka — December, January and February."
    },
    priceLabel: { ja: "自由席 ¥6,000", ko: "자유석 ¥6,000", en: "Unreserved ¥6,000" },
    priceFrom: "¥6,000",
    venues: [
      {
        name: "PLUSWIN HALL OSAKA",
        addrJa: "〒542-0084 大阪市中央区宗右衛門町2-3 美松ビル B1",
        addrKo: "〒542-0084 오사카시 주오구 소에몬초 2-3 미마츠빌딩 B1",
        addrEn: "B1 Mimatsu Bldg., 2-3 Soemoncho, Chuo-ku, Osaka 542-0084",
        map: HALL_OSAKA_MAP
      }
    ],
    dates: [
      { ja: "2026年12月：12.07 (月)・12.08 (火)・12.09 (水) 各19:00 開演【終了】", ko: "2026년 12월: 12.07 (월)·12.08 (화)·12.09 (수) 각 19:00 시작 【종료】", en: "Dec 2026: 7 (Mon), 8 (Tue), 9 (Wed) — shows 19:00 [ended]" },
      { ja: "2027年1月：01.08 (金) 19:00・01.09 (土) 18:00・01.11 (月・祝) 18:00・01.14 (木) 19:00・01.15 (金) 19:00【12.14 (月) 18:00 発売】", ko: "2027년 1월: 01.08 (금) 19:00·01.09 (토) 18:00·01.11 (월·공휴일) 18:00·01.14 (목) 19:00·01.15 (금) 19:00 【12.14 (월) 18:00 발매】", en: "Jan 2027: 8 (Fri) 19:00, 9 (Sat) 18:00, 11 (Mon, holiday) 18:00, 14 (Thu) 19:00, 15 (Fri) 19:00 [on sale 14 Dec (Mon) 18:00]" },
      { ja: "2027年2月：02.23 (火・祝) 18:00・02.25 (木) 19:00・02.26 (金) 19:00・02.27 (土) 18:00【12.14 (月) 18:00 発売】", ko: "2027년 2월: 02.23 (화·공휴일) 18:00·02.25 (목) 19:00·02.26 (금) 19:00·02.27 (토) 18:00 【12.14 (월) 18:00 발매】", en: "Feb 2027: 23 (Tue, holiday) 18:00, 25 (Thu) 19:00, 26 (Fri) 19:00, 27 (Sat) 18:00 [on sale 14 Dec (Mon) 18:00]" }
    ],
    sessions: [
      { name: { ja: "12月公演", ko: "12월 공연", en: "December" }, open: "18:30", start: "19:00", price: "¥6,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "当日券 ¥7,000", ko: "당일권 ¥7,000", en: "Door ¥7,000" } },
      { name: { ja: "1月公演", ko: "1월 공연", en: "January" }, open: "17:30 / 18:30", start: "18:00 / 19:00", price: "¥6,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "前売【12.14 (月) 18:00 発売】／当日券 ¥7,000", ko: "예매 【12.14 (월) 18:00 발매】 / 당일권 ¥7,000", en: "Advance on sale 14 Dec (Mon) 18:00 / Door ¥7,000" } },
      { name: { ja: "2月公演", ko: "2월 공연", en: "February" }, open: "17:30 / 18:30", start: "18:00 / 19:00", price: "¥6,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "前売【12.14 (月) 18:00 発売】／当日券 ¥7,000", ko: "예매 【12.14 (월) 18:00 발매】 / 당일권 ¥7,000", en: "Advance on sale 14 Dec (Mon) 18:00 / Door ¥7,000" } }
    ],
    notes: [
      { ja: "整理番号付き自由席・先着販売。お一人様4枚まで。", ko: "정리번호 있는 자유석·선착순 판매. 1인 4매까지.", en: "Free seating (numbered), first come. Up to 4 tickets per person." },
      { ja: "開場は開演の30分前です。", ko: "입장은 공연 시작 30분 전부터입니다.", en: "Doors open 30 minutes before the show." },
      { ja: "3歳未満は入場不可。", ko: "만 3세 미만 입장 불가.", en: "Children under 3 not admitted." },
      { ja: "入場時、別途1ドリンク代が必要です（2026年12月31日までの公演は ¥600、2027年1月1日以降の公演は ¥700・現金のみ）。", ko: "입장 시 별도 1드링크비가 필요합니다(2026년 12월 31일까지의 공연은 ¥600, 2027년 1월 1일 이후 공연은 ¥700·현금만 가능).", en: "A ¥600 1-drink fee applies to shows up to December 31, 2026; ¥700 for shows from January 1, 2027 (cash only)." }
    ],
    ticketNote: { ja: "12月公演 発売中／1・2月公演 12.14 (月) 18:00 発売（LivePocket）", ko: "12월 공연 판매 중 / 1·2월 공연 12.14 (월) 18:00 발매 (LivePocket)", en: "Dec on sale / Jan & Feb on sale 14 Dec (Mon) 18:00 (LivePocket)" },
    // at 12.14 18:00 JST the Jan/Feb lines switch to "on sale" by themselves
    later: [{ from: "2026-12-14T18:00:00+09:00", set: {
      ticketNote: { ja: "全公演 発売中（LivePocket・先着）", ko: "전 공연 판매 중 (LivePocket·선착순)", en: "All shows on sale (LivePocket, first come)" },
      dates: [
        { ja: "2026年12月：12.07 (月)・12.08 (火)・12.09 (水) 各19:00 開演【終了】", ko: "2026년 12월: 12.07 (월)·12.08 (화)·12.09 (수) 각 19:00 시작 【종료】", en: "Dec 2026: 7 (Mon), 8 (Tue), 9 (Wed) — shows 19:00 [ended]" },
        { ja: "2027年1月：01.08 (金) 19:00・01.09 (土) 18:00・01.11 (月・祝) 18:00・01.14 (木) 19:00・01.15 (金) 19:00【発売中】", ko: "2027년 1월: 01.08 (금) 19:00·01.09 (토) 18:00·01.11 (월·공휴일) 18:00·01.14 (목) 19:00·01.15 (금) 19:00 【판매 중】", en: "Jan 2027: 8 (Fri) 19:00, 9 (Sat) 18:00, 11 (Mon, holiday) 18:00, 14 (Thu) 19:00, 15 (Fri) 19:00 [on sale]" },
        { ja: "2027年2月：02.23 (火・祝) 18:00・02.25 (木) 19:00・02.26 (金) 19:00・02.27 (土) 18:00【発売中】", ko: "2027년 2월: 02.23 (화·공휴일) 18:00·02.25 (목) 19:00·02.26 (금) 19:00·02.27 (토) 18:00 【판매 중】", en: "Feb 2027: 23 (Tue, holiday) 18:00, 25 (Thu) 19:00, 26 (Fri) 19:00, 27 (Sat) 18:00 [on sale]" }
      ],
      sessions: [
        { name: { ja: "12月公演", ko: "12월 공연", en: "December" }, open: "18:30", start: "19:00", price: "¥6,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "当日券 ¥7,000", ko: "당일권 ¥7,000", en: "Door ¥7,000" } },
        { name: { ja: "1月公演", ko: "1월 공연", en: "January" }, open: "17:30 / 18:30", start: "18:00 / 19:00", price: "¥6,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "当日券 ¥7,000", ko: "당일권 ¥7,000", en: "Door ¥7,000" } },
        { name: { ja: "2月公演", ko: "2월 공연", en: "February" }, open: "17:30 / 18:30", start: "18:00 / 19:00", price: "¥6,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "当日券 ¥7,000", ko: "당일권 ¥7,000", en: "Door ¥7,000" } }
      ]
    } }]
  },
  {
    id: "hyuk",
    dmjk: true,
    page: "events/hyuk/",   // DMJK artist page (/events/hyuk/)
    standDays: [{ d: "2026-12-26", v: "PLUSWIN HALL OSAKA", t: ["14:00", "18:00"] }, { d: "2026-12-27", v: "PLUSWIN HALL OSAKA", t: ["14:00", "18:00"] }],
    poster: "assets/img/event-hyuk.jpg",
    title: "2026 HYUK FANMEETING [LAST HOLIDAY X-MAS]",
    city: "osaka",
    cityLabel: "OSAKA",
    month: 12, day: 26, weekday: { ja: "土", ko: "토", en: "SAT" },
    dateShort: "12.26",
    year: 2026,
    artist: "HYUK",
    startDate: "2026-12-26",
    endDate: "2026-12-27",
    sort: "2026-12-27",
    archiveDate: "2026.12.26 - 12.27",
    archiveVenue: "PLUSWIN HALL OSAKA",
    status: "onsale",
    ticket: "https://eplus.jp/hyuk/",
    ticketGlobal: "https://eplus.tickets/hyuk/",   // e+ page for buyers outside Japan
    venueShort: { ja: "PLUSWIN HALL OSAKA", ko: "PLUSWIN HALL OSAKA", en: "PLUSWIN HALL OSAKA" },
    sub: {
      ja: "VIXXのHYUKが、クリスマスの余韻が残る年末に日本のファンと過ごす特別な2日間。",
      ko: "VIXX 혁(HYUK)이 크리스마스의 여운이 남은 연말, 일본 팬들과 보내는 특별한 이틀.",
      en: "VIXX's HYUK closes the year with two special days for Japanese fans."
    },
    priceLabel: { ja: "¥5,000〜（2部 指定席 ¥12,000）", ko: "¥5,000~ (2부 지정석 ¥12,000)", en: "From ¥5,000 (Part 2 reserved ¥12,000)" },
    priceFrom: "¥5,000",
    venues: [HALL_OSAKA],
    dates: [{ ja: "2026.12.26 (土)・12.27 (日) — PLUSWIN HALL OSAKA", ko: "2026.12.26 (토)·12.27 (일) — PLUSWIN HALL OSAKA", en: "26–27 Dec 2026 (Sat–Sun) — PLUSWIN HALL OSAKA" }],
    sessions: [
      { name: { ja: "1部：特典会", ko: "1부: 특전회", en: "Part 1 — Fan event" }, open: "13:00", start: "14:00", price: "¥5,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "当日券 ¥5,500／チェキ・スマホ撮影・サイン会・私物サイン会（歌唱なし）", ko: "당일권 ¥5,500 / 체키·스마트폰 촬영·사인회·개인 소지품 사인회(노래 없음)", en: "Door ¥5,500 / cheki, smartphone photos, signing (incl. personal items), no performance" } },
      { name: { ja: "2部：ファンミーティング", ko: "2부: 팬미팅", en: "Part 2 — Fan Meeting" }, open: "17:00", start: "18:00", price: "¥12,000", seat: { ja: "全席指定", ko: "전석 지정석", en: "Reserved seating" }, note: { ja: "当日券 ¥13,000／入場時ワンドリンク別途", ko: "당일권 ¥13,000 / 입장 시 원드링크 별도", en: "Door ¥13,000 / one drink at entry" } }
    ],
    notes: [
      { ja: "特典会への参加には、入場チケットと当日配布の参加用チケットが必要です。", ko: "특전회 참가는 입장권과 당일 배포되는 참가권이 필요합니다.", en: "The fan event requires an entry ticket plus the participation ticket handed out on the day." },
      { ja: "お一人様4枚まで（特典会入場券は1枚まで）。", ko: "1인 4매까지(특전회 입장권은 1매까지).", en: "Up to 4 tickets per person (1 for the fan-event entry)." },
      { ja: "3歳未満は入場不可。", ko: "만 3세 미만 입장 불가.", en: "Children under 3 not admitted." }
    ],
    ticketNote: { ja: "発売中（イープラス・先着）", ko: "판매 중 (이플러스·선착순)", en: "On sale now (e+, first come)" }
  },
  {
    id: "jinho",
    dmjk: true,
    page: "events/jinho/",   // DMJK artist page (/events/jinho/)
    standDays: [{ d: "2027-01-10", v: "SONORRA", t: ["13:00", "17:00", "20:00"] }, { d: "2027-01-11", v: "SONORRA", t: ["13:00", "17:00", "20:00"] }, { d: "2027-01-16", v: "PLUSWIN HALL OSAKA", t: ["13:00", "17:00", "20:00"] }, { d: "2027-01-17", v: "PLUSWIN HALL OSAKA", t: ["13:00", "17:00", "20:00"] }],
    poster: "assets/img/event-jinho.jpg",
    stampPos: "right",
    title: "2027 JINHO’s NEW YEAR PARTY! [JIN-UARY PARTY]",
    city: "both",
    cityLabel: "TOKYO / OSAKA",
    month: 1, day: 10, weekday: { ja: "日", ko: "일", en: "SUN" },
    dateShort: "01.10",
    year: 2027,
    artist: "JINHO",
    startDate: "2027-01-10",
    endDate: "2027-01-17",
    sort: "2027-01-17",
    archiveDate: "2027.01.10 - 01.17",
    archiveVenue: "SONORRA / PLUSWIN HALL OSAKA",
    status: "soon",
    ticket: "https://eplus.jp/jinho/",
    ticketGlobal: "https://eplus.tickets/jinho/",   // e+ page for buyers outside Japan
    venueShort: { ja: "SONORRA / PLUSWIN HALL OSAKA", ko: "SONORRA / PLUSWIN HALL OSAKA", en: "SONORRA / PLUSWIN HALL OSAKA" },
    sub: {
      ja: "PENTAGONデビュー10周年を経て、ソロとして新たな1年へ。実力派ボーカリスト JINHO の NEW YEAR PARTY。",
      ko: "펜타곤 데뷔 10주년을 지나 솔로로 새해를 여는, 실력파 보컬리스트 JINHO의 NEW YEAR PARTY.",
      en: "After PENTAGON's 10th anniversary, JINHO opens a new year solo — a New Year party with the vocalist."
    },
    priceLabel: { ja: "¥5,000〜（2部 指定席 ¥12,000）", ko: "¥5,000~ (2부 지정석 ¥12,000)", en: "From ¥5,000 (Part 2 reserved ¥12,000)" },
    priceFrom: "¥5,000",
    venues: [SONORRA, HALL_OSAKA],
    dates: [
      { ja: "2027.01.10 (日)・01.11 (月・祝) — SONORRA（東京）", ko: "2027.01.10 (일)·01.11 (월·공휴일) — SONORRA (도쿄)", en: "10–11 Jan 2027 (Sun–Mon holiday) — SONORRA, Tokyo" },
      { ja: "2027.01.16 (土)・01.17 (日) — PLUSWIN HALL OSAKA", ko: "2027.01.16 (토)·01.17 (일) — PLUSWIN HALL OSAKA", en: "16–17 Jan 2027 (Sat–Sun) — PLUSWIN HALL OSAKA" }
    ],
    sessions: [
      { name: { ja: "1部：特典会", ko: "1부: 특전회", en: "Part 1 — Fan event" }, open: "12:00", start: "13:00", price: "¥5,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "当日券 ¥5,500／チェキ・スマホ撮影・サイン会・私物サイン会", ko: "당일권 ¥5,500 / 체키·스마트폰 촬영·사인회·개인 소지품 사인회", en: "Door ¥5,500 / cheki, smartphone photos, signing (incl. personal items)" } },
      { name: { ja: "2部：JIN-UARY PARTY!", ko: "2부: JIN-UARY PARTY!", en: "Part 2 — JIN-UARY PARTY!" }, open: "16:00", start: "17:00", price: "¥12,000", seat: { ja: "全席指定", ko: "전석 지정석", en: "Reserved seating" }, note: { ja: "入場時ワンドリンク別途", ko: "입장 시 원드링크 별도", en: "One drink at entry" } },
      { name: { ja: "3部：特典会", ko: "3부: 특전회", en: "Part 3 — Fan event" }, open: "19:30", start: "20:00", price: "¥5,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "当日券 ¥5,500／チェキ・スマホ撮影・ハイバイ（サイン会なし）", ko: "당일권 ¥5,500 / 체키·스마트폰 촬영·하이바이(사인회 없음)", en: "Door ¥5,500 / photos & hi-bye, no signing" } }
    ],
    notes: [
      { ja: "チケット発売：東京公演 11/30 (月) 18:00〜／大阪公演 11/30 (月) 19:00〜。", ko: "티켓 발매: 도쿄 공연 11/30 (월) 18:00~ / 오사카 공연 11/30 (월) 19:00~.", en: "Tickets: Tokyo from 30 Nov (Mon) 18:00 / Osaka from 30 Nov (Mon) 19:00." },
      { ja: "2部はお一人様4枚まで、特典会入場券は1枚まで。", ko: "2부는 1인 4매까지, 특전회 입장권은 1매까지.", en: "Part 2: up to 4 tickets per person; fan-event entry: 1." },
      { ja: "3歳未満は入場不可。", ko: "만 3세 미만 입장 불가.", en: "Children under 3 not admitted." }
    ],
    saleStart: "2026-11-30T18:00:00+09:00",
    saleNoteFrom: "2026-11-30T19:00:00+09:00",
    onSaleNote: { ja: "発売中（イープラス）", ko: "판매 중 (이플러스)", en: "On sale now (e+)" },
    ticketNote: { ja: "11/30 (月) 販売開始：東京 18:00／大阪 19:00", ko: "11/30 (월) 판매 시작: 도쿄 18:00 / 오사카 19:00", en: "On sale 30 Nov (Mon): Tokyo 18:00 / Osaka 19:00" }
  },
  {
    id: "ftx",
    standDays: [{ d: "2026-12-20", v: "PLUSWIN HALL OSAKA", t: ["13:00"] }, { d: "2026-12-22", v: "PLUSWIN HALL OSAKA", t: ["19:00"] }, { d: "2026-12-23", v: "PLUSWIN HALL OSAKA", t: ["19:00"] }, { d: "2026-12-24", v: "PLUSWIN HALL OSAKA", t: ["19:00"] }, { d: "2026-12-29", v: "PLUSWIN HALL OSAKA", t: ["18:00"] }, { d: "2026-12-30", v: "PLUSWIN HALL OSAKA", t: ["13:00", "18:00"] }],
    poster: "assets/img/event-ftx.jpg",
    title: "FRAME THE X JAPAN WINTER LIVE TOUR 「FIRST : SNOWFALL」",
    city: "osaka",
    cityLabel: "OSAKA",
    month: 12, day: 20, weekday: { ja: "日", ko: "일", en: "SUN" },
    dateShort: "12.20",
    year: 2026,
    artist: "FRAME THE X",
    startDate: "2026-12-20",
    endDate: "2026-12-30",
    sort: "2026-12-30",
    archiveDate: "2026.12.20 - 12.30",
    archiveVenue: "PLUSWIN HALL OSAKA",
    status: "onsale",
    ticket: "https://livepocket.jp/t/ftx-japan",
    venueShort: { ja: "PLUSWIN HALL OSAKA", ko: "PLUSWIN HALL OSAKA", en: "PLUSWIN HALL OSAKA" },
    sub: {
      ja: "2026年5月にデビューした6人組、FRAME THE X の冬のJAPAN LIVE TOUR。クリスマスイブ、VVAN DAY、そして12月30日の大阪ラストライブまで、12月の大阪公演7回。",
      ko: "2026년 5월에 데뷔한 6인조 FRAME THE X의 겨울 JAPAN LIVE TOUR. 크리스마스 이브, VVAN DAY, 12월 30일 오사카 라스트 라이브까지 12월 오사카 공연 7회.",
      en: "FRAME THE X, the six-member group that debuted in May 2026, bring their winter JAPAN LIVE TOUR to Osaka — seven shows, from Christmas Eve and VVAN DAY to the last live on 30 December."
    },
    priceLabel: { ja: "全席指定 ¥4,000", ko: "전석 지정석 ¥4,000", en: "Reserved ¥4,000" },
    priceFrom: "¥4,000",
    venues: [HALL_OSAKA],
    dates: [
      { ja: "2026.12.20 (日) 13:00・12.22 (火) 19:00・12.23 (水) 19:00 — PLUSWIN HALL OSAKA", ko: "2026.12.20 (일) 13:00·12.22 (화) 19:00·12.23 (수) 19:00 — PLUSWIN HALL OSAKA", en: "20 Dec (Sun) 13:00, 22 Dec (Tue) 19:00, 23 Dec (Wed) 19:00 — PLUSWIN HALL OSAKA" },
      { ja: "2026.12.24 (木) 19:00 Christmas Eve Live・12.29 (火) 18:00 VVAN DAY — PLUSWIN HALL OSAKA", ko: "2026.12.24 (목) 19:00 크리스마스 이브 라이브·12.29 (화) 18:00 VVAN DAY — PLUSWIN HALL OSAKA", en: "24 Dec (Thu) 19:00 Christmas Eve Live, 29 Dec (Tue) 18:00 VVAN DAY — PLUSWIN HALL OSAKA" },
      { ja: "2026.12.30 (水) 1部 13:00／2部 18:00 2026年大阪ラストライブ — PLUSWIN HALL OSAKA", ko: "2026.12.30 (수) 1부 13:00 / 2부 18:00 2026년 오사카 라스트 라이브 — PLUSWIN HALL OSAKA", en: "30 Dec (Wed) Part 1 13:00 / Part 2 18:00, 2026 Osaka last live — PLUSWIN HALL OSAKA" }
    ],
    sessions: [
      { name: { ja: "12.20 (日)", ko: "12.20 (일)", en: "20 Dec (Sun)" }, open: "12:30", start: "13:00", price: "¥4,000", seat: { ja: "全席指定", ko: "전석 지정석", en: "Reserved seating" } },
      { name: { ja: "12.22 (火)", ko: "12.22 (화)", en: "22 Dec (Tue)" }, open: "18:30", start: "19:00", price: "¥4,000", seat: { ja: "全席指定", ko: "전석 지정석", en: "Reserved seating" } },
      { name: { ja: "12.23 (水)", ko: "12.23 (수)", en: "23 Dec (Wed)" }, open: "18:30", start: "19:00", price: "¥4,000", seat: { ja: "全席指定", ko: "전석 지정석", en: "Reserved seating" } },
      { name: { ja: "12.24 (木) Christmas Eve", ko: "12.24 (목) 크리스마스 이브", en: "24 Dec (Thu) Christmas Eve" }, open: "18:30", start: "19:00", price: "¥4,000", seat: { ja: "全席指定", ko: "전석 지정석", en: "Reserved seating" } },
      { name: { ja: "12.29 (火) VVAN DAY", ko: "12.29 (화) VVAN DAY", en: "29 Dec (Tue) VVAN DAY" }, open: "17:30", start: "18:00", price: "¥4,000", seat: { ja: "全席指定", ko: "전석 지정석", en: "Reserved seating" } },
      { name: { ja: "12.30 (水) 1部・2部", ko: "12.30 (수) 1부·2부", en: "30 Dec (Wed) Part 1 & 2" }, open: "12:30 / 17:30", start: "13:00 / 18:00", price: "¥4,000", seat: { ja: "全席指定", ko: "전석 지정석", en: "Reserved seating" } }
    ],
    notes: [
      { ja: "入場時、別途1ドリンク代 ¥600 が必要です。", ko: "입장 시 별도 1드링크비 ¥600이 필요합니다.", en: "Separate ¥600 1-drink fee required at entry" },
      { ja: "全席指定。3歳未満は入場不可、小学生以下のお子様は18歳以上の保護者同伴が必要です。入場にはお一人様につき1枚のチケットが必要です。", ko: "전석 지정석. 만 3세 미만 입장 불가, 초등학생 이하는 만 18세 이상 보호자 동반이 필요합니다. 입장하려면 1인당 1장의 티켓이 필요합니다.", en: "Reserved seating. Children under 3 not admitted; primary-school children must be accompanied by a guardian aged 18 or over. One ticket per person." },
      { ja: "12.20・22・23は iRANG が学業のため不参加です。RIAN は学業、I-ON は治療のため、全日程不参加となります。", ko: "12.20·22·23은 iRANG이 학업 때문에 불참합니다. RIAN은 학업, I-ON은 치료 때문에 전 일정 불참입니다.", en: "iRANG is absent on 20, 22 and 23 December for school; RIAN (school) and I-ON (treatment) are absent from the whole run." },
      { ja: "FRAME THE X JAPAN のライブが初めての方は、公式LINEの友だち登録で入場無料になります（ドリンク代 ¥600 は別途）。終演後のハイタッチ会にも参加できます。", ko: "FRAME THE X JAPAN 라이브가 처음인 분은 공식 LINE 친구 등록으로 입장이 무료입니다(드링크비 ¥600은 별도). 종연 후 하이터치회에도 참가할 수 있습니다.", en: "First-time visitors to a FRAME THE X JAPAN live get in free by adding the official LINE account (¥600 drink fee still applies) and can join the high-touch event after the show." },
      { ja: "終演後に特典会（ハイタッチ会・サイン会）を予定しています。内容は公演ごとに異なります。", ko: "종연 후 특전회(하이터치회·사인회)를 예정하고 있습니다. 내용은 공연마다 다릅니다.", en: "A fan event (high touch, signing) follows each show; what it includes differs by date." },
      { ja: "前売は各公演前日の23:59まで（LivePocket・先着）。", ko: "예매는 각 공연 전날 23:59까지(LivePocket·선착순).", en: "Advance sales close at 23:59 the day before each show (LivePocket, first come)." }
    ],
    ticketNote: { ja: "発売中（LivePocket・先着）", ko: "판매 중 (LivePocket·선착순)", en: "On sale now (LivePocket, first come)" }
  },
  {
    id: "daehan",
    standDays: [{ d: "2026-12-22", v: "PLUSWIN HALL VILLEBOA", t: ["19:00"] }, { d: "2026-12-24", v: "PLUSWIN HALL VILLEBOA", t: ["19:00"] }, { d: "2026-12-26", v: "PLUSWIN HALL VILLEBOA", t: ["13:00"] }, { d: "2026-12-27", v: "PLUSWIN HALL VILLEBOA", t: ["13:00"] }],
    poster: "assets/img/event-daehan.jpg",
    title: "2026 DAEHAN JAPAN LIVE TOUR",
    city: "osaka",
    cityLabel: "OSAKA",
    month: 12, day: 22, weekday: { ja: "火", ko: "화", en: "TUE" },
    dateShort: "12.22",
    year: 2026,
    artist: "DAEHAN",
    startDate: "2026-12-22",
    endDate: "2026-12-27",
    sort: "2026-12-27",
    archiveDate: "2026.12.22 - 12.27",
    archiveVenue: "PLUSWIN HALL VILLEBOA",
    /* November part of the same tour is PAST "daehan-2026": after 12/27 the two
       become one archive card (Nov 17 – Dec 27), owner's choice 2026-12-27 */
    archiveMerge: "daehan-2026",
    archiveMergeDate: "2026.11.17 - 12.27",
    status: "onsale",
    ticket: "https://livepocket.jp/t/jy_w7",
    venueShort: { ja: "PLUSWIN HALL ビレボア", ko: "PLUSWIN HALL VILLEBOA", en: "PLUSWIN HALL VILLEBOA" },
    sub: {
      ja: "DAEHAN JAPAN LIVE TOUR、12月はPLUSWIN HALL ビレボアで4公演。12/24はクリスマスイベント、12/27はビレボア最後のコンサートです。",
      ko: "DAEHAN JAPAN LIVE TOUR, 12월에는 PLUSWIN HALL VILLEBOA에서 4회 공연합니다. 12/24는 크리스마스 이벤트, 12/27은 비레보아 마지막 콘서트입니다.",
      en: "DAEHAN JAPAN LIVE TOUR returns to PLUSWIN HALL VILLEBOA for four December shows, with a Christmas Event on 24 December and the last concert at VILLEBOA on 27 December."
    },
    priceLabel: { ja: "自由席 ¥4,500", ko: "자유석 ¥4,500", en: "Unreserved ¥4,500" },
    priceFrom: "¥4,500",
    venues: [VILLEBOA],
    dates: [
      { ja: "2026.12.22 (火)・12.24 (木) 各日19:00 — PLUSWIN HALL ビレボア", ko: "2026.12.22 (화)·12.24 (목) 각 19:00 — PLUSWIN HALL VILLEBOA", en: "22 Dec (Tue), 24 Dec (Thu) 19:00 — PLUSWIN HALL VILLEBOA" },
      { ja: "2026.12.26 (土)・12.27 (日) 各日13:00 — PLUSWIN HALL ビレボア", ko: "2026.12.26 (토)·12.27 (일) 각 13:00 — PLUSWIN HALL VILLEBOA", en: "26 Dec (Sat), 27 Dec (Sun) 13:00 — PLUSWIN HALL VILLEBOA" }
    ],
    sessions: [
      { name: { ja: "12.22 (火)", ko: "12.22 (화)", en: "22 Dec (Tue)" }, open: "18:30", start: "19:00", price: "¥4,500", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" } },
      { name: { ja: "12.24 (木) Christmas Event", ko: "12.24 (목) 크리스마스 이벤트", en: "24 Dec (Thu) Christmas Event" }, open: "18:30", start: "19:00", price: "¥4,500", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" } },
      { name: { ja: "12.26 (土)", ko: "12.26 (토)", en: "26 Dec (Sat)" }, open: "12:30", start: "13:00", price: "¥4,500", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" } },
      { name: { ja: "12.27 (日) ビレボア LAST CONCERT", ko: "12.27 (일) 비레보아 LAST CONCERT", en: "27 Dec (Sun) VILLEBOA LAST CONCERT" }, open: "12:30", start: "13:00", price: "¥4,500", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" } }
    ],
    notes: [
      { ja: "整理番号付き自由席・先着販売。お一人様4枚まで。開場は開演の30分前です。", ko: "정리번호 있는 자유석·선착순 판매. 1인 4매까지. 입장은 시작 30분 전부터입니다.", en: "Free seating (numbered), first come. Up to 4 tickets per person. Doors open 30 minutes before the show." },
      { ja: "3歳未満は入場不可。QRコードチケットはお一人様1枚必要です。", ko: "만 3세 미만 입장 불가. QR코드 티켓은 1인 1장이 필요합니다.", en: "Children under 3 not admitted. One QR-code ticket per person." }
    ],
    ticketNote: { ja: "発売中（LivePocket・先着）", ko: "판매 중 (LivePocket·선착순)", en: "On sale now (LivePocket, first come)" }
  },
  {
    id: "ehjm",
    page: "events/ehjm/",   // event detail page (/events/ehjm/) — PLUSWIN-produced show (not DMJK)
    stand: true,            // its page invites flower/gift applications, so it is listed in the stand form
    standDays: [{ d: "2027-02-13", v: "PLUSWIN HALL OSAKA", t: ["18:00"] }, { d: "2027-02-14", v: "PLUSWIN HALL OSAKA", t: ["17:00"] }],
    poster: "assets/img/event-ehjm.jpg",
    title: "2027 EHJM VALENTINE LIVE IN OSAKA 〜Sweet & Bitter〜",
    city: "osaka",
    cityLabel: "OSAKA",
    month: 2, day: 13, weekday: { ja: "土", ko: "토", en: "SAT" },
    dateShort: "02.13",
    year: 2027,
    artist: "EHJM",
    startDate: "2027-02-13",
    endDate: "2027-02-14",
    sort: "2027-02-14",
    archiveDate: "2027.02.13 - 02.14",
    archiveVenue: "PLUSWIN HALL OSAKA",
    status: "soon",
    saleStart: "2026-12-21T18:00:00+09:00",
    ticket: "https://livepocket.jp/t/ehjm-valentine-2027",   // one LivePocket event-group page for both dates
    venueShort: { ja: "PLUSWIN HALL OSAKA", ko: "PLUSWIN HALL OSAKA", en: "PLUSWIN HALL OSAKA" },
    sub: {
      ja: "E.HYUK × JUNGMO の EHJM によるバレンタインライブ。ギター・ベース・ドラム・ボーカルの4人編成フルバンドで届けるロックライブ、大阪2日間。",
      ko: "E.HYUK × JUNGMO, EHJM의 발렌타인 라이브. 기타·베이스·드럼·보컬 4인조 풀밴드로 펼치는 락 라이브, 오사카 이틀간.",
      en: "EHJM (E.HYUK × JUNGMO) bring a Valentine rock live to Osaka for two nights, with a four-piece full band: guitar, bass, drums and vocals."
    },
    priceLabel: { ja: "自由席 ¥11,000（税込・1ドリンク別 ¥700）", ko: "자유석 ¥11,000 (세금 포함·1드링크 별도 ¥700)", en: "Unreserved ¥11,000 (tax incl., 1 drink ¥700 extra)" },
    priceFrom: "¥11,000",
    venues: [HALL_OSAKA],
    dates: [
      { ja: "2027.02.13 (土) 18:00・02.14 (日) 17:00 — PLUSWIN HALL OSAKA", ko: "2027.02.13 (토) 18:00·02.14 (일) 17:00 — PLUSWIN HALL OSAKA", en: "13 Feb 2027 (Sat) 18:00, 14 Feb (Sun) 17:00 — PLUSWIN HALL OSAKA" }
    ],
    sessions: [
      { name: { ja: "02.13 (土)", ko: "02.13 (토)", en: "13 Feb (Sat)" }, open: "17:30", start: "18:00", price: "¥11,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "税込・1ドリンク別 ¥700", ko: "세금 포함·1드링크 별도 ¥700", en: "Tax incl., 1 drink ¥700 extra" } },
      { name: { ja: "02.14 (日)", ko: "02.14 (일)", en: "14 Feb (Sun)" }, open: "16:30", start: "17:00", price: "¥11,000", seat: { ja: "整理番号付き自由席", ko: "정리번호 있는 자유석", en: "Free seating, numbered" }, note: { ja: "税込・1ドリンク別 ¥700", ko: "세금 포함·1드링크 별도 ¥700", en: "Tax incl., 1 drink ¥700 extra" } }
    ],
    notes: [
      { ja: "チケット発売：2026.12.21 (月) 18:00〜（LivePocket・先着）。チケットページから公演日をお選びください。", ko: "티켓 발매: 2026.12.21 (월) 18:00~ (LivePocket·선착순). 티켓 페이지에서 공연일을 선택해 주세요.", en: "Tickets on sale from 21 Dec 2026 (Mon) 18:00 (LivePocket, first come). Choose your date on the ticket page." },
      { ja: "ギター・ベース・ドラム・ボーカルの4人編成フルバンドでお届けします。", ko: "기타·베이스·드럼·보컬 4인조 풀밴드 편성으로 공연합니다.", en: "Performed with a four-piece full band: guitar, bass, drums and vocals." },
      { ja: "入場時、別途1ドリンク代 ¥700（現金のみ）が必要です。", ko: "입장 시 별도 1드링크비 ¥700(현금만 가능)이 필요합니다.", en: "A separate ¥700 1-drink fee is required at entry (cash only)." }
    ],
    onSaleNote: { ja: "発売中（LivePocket・先着）", ko: "판매 중 (LivePocket·선착순)", en: "On sale now (LivePocket, first come)" },
    ticketNote: { ja: "12/21 (月) 18:00 販売開始（LivePocket・先着）", ko: "12/21 (월) 18:00 판매 시작 (LivePocket·선착순)", en: "On sale 21 Dec (Mon) 18:00 (LivePocket, first come)" }
  },
  {
    id: "bae-jinyoung-2027",
    page: "events/bae-jinyoung-2027/",   // event detail page (/events/bae-jinyoung-2027/)
    standDays: [{ d: "2027-01-23", v: "PLUSWIN HALL OSAKA", t: ["13:00", "18:00"] }, { d: "2027-01-30", v: "TOKYO CULTURE CULTURE", t: ["13:00", "18:00"] }],
    poster: "assets/img/event-bae-jinyoung-2027.jpg",
    title: "2027 BAE JINYOUNG JAPAN FANMEETING [HELLO.27!]",
    city: "both",
    cityLabel: "OSAKA / TOKYO",
    month: 1, day: 23, weekday: { ja: "土", ko: "토", en: "SAT" },
    dateShort: "01.23",
    year: 2027,
    artist: "BAE JINYOUNG",
    startDate: "2027-01-23",
    endDate: "2027-01-30",
    sort: "2027-01-30",
    archiveDate: "2027.01.23 - 01.30",
    archiveVenue: "PLUSWIN HALL OSAKA / TOKYO CULTURE CULTURE",
    status: "soon",
    saleStart: "2027-01-07T11:00:00+09:00",
    ticket: "https://eplus.jp/bae-Jinyoung/",
    ticketGlobal: "https://eplus.tickets/bae-Jinyoung/",   // e+ page for buyers outside Japan
    venueShort: { ja: "PLUSWIN HALL OSAKA / TOKYO CULTURE CULTURE", ko: "PLUSWIN HALL OSAKA / TOKYO CULTURE CULTURE", en: "PLUSWIN HALL OSAKA / TOKYO CULTURE CULTURE" },
    sub: {
      ja: "Wanna One・CIX出身のベ・ジニョン（BAE JINYOUNG）が、2027年に日本で開くファンミーティング。大阪・東京の2都市で、各日1部・2部の全4公演。",
      ko: "워너원·CIX 출신 배진영(BAE JINYOUNG)이 2027년 일본에서 여는 팬미팅. 오사카·도쿄 2개 도시에서 각 날 1부·2부, 총 4회 공연.",
      en: "BAE JINYOUNG (ex-Wanna One, CIX) brings his Japan fanmeeting into 2027 — four shows across two cities, Osaka and Tokyo."
    },
    priceLabel: { ja: "全席指定 ¥13,000（税込）", ko: "전석 지정 ¥13,000 (세금 포함)", en: "Reserved ¥13,000 (tax incl.)" },
    priceFrom: "¥13,000",
    venues: [HALL_OSAKA, TOKYO_CULTURE],
    dates: [
      { ja: "2027.01.23 (土) — PLUSWIN HALL OSAKA（大阪）", ko: "2027.01.23 (토) — PLUSWIN HALL OSAKA (오사카)", en: "23 Jan 2027 (Sat) — PLUSWIN HALL OSAKA" },
      { ja: "2027.01.30 (土) — TOKYO CULTURE CULTURE（東京）", ko: "2027.01.30 (토) — TOKYO CULTURE CULTURE (도쿄)", en: "30 Jan 2027 (Sat) — TOKYO CULTURE CULTURE" }
    ],
    sessions: [
      { name: { ja: "1/23 (土) 大阪 1部", ko: "1/23 (토) 오사카 1부", en: "23 Jan (Sat) Osaka — Part 1" }, open: "12:00", start: "13:00", price: "¥13,000", seat: { ja: "全席指定", ko: "전석 지정", en: "Reserved seating" }, note: { ja: "税込・1ドリンク別 ¥700", ko: "세금 포함·1드링크 별도 ¥700", en: "Tax incl., 1 drink ¥700 extra" } },
      { name: { ja: "1/23 (土) 大阪 2部", ko: "1/23 (토) 오사카 2부", en: "23 Jan (Sat) Osaka — Part 2" }, open: "17:00", start: "18:00", price: "¥13,000", seat: { ja: "全席指定", ko: "전석 지정", en: "Reserved seating" }, note: { ja: "税込・1ドリンク別 ¥700", ko: "세금 포함·1드링크 별도 ¥700", en: "Tax incl., 1 drink ¥700 extra" } },
      { name: { ja: "1/30 (土) 東京 1部", ko: "1/30 (토) 도쿄 1부", en: "30 Jan (Sat) Tokyo — Part 1" }, open: "12:00", start: "13:00", price: "¥13,000", seat: { ja: "全席指定", ko: "전석 지정", en: "Reserved seating" }, note: { ja: "税込・ワンドリンク別途", ko: "세금 포함·원드링크 별도", en: "Tax incl., 1 drink required separately" } },
      { name: { ja: "1/30 (土) 東京 2部", ko: "1/30 (토) 도쿄 2부", en: "30 Jan (Sat) Tokyo — Part 2" }, open: "17:00", start: "18:00", price: "¥13,000", seat: { ja: "全席指定", ko: "전석 지정", en: "Reserved seating" }, note: { ja: "税込・ワンドリンク別途", ko: "세금 포함·원드링크 별도", en: "Tax incl., 1 drink required separately" } }
    ],
    notes: [
      { ja: "チケットは全席指定・先着販売です。一般発売は 2027.01.07 (木) 11:00〜予定（イープラス）。", ko: "티켓은 전석 지정·선착순 판매입니다. 일반 판매는 2027.01.07 (목) 11:00~ 예정 (이플러스).", en: "Reserved seating, first come. General sale from 7 Jan 2027 (Thu) 11:00 via e+." },
      { ja: "一般発売（日本国内）とインバウンド受付（海外から）は、イープラスのページが分かれています。", ko: "일반 판매(일본 국내)와 인바운드 접수(해외)는 이플러스 페이지가 나뉘어 있습니다.", en: "e+ has separate pages for domestic general sale and for inbound (overseas) booking." },
      { ja: "入場時、別途ドリンク代が必要です。大阪公演は1ドリンク ¥700、東京公演はワンドリンク別途です。", ko: "입장 시 별도 드링크비가 필요합니다. 오사카 공연은 1드링크 ¥700, 도쿄 공연은 원드링크 별도입니다.", en: "A separate drink fee applies at entry: ¥700 for one drink at the Osaka shows; one drink required separately at the Tokyo shows." },
      { ja: "3歳未満は入場不可。", ko: "만 3세 미만 입장 불가.", en: "Children under 3 not admitted." }
    ],
    onSaleNote: { ja: "発売中（イープラス・先着）", ko: "판매 중 (이플러스·선착순)", en: "On sale now (e+, first come)" },
    ticketNote: { ja: "2027.01.07 (木) 11:00 一般発売予定（イープラス・先着）", ko: "2027.01.07 (목) 11:00 일반 판매 예정 (이플러스·선착순)", en: "General sale from 7 Jan 2027 (Thu) 11:00 (e+, first come)" }
  },
];

const PAST = [
  { key: "daehan-2026", artist: "DAEHAN", title: "JAPAN LIVE TOUR 2026", date: "2026.11.17 - 11.28", sort: "2026-11-28", year: "2026", venue: "PLUSWIN HALL VILLEBOA", poster: "assets/img/past/daehan-2026.jpg", url: "https://livepocket.jp/t/jy_w7" },
  { key: "epts-story100", artist: "EPICTRAVELS", aka: ["EPTS"], title: "JAPAN LIVE TOUR 'STORY 100'", date: "2026.08.07 - 11.23", sort: "2026-11-23", year: "2026", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/epts-story100.jpg", url: "https://www.pluswin.net/news-1-1/epts-tour" },
  { key: "frame-the-x-2026", artist: "FRAME THE X", title: "JAPAN LIVE TOUR ~2026 Autumn~", date: "2026.09.16 - 11.01", sort: "2026-11-01", year: "2026", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/frame-the-x-2026.jpg", url: "https://www.framethexjapan.com/post/ftx-202610japanlive" },
  { key: "kik5o-2026", artist: "Kik5o", title: "FAN CONCERT RE:BORN IN OSAKA 2026", date: "2026.11.15", sort: "2026-11-15", year: "2026", venue: "PLUSWIN HALL VILLEBOA", poster: "assets/img/past/kik5o-2026.jpg", url: "https://www.pluswin.net/news-1-1/kik5o-japanlive", detail: "events/kik5o-2026/", videos: 1 },
  { key: "hanse-2026", archive: false, artist: "HANSE", title: "JAPAN LIVE 2026 - Shine Forever", date: "2026.11.24 - 11.26", sort: "2026-11-26", year: "2026", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/hanse-2026.jpg", url: "https://www.pluswin.net/news-1-1/dohanse-japan-event" },
  { key: "ko-taewoon", artist: "KO TAEWOON", title: "1st FANMEETING in JAPAN [New Chapter:LINK]", date: "2026.10.10 - 11.01", sort: "2026-10-10", year: "2026", venue: "OSAKA / TOKYO", poster: "assets/img/past/ko-taewoon.jpg", url: "https://www.pluswin.net/news-1-1/kotaewoon", detail: "events/ko-taewoon/", videos: 1 },
  { key: "bae-jinyoung", artist: "BAE JINYOUNG", title: "JAPAN FANMEETING [Autumn Breeze]", date: "2026.09.11 - 10.04", sort: "2026-09-11", year: "2026", venue: "GOTANDA / OSAKA", poster: "assets/img/past/bae-jinyoung.jpg", url: "https://www.pluswin.net/news-1-1/baejinyoung", detail: "events/bae-jinyoung/", videos: 1 },
  { key: "ehjm", artist: "EHJM", title: "2026 CONCERT IN OSAKA", date: "2026.08.22", sort: "2026-08-22", year: "2026", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/ehjm.jpg", url: "https://www.pluswin.net/news-1-1/ehjm-event", detail: "events/ehjm-2026/", videos: 1 },
  { key: "jeon-woong", artist: "JEON WOONG", title: "JAPAN FANMEETING [WOONG SUMMER NIGHT]", date: "2026.08.01 - 08.02", sort: "2026-08-01", year: "2026", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/jeon-woong.jpg", url: "https://www.pluswin.net/news-1-1/jeonwoong", detail: "events/jeon-woong/", videos: 2 },
  { key: "klovers-2026-summer", series: "klovers", artist: "K-LOVERS FES", title: "2026 SUMMER", date: "2026.08.01", sort: "2026-08-01", year: "2026", venue: "TEMPO HARBOR THEATER", poster: "assets/img/past/klovers-2026-summer.jpg", url: "https://www.pluswin.net/news-1-1/kloversfes2026summer" },
  { key: "yeeun", artist: "YEEUN", title: "JAPAN FANMEETING 'Scent of Memories'", date: "2026.07.24 - 07.25", sort: "2026-07-24", year: "2026", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/yeeun.jpg", url: "https://www.pluswin.net/news-1-1/yeeun", detail: "events/yeeun/", videos: 1 },
  { key: "cho-byeong-kyu", artist: "CHO BYEONG KYU", title: "JAPAN FAN MEETING -Welcome to CAFÉ BK-", date: "2026.07.18 - 07.19", sort: "2026-07-18", year: "2026", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/cho-byeong-kyu.jpg", url: "https://www.pluswin.net/news-1-1/chobyeongkyu-event", detail: "events/cho-byeong-kyu/", videos: 1 },
  { key: "zelo", artist: "ZELO", title: "FANCONCERT [COMIGO:NEXT CHAPTER] in Japan", date: "2026.07.04 - 07.05", sort: "2026-07-04", year: "2026", venue: "TIAT SKY HALL", poster: "assets/img/past/zelo.jpg", url: "https://www.pluswin.net/news-1-1/zelo", detail: "events/zelo/", videos: 1 },
  { key: "epts-story50", artist: "EPICTRAVELS", aka: ["EPTS"], title: "JAPAN LIVE TOUR STORY 100 'Story 50'", date: "2026.06.12", sort: "2026-06-12", year: "2026", venue: "Zepp Osaka Bayside", poster: "assets/img/past/epts-story50.jpg" },
  { key: "wooseung", artist: "WOOSEUNG", title: "1st Fanmeeting in Osaka [MAY BE]", date: "2026.05.08 - 05.10", sort: "2026-05-08", year: "2026", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/wooseung.jpg", url: "https://www.pluswin.net/news-1-1/wooseung", detail: "events/wooseung/", videos: 1 },
  { key: "jinho-dear-you", artist: "JINHO", title: "FAN CONCERT 'Dear. you' in JAPAN", date: "2026.04.25 - 05.02", sort: "2026-04-25", year: "2026", venue: "TOKYO / OSAKA", poster: "assets/img/past/jinho-dear-you.jpg", url: "https://www.pluswin.net/news-1-1/jinho20260405", detail: "events/jinho-dear-you/", videos: 1 },
  { key: "lee-jinsol", artist: "LEE JINSOL", title: "'from. Sagittarius' RELEASE LIVE in JAPAN", date: "2026.04.22 - 04.26", sort: "2026-04-22", year: "2026", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/lee-jinsol.jpg", url: "https://www.pluswin.net/news-1-1/jinsol" },
  { key: "klovers-2026-spring", series: "klovers", artist: "K-LOVERS FES", title: "2026 SPRING", date: "2026.04.18 - 04.19", sort: "2026-04-18", year: "2026", venue: "TEMPO HARBOR THEATER", poster: "assets/img/past/klovers-2026-spring.jpg", url: "https://www.pluswin.net/news-1-1/kloversfes" },
  { key: "eastshine", artist: "EASTSHINE", title: "JAPAN LIVE 2026", date: "2026.04.17 - 05.06", sort: "2026-04-17", year: "2026", venue: "OSAKA / TOKYO", poster: "assets/img/past/eastshine.jpg", url: "https://www.pluswin.net/news-1-1/eastshine-tour" },
  { key: "jung-dae-hyun", artist: "JUNG DAE HYUN", title: "FANMEETING IN JAPAN <BLOOMING>", date: "2026.03.25 - 03.29", sort: "2026-03-25", year: "2026", venue: "OSAKA / TOKYO", poster: "assets/img/past/jung-dae-hyun.jpg", url: "https://www.pluswin.net/news-1-1/daehyun" },
  { key: "kik", artist: "KIK", title: "Asia Tour 2026", date: "2026.03.12 - 03.15", sort: "2026-03-12", year: "2026", venue: "OSAKA / TOKYO", poster: "assets/img/past/kik.jpg", url: "https://www.pluswin.net/news-1-1/wooseok-live", detail: "events/kik/", videos: 1 },
  { key: "jinho-winter-bloom", artist: "JINHO", title: "FAN-CON 'WINTER BLOOM' IN JAPAN", date: "2026.01.22 - 01.27", sort: "2026-01-22", year: "2026", venue: "TOKYO / OSAKA", poster: "assets/img/past/jinho-winter-bloom.jpg", url: "https://www.pluswin.net/news-1-1/jinho", detail: "events/jinho-winter-bloom/", videos: 1 },
  { key: "klovers-2026-newyear", series: "klovers", artist: "K-LOVERS FES", title: "Vol.24 2026 NEW YEAR", date: "2026.01.11", sort: "2026-01-11", year: "2026", venue: "Namba Hatch", poster: "assets/img/past/klovers-2026-newyear.jpg" },
  { key: "hanse-winter", artist: "HANSE", title: "JAPAN LIVE 2025 WINTER", date: "2025.12.16 - 12.26", sort: "2025-12-16", year: "2025", venue: "PLUSWIN HALL OSAKA / VILLEBOA", poster: "assets/img/past/hanse-winter.jpg", url: "https://www.pluswin.net/news-1-1/hanse-japanlive" },
  { key: "hayeon", artist: "HAYEON", title: "The First Bloom in Osaka 2025", date: "2025.12.12 - 12.21", sort: "2025-12-12", year: "2025", venue: "PLUSWIN HALL OSAKA / VILLEBOA", poster: "assets/img/past/hayeon.jpg", url: "https://www.pluswin.net/news-1-1/hayeon-japanlive", detail: "events/hayeon/", videos: 1 },
  { key: "lim-seul-ong", artist: "LIM SEUL-ONG", title: "SOLO Fan Concert 'ONGBOARDING'", date: "2025.12.01 - 12.06", sort: "2025-12-01", year: "2025", venue: "TOKYO / OSAKA", poster: "assets/img/past/lim-seul-ong.jpg", url: "https://www.pluswin.net/news-1-1/ongboarding", detail: "events/lim-seul-ong/", videos: 1 },
  { key: "xin", artist: "X:IN", title: "JAPAN 1st SHOWCASE 2025 'READY X:IN'", date: "2025.10.25 - 10.29", sort: "2025-10-25", year: "2025", venue: "TOKYO / OSAKA", poster: "assets/img/past/xin.jpg", url: "https://www.pluswin.net/news-1-1/xin-event" },
  { key: "everglow", artist: "EVERGLOW", title: "ASIA FANMEETING TOUR: 4EVERGLOW IN OSAKA", date: "2025.10.21 - 10.22", sort: "2025-10-21", year: "2025", venue: "BIGCAT / PLUSWIN HALL OSAKA", poster: "assets/img/past/everglow.jpg", url: "https://www.pluswin.net/news-1-1/everglow-osaka2025", detail: "events/everglow/", videos: 1 },
  { key: "2face-tour", artist: "2FACE", title: "LIVE TOUR 2025 ~LOVE TONIGHT~", date: "2025.09.14 - 09.15", sort: "2025-09-14", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/2face-tour.jpg", url: "https://www.pluswin.net/news-1-1/2face-202504" },
  { key: "unicode-aing", artist: "UNICODE", title: "LIVE TOUR 2025 'Aing'", date: "2025.09.07 - 09.26", sort: "2025-09-07", year: "2025", venue: "OSAKA", poster: "assets/img/past/unicode-aing.jpg", url: "https://www.pluswin.net/news-1-1/unicode-event" },
  { key: "crazangel", artist: "CRAZANGEL", title: "JAPAN PRE-DEBUT SHOWCASE", date: "2025.08.30", sort: "2025-08-30", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/crazangel.jpg", url: "https://www.pluswin.net/news-1-1/2025-crazangel-japanlive" },
  { key: "kik5o-2025", artist: "Kik5o", title: "SUMMER LIVE in OSAKA 2025", date: "2025.07.22", sort: "2025-07-22", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/kik5o-2025.jpg", url: "https://www.pluswin.net/news-1-1/2025-kik5o-japanlive", detail: "events/kik5o-2025/", videos: 1 },
  { key: "ken-tokyo", artist: "KEN", title: "MEET&GREET in TOKYO", date: "2025.07.19 - 07.20", sort: "2025-07-19", year: "2025", venue: "TIAT SKY HALL", poster: "assets/img/past/ken-tokyo.jpg", url: "https://www.pluswin.net/news-1-1/ken2025", detail: "events/ken-tokyo/", videos: 1 },
  { key: "han", artist: "HAN", title: "SOLO LIVE in OSAKA", date: "2025.07.13 - 07.20", sort: "2025-07-13", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/han.jpg", url: "https://www.pluswin.net/news-1-1/han-live", detail: "events/han/", videos: 1 },
  { key: "epts-ookini", artist: "EPICTRAVELS", aka: ["EPTS"], title: "SPECIAL LIVE & FANMEETING 'OOKINI'", date: "2025.06.29 - 06.30", sort: "2025-06-29", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/epts-ookini.jpg", url: "https://www.pluswin.net/news-1-1/2025-epts-ookini", detail: "events/epts-ookini/", videos: 1 },
  { key: "choi-sung-yun", artist: "CHOI SUNG YUN", title: "FAN MEETING 'ALL about Yun'", date: "2025.06.21 - 07.06", sort: "2025-06-21", year: "2025", venue: "OSAKA / TOKYO", poster: "assets/img/past/choi-sung-yun.jpg", url: "https://www.pluswin.net/news-1-1/choisungyun-the1stfanmeeting" },
  { key: "klovers-2025", series: "klovers", artist: "K-LOVERS FES", title: "Vol.22 / 23 2025", date: "2025.05.20 / 08.28", sort: "2025-05-20", year: "2025", venue: "Namba Hatch", poster: "assets/img/past/klovers-2025.jpg", url: "https://www.pluswin.net/news-1-1/kloversfes2025spring", detail: "events/klovers-2025/", videos: 15 },
  { key: "high4", artist: "HIGH4", title: "'HIGH4 WAVE' JAPAN LIVE", date: "2025.01.09 / 04.11 - 13", sort: "2025-01-09", year: "2025", venue: "OSAKA / TOKYO", poster: "assets/img/past/high4.jpg", url: "https://www.pluswin.net/news-1-1/%22high4-waev%22--japan-live-osaka" },
  { key: "jung-seungwon", artist: "JUNG SEUNGWON", title: "KR TRAIN FOR OSAKA BALLAD LINE VOL.4", date: "2025.03.29 - 03.30", sort: "2025-03-29", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/jung-seungwon.jpg", url: "https://www.pluswin.net/news-1-1/jung-seungwon202503", detail: "events/jung-seungwon/", videos: 1 },
  { key: "2face-showcase", artist: "2FACE", title: "SHOWCASE OSAKA", date: "2025.02.24", sort: "2025-02-24", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/2face-showcase.jpg", url: "https://www.pluswin.net/news-1-1/2face-live" },
  { key: "sion", artist: "SION", title: "OUT OF THE BOX SION IN JAPAN", date: "2025.02.23", sort: "2025-02-23", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/sion.jpg", url: "https://www.pluswin.net/news-1-1/sion-in-japanlive" },
  { key: "zior-park", artist: "ZIOR PARK", title: "REST IN PEACE ZIOR PARK IN JAPAN", date: "2025.02.22", sort: "2025-02-22", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/zior-park.jpg", url: "https://www.pluswin.net/news-1-1/rest-in-peace-zior-park-in-japan" },
  { key: "lim-youngmin-valentine", artist: "LIM YOUNGMIN", title: "Valentine Concert in OSAKA 2025", date: "2025.02.15", sort: "2025-02-15", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/lim-youngmin-valentine.jpg", url: "https://www.pluswin.net/news-1-1/limyoungmin-osaka202502" },
  { key: "bumjin", artist: "BUMJIN", title: "BUMJIN-STATION", date: "2025.01.11", sort: "2025-01-11", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/bumjin.jpg", url: "https://www.pluswin.net/news-1-1/bumjin-station-" },
  { key: "unicode-together", artist: "UNICODE", title: "LIVE TOUR TOGETHER UNICODE! 2024-2025", date: "2025.01.04 - 02.09", sort: "2025-01-04", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/unicode-together.jpg", url: "https://www.pluswin.net/news-1-1/unicode-live-tour--together-unicod812024-2025" },
  { key: "choi-seon", artist: "CHOI SEON", title: "JAPAN LIVE 2024", date: "2024.11.02 - 11.23", sort: "2024-11-02", year: "2024", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/choi-seon.jpg", url: "https://www.pluswin.net/news-1-1/choi-seon-japan-live-2024" },
  { key: "kr-train-vol1", artist: "KR TRAIN", title: "FOR OSAKA HIPHOP STATION vol.1", date: "2024.11.15 - 11.17", sort: "2024-11-15", year: "2024", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/kr-train-vol1.jpg", url: "https://www.pluswin.net/news-1-1/kr-train--for-osaka-hiphop-station-vol.1-" },
  { key: "friends", artist: "FRIENDS Vol.1", title: "Presented by WOOSEOK", date: "2024.10.22", sort: "2024-10-22", year: "2024", venue: "KT Zepp Yokohama", poster: "assets/img/past/friends.jpg", url: "https://www.pluswin.net/news-1-1/friends-vol%EF%BD%A51-presented-by-wooseok", detail: "events/friends/", videos: 1 },
  { key: "lee-seong-jong", artist: "LEE SEONG JONG", title: "ASIA TOUR IN OSAKA", date: "2024.09.21 - 09.22", sort: "2024-09-21", year: "2024", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/lee-seong-jong.jpg", url: "https://www.pluswin.net/news-1-1/2024-lee-seong-jong-asia-tour-in-osaka" },
  { key: "klovers-2024-summer", series: "klovers", artist: "K-LOVERS FES", title: "Vol.21 2024 SUMMER", date: "2024.07.26", sort: "2024-07-26", year: "2024", venue: "Namba Hatch", poster: "assets/img/past/klovers-2024-summer.jpg", url: "https://www.pluswin.net/news-1-1/k-lovers-fes-2024-summer-%E9%96%8B%E5%82%AC%EF%BC%81" },
  { key: "klovers-2024-spring", series: "klovers", artist: "K-LOVERS FES", title: "Vol.20 2024 SPRING", date: "2024.03.22", sort: "2024-03-22", year: "2024", venue: "Namba Hatch", poster: "assets/img/past/klovers-2024-spring.jpg", url: "https://www.pluswin.net/news-1-1/k-lovers-fes-2024-spring" },
  { key: "lim-youngmin-hanami", artist: "LIM YOUNGMIN", title: "花見ん会 -OSAKA", date: "2024.03.21 - 03.23", sort: "2024-03-21", year: "2024", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/lim-youngmin-hanami.jpg", url: "https://www.pluswin.net/news-1-1/lim-youngmin-%E3%81%8A%E8%8A%B1%E8%A6%8B%E3%82%93%E4%BC%9A-osaka-%E9%96%8B%E5%82%AC!" },
  { key: "wooseok-bulmung", artist: "WOOSEOK", title: "2024 JAPAN FAN MEETING 'BULMUNG'", date: "2024.03.01 - 03.15", sort: "2024-03-01", year: "2024", venue: "OSAKA / TOKYO", poster: "assets/img/past/wooseok-bulmung.jpg", url: "https://www.pluswin.net/news-1-1/wooseok%E3%80%88%E3%82%A6%E3%82%BD%E3%82%AF%E3%80%89-2024-japan-fan-meeting-%E2%80%9Cbulmung%E2%80%9D%E9%96%8B%E5%82%AC!", detail: "events/wooseok-bulmung/", videos: 1 },
  { key: "go-wooseok", artist: "WOOSEOK", title: "Go WOOSEOK in JAPAN 2024", date: "2024.06.22 - 08.11", sort: "2024-06-22", year: "2024", venue: "OSAKA / TOKYO", poster: "assets/img/past/go-wooseok.jpg", url: "https://www.pluswin.net/news-1-1/go-wooseok-in-japan-%E5%A4%A7%E9%98%AA%E5%85%AC%E6%BC%94%E3%81%8C%E6%B1%BA%E5%AE%9A%EF%BC%81" },
  { key: "lee-youngji", artist: "LEE YOUNGJI", title: "1st ASIA TOUR 'THE MAIN CHARACTER' -TOKYO", date: "2024.01.30", sort: "2024-01-30", year: "2024", venue: "TOYOSU PIT", poster: "assets/img/past/lee-youngji.jpg", url: "https://www.pluswin.net/news-1-1/lee-youngji-%E3%80%88%E3%82%A4%EF%BD%A5%E3%83%A8%E3%83%B3%E3%82%B8%E3%80%891st-asia-tour-%22the-main-character%22-tokyo-%E9%96%8B%E5%82%AC!" },
  { key: "lim-youngmin-xmas", artist: "LIM YOUNGMIN", title: "BIRTHDAY & CHRISTMAS FAN CONCERT", date: "2023.12.25 - 12.26", sort: "2023-12-25", year: "2023", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/lim-youngmin-xmas.jpg", url: "https://www.pluswin.net/news-1-1/lim-youngmin--birthday-%EF%BC%86-christmas---fan-concert-%E9%96%8B%E5%82%AC!" },
  { key: "choi-seon-fm-2024", artist: "CHOI SEON", title: "1st JAPAN FANMEETING", date: "2024.10.12 - 10.13", sort: "2024-10-12", year: "2024", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/choi-seon-fm-2024.jpg", detail: "events/choi-seon-fm-2024/", videos: 2 },
  { key: "ehyuk-2025", artist: "E.HYUK", title: "JAPAN LIVE 2025", date: "2025.04.19 - 04.20", sort: "2025-04-19", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/ehyuk-2025.jpg" },
  { key: "kwon-shokudo-2024", artist: "buzz K × SPYSHE", title: "舞台「クォン家食堂」", titleL: { ko: "연극「クォン家食堂」", en: "Stage play「クォン家食堂」" }, date: "2024.02.22 - 02.23", sort: "2024-02-22", year: "2024", venue: "HEP HALL (UMEDA)", poster: "assets/img/past/kwon-shokudo-2024.jpg" },
  { key: "oshimem-2021", artist: "OSHIMEM LOVER BOYS", title: "推しメンラバーボーイズ", date: "2021.12.09", sort: "2021-12-09", year: "2021", venue: "TOYOSU PIT", poster: "assets/img/past/oshimem-2021.jpg" },
  { key: "sunnyhill-2020", artist: "Sunny Hill", title: "FIRST JAPAN LIVE 2020", date: "2020.01.17", sort: "2020-01-17", year: "2020", venue: "PLUSWIN HALL MINAMIHORIE", poster: "assets/img/past/sunnyhill-2020.jpg" },
  { key: "junggigo-2019", artist: "JUNGGIGO", title: "Beginning of story", date: "2019.03.28 - 04.07", sort: "2019-03-28", year: "2019", venue: "TOKYO / OSAKA", poster: "assets/img/past/junggigo-2019.jpg" },
  { key: "romeo-xmas", artist: "ROMEO", title: "2018 LIVE -Christmas Time!-", date: "2018.12.07 - 12.16", sort: "2018-12-07", year: "2018", venue: "TOKYO / OSAKA", poster: "assets/img/past/romeo-xmas.jpg" },
  { key: "romeo-hanabi", artist: "ROMEO", title: "JAPAN 2nd Single Release Tour「花火」", date: "2018.11.03 - 11.14", sort: "2018-11-03", year: "2018", venue: "OSAKA / TOKYO", poster: "assets/img/past/romeo-hanabi.jpg" },
  { key: "kim-donghan-2018", artist: "KIM DONGHAN", title: "1st SHOWCASE & JAPAN FANMEETING", date: "2018.08.08 - 08.12", sort: "2018-08-08", year: "2018", venue: "NAGOYA / OSAKA", poster: "assets/img/past/kim-donghan-2018.jpg" },
  { key: "xeno-t-2018", artist: "XENO-T", title: "LIVE & FANMEETING ~Where you are~", date: "2018.09.28 - 10.07", sort: "2018-09-28", year: "2018", venue: "TOKYO / OSAKA", poster: "assets/img/past/xeno-t-2018.jpg" },
  { key: "the-hidden-2018", artist: "THE HIDDEN", title: "JAPAN LIVE 2018 IN OSAKA", date: "2018.03.21 - 04.01", sort: "2018-03-21", year: "2018", venue: "VEDETTE BOITE encore", poster: "assets/img/past/the-hidden-2018.jpg" },
  { key: "klovers-2023-vol19", series: "klovers", artist: "K-LOVERS FES", title: "Vol.19 2023 AUTUMN", date: "2023.11.14", sort: "2023-11-14", year: "2023", venue: "Namba Hatch", poster: "assets/img/klovers/2023-vol19.jpg" },
  { key: "klovers-2023-vol18", series: "klovers", artist: "K-LOVERS FES", title: "Vol.18 2023 SUMMER", date: "2023.08.24", sort: "2023-08-24", year: "2023", venue: "Namba Hatch", poster: "assets/img/klovers/2023-vol18.jpg" },
  { key: "klovers-2022-vol15", series: "klovers", artist: "K-LOVERS FES", title: "Vol.15 2022 AUTUMN", date: "2022.10.27", sort: "2022-10-27", year: "2022", venue: "Namba Hatch", poster: "assets/img/klovers/2022-vol15.jpg" },
  { key: "klovers-2022-vol14", series: "klovers", artist: "K-LOVERS FES", title: "Vol.14 2022 SUMMER", date: "2022.08.25", sort: "2022-08-25", year: "2022", venue: "Namba Hatch", poster: "assets/img/klovers/2022-vol14.jpg" },
  { key: "klovers-2022-vol13", series: "klovers", artist: "K-LOVERS FES", title: "Vol.13 2022 SUMMER", date: "2022.07.22", sort: "2022-07-22", year: "2022", venue: "Namba Hatch", poster: "assets/img/klovers/2022-vol13.jpg" },
  { key: "klovers-2019-vol10", series: "klovers", artist: "K-LOVERS FES", title: "Vol.10 2019", date: "2019.11.08", sort: "2019-11-08", year: "2019", venue: "Zepp Nagoya", poster: "assets/img/klovers/2019-vol10.jpg" },
  { key: "klovers-2019-vol9", series: "klovers", artist: "K-LOVERS FES", title: "Vol.9 2019", date: "2019.10.02", sort: "2019-10-02", year: "2019", venue: "Mynavi BLITZ Akasaka", poster: "assets/img/klovers/2019-vol9.jpg" },
  { key: "klovers-2019-vol8", series: "klovers", artist: "K-LOVERS FES", title: "Vol.8 2019", date: "2019.08.21", sort: "2019-08-21", year: "2019", venue: "Zepp Namba", poster: "assets/img/klovers/2019-vol8.jpg" },
  { key: "klovers-2019-vol7", series: "klovers", artist: "K-LOVERS FES", title: "Vol.7 2019", date: "2019.07.02", sort: "2019-07-02", year: "2019", venue: "Zepp Nagoya", poster: "assets/img/klovers/2019-vol7.jpg" },
  { key: "klovers-2019-vol6", series: "klovers", artist: "K-LOVERS FES", title: "Vol.6 PREMIUM", date: "2019.05.21", sort: "2019-05-21", year: "2019", venue: "Mynavi BLITZ Akasaka", poster: "assets/img/klovers/2019-vol6.jpg" },
  { key: "klovers-2019-vol5", series: "klovers", artist: "K-LOVERS FES", title: "Vol.5 2019", date: "2019.04.26", sort: "2019-04-26", year: "2019", venue: "Zepp Namba", poster: "assets/img/klovers/2019-vol5.jpg" },
  { key: "klovers-2019-vol4", series: "klovers", artist: "K-LOVERS FES", title: "Vol.4 2019", date: "2019.03.05", sort: "2019-03-05", year: "2019", venue: "Mynavi BLITZ Akasaka", poster: "assets/img/klovers/2019-vol4.jpg" },
  { key: "klovers-2019-vol3", series: "klovers", artist: "K-LOVERS FES", title: "Vol.3 2019", date: "2019.01.22", sort: "2019-01-22", year: "2019", venue: "Zepp Nagoya", poster: "assets/img/klovers/2019-vol3.jpg" },
  { key: "klovers-2018-vol2", series: "klovers", artist: "K-LOVERS FES", title: "Vol.2 2018", date: "2018.10.30", sort: "2018-10-30", year: "2018", venue: "Zepp Namba", poster: "assets/img/klovers/2018-vol2.jpg" },
  { key: "klovers-2018-vol1", series: "klovers", artist: "K-LOVERS FES", title: "2018", date: "2018.03.22", sort: "2018-03-22", year: "2018", venue: "Namba Hatch", poster: "assets/img/klovers/2018-vol1.jpg", detail: "events/klovers-2018-vol1/", videos: 3 },
  { key: "kim-kwon-2026", artist: "KIM KWON", title: "TOKYO TAKE 2", date: "2026.11.21", sort: "2026-11-21", year: "2026", venue: "GE theater HARAJUKU", poster: "assets/img/past/kim-kwon-2026.jpg", detail: "events/kim-kwon-2026/", videos: 1 },
  { key: "riri-2025", artist: "RiRi", title: "FANMEETING IN OSAKA READY!", date: "2025.12.27 - 12.28", sort: "2025-12-27", year: "2025", venue: "OSAKA", poster: "assets/img/past/riri-2025.jpg", detail: "events/riri-2025/", videos: 1 },
  { key: "3way-2024", artist: "3WAY", title: "F1RST '3WAY PROJECT' in JAPAN", date: "2024.03.23", sort: "2024-03-23", year: "2024", venue: "PLUSWIN HALL MINAMIHORIE", poster: "assets/img/past/3way-2024.jpg" },
  { key: "eastshine-2025", artist: "EASTSHINE", title: "2025 SPECIAL LIVE OSAKA", date: "2025.08.29 - 09.07", sort: "2025-08-29", year: "2025", venue: "PLUSWIN HALL VILLEBOA / MINAMIHORIE", poster: "assets/img/past/eastshine-2025.jpg" },
  /* 2026-12-24: archive audit additions — 15 shows with a verified official poster */
  { key: "klovers-2020-vol11", series: "klovers", artist: "K-LOVERS FES", title: "Vol.11 2020", date: "2020.02.18", sort: "2020-02-18", year: "2020", venue: "Namba Hatch", poster: "assets/img/past/klovers-2020-vol11.jpg", detail: "events/klovers-2020-vol11/", videos: 9 },
  { key: "klovers-2022-vol12", series: "klovers", artist: "K-LOVERS FES", title: "Vol.12 2022", date: "2022.05.26", sort: "2022-05-26", year: "2022", venue: "Namba Hatch", poster: "assets/img/past/klovers-2022-vol12.jpg" },
  { key: "lim-youngmin-2023-fm", artist: "LIM YOUNGMIN", title: "2023 FAN MEETING & FAN CONCERT in JAPAN", date: "2023.11.11 - 11.12", sort: "2023-11-11", year: "2023", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/lim-youngmin-2023-fm.jpg", detail: "events/lim-youngmin-2023-fm/", videos: 1 },
  { key: "byunghun-2023", artist: "BYUNGHUN", title: "2023 BYUNGHUN FAN MEETING in JAPAN", date: "2023.12.09 - 12.10", sort: "2023-12-09", year: "2023", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/byunghun-2023.jpg", detail: "events/byunghun-2023/", videos: 1 },
  { key: "flix-2025-04", artist: "FLIX (FL1X)", title: "FL1X OSAKA LIVE", date: "2025.04.26 - 04.27", sort: "2025-04-26", year: "2025", venue: "PLUSWIN HALL VILLEBOA", poster: "assets/img/past/flix-2025-04.jpg" },
  { key: "greatguys-2020", artist: "GREATGUYS", title: "LIVE TOUR 2020 OSAKA×NAGOYA", date: "2020.02.20 - 03.04", sort: "2020-02-20", year: "2020", venue: "PLUSWIN HALL OSAKA / NAGOYA", poster: "assets/img/past/greatguys-2020.jpg" },
  { key: "kr-train-tokyo-vol1", artist: "BUMJIN", aka: ["KR TRAIN"], title: "KR TRAIN FOR TOKYO BALLAD STATION VOL.1", date: "2024.11.04", sort: "2024-11-04", year: "2024", venue: "PLUSWIN HALL ROPPONGI", poster: "assets/img/past/kr-train-tokyo-vol1.jpg", detail: "events/kr-train-tokyo-vol1/", videos: 1 },
  { key: "moonheeok-2024", artist: "MOON HEE OK", title: "JAPAN LIVE 2024", date: "2024.08.19 - 09.18", sort: "2024-08-19", year: "2024", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/moonheeok-2024.jpg" },
  { key: "ken-2025-osaka", artist: "KEN", title: "2025 KEN MEET&GREET in Osaka", date: "2025.04.26 - 04.27", sort: "2025-04-26", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/ken-2025-osaka.jpg", detail: "events/ken-2025-osaka/", videos: 1 },
  { key: "hanse-2025-may", artist: "HANSE", aka: ["DOHANSE"], title: "2025 DOHANSE FAN EVENT in JAPAN", date: "2025.05.24 - 05.25", sort: "2025-05-24", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/hanse-2025-may.jpg" },
  { key: "hanse-2025-june", artist: "HANSE", title: "2025 HANSE LIVE in JAPAN", date: "2025.06.28 - 06.29", sort: "2025-06-28", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/hanse-2025-june.jpg" },
  { key: "wooseok-2025-hibana", artist: "WOOSEOK", title: "WOOSEOK LIVE CONCERT 2025 '火(花)'", date: "2025.04.05 - 04.06", sort: "2025-04-05", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/wooseok-2025-hibana.jpg" },
  { key: "eastshine-2025-dec", artist: "EASTSHINE", title: "EASTSHINE LIVE in OSAKA 2025 December", date: "2025.12.20 - 12.30", sort: "2025-12-20", year: "2025", venue: "PLUSWIN HALL MINAMIHORIE / VILLEBOA", poster: "assets/img/past/eastshine-2025-dec.jpg", detail: "events/eastshine-2025-dec/", videos: 1 },
  { key: "daehyun-2025-dear-my-daby", artist: "JUNG DAE HYUN", title: "2025 FANMEETING 〈Dear My Daby〉", date: "2025.11.07 - 12.16", sort: "2025-11-07", year: "2025", venue: "PLUSWIN HALL OSAKA / TIAT SKY HALL", poster: "assets/img/past/daehyun-2025-dear-my-daby.jpg" },
  { key: "woosik-2018", artist: "WOOSIK", title: "WOOSIK 4th LIVE&FANMEETING in TOKYO & OSAKA", date: "2018.12.01 - 12.02", sort: "2018-12-01", year: "2018", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/woosik-2018.jpg" },
  /* 2026-12-25: archive round 3 — curated 17 (high-confidence) audit: 8 individual shows + 3 series with a verified official poster/key visual */
  { key: "yuseong-2019-fm", artist: "YUSEONG", title: "1st Fan Meeting in Tokyo", date: "2019.06.15 - 06.16", sort: "2019-06-15", year: "2019", venue: "PLUSWIN HALL ROPPONGI", poster: "assets/img/past/yuseong-2019-fm.jpg" },
  { key: "jade-2020-online", artist: "Jade", title: "2nd ONLINE LIVE 2020「Merry Christmas To You」", date: "2020.12.19", sort: "2020-12-19", year: "2020", venue: "YouTube LIVE (PLUSWIN HALL ROPPONGI)", poster: "assets/img/past/jade-2020-online.jpg", url: "https://www.atpress.ne.jp/news/236158" },
  { key: "elast-2023-osaka", artist: "E'LAST", title: "JAPAN LIVE CONCERT 2023 [to NEVERLAND] + FANMEETING「Together」", date: "2023.11.17 - 11.19", sort: "2023-11-17", year: "2023", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/elast-2023-osaka.jpg" },
  { key: "elast-2024-tour", artist: "E'LAST", title: "2024 1st LIVE TOUR in JAPAN", date: "2024.01.27 - 02.04", sort: "2024-01-27", year: "2024", venue: "TOKYO / PLUSWIN HALL OSAKA", poster: "assets/img/past/elast-2024-tour.jpg" },
  { key: "crazangel-2025-tokyo", artist: "CRAZANGEL", title: "1ST TOKYO FANMEETING \"With CrazAngel\"", date: "2025.10.29 - 10.30", sort: "2025-10-29", year: "2025", venue: "W:IKE329 (IKEBUKURO)", poster: "assets/img/past/crazangel-2025-tokyo.jpg", url: "https://www.atpress.ne.jp/news/547034" },
  { key: "wooseok-2025-tokyo", artist: "WOOSEOK", title: "LIVE CONCERT 2025 火(花) 東京公演", titleL: { ko: "LIVE CONCERT 2025 火(花) 도쿄 공연", en: "LIVE CONCERT 2025 火(花) Tokyo" }, date: "2025.08.10 - 08.11", sort: "2025-08-10", year: "2025", venue: "ADRIFT SHIMOKITAZAWA", poster: "assets/img/past/wooseok-2025-tokyo.jpg", url: "https://prtimes.jp/main/html/rd/p/000000003.000058279.html" },
  { key: "i1it-2025-onevoice", artist: "I1IT", title: "4th SINGLE「One Voice」Release Live", date: "2025.05.30 - 05.31", sort: "2025-05-30", year: "2025", venue: "PLUSWIN HALL OSAKA", poster: "assets/img/past/i1it-2025-onevoice.jpg", url: "https://www.atpress.ne.jp/news/438191" },
  { key: "i1it-2026-namba", artist: "I1IT", title: "LIVE TOUR 2025-2026「I WANT 1T」なんばHatch ワンマンライブ", titleL: { ko: "LIVE TOUR 2025-2026「I WANT 1T」난바 Hatch 원맨 라이브", en: "LIVE TOUR 2025-2026 \"I WANT 1T\" Namba Hatch Solo Live" }, date: "2026.08.28", sort: "2026-08-28", year: "2026", venue: "Namba Hatch", poster: "assets/img/past/i1it-2026-namba.jpg", url: "https://www.atpress.ne.jp/news/551722" },
  { key: "series-giam", artist: "G.IAM", title: "JAPAN LIVE SERIES 2019–2020", date: "2019.05 - 2020.03", sort: "2020-03-29", year: "2020", venue: "OSAKA / TOKYO / NAGOYA", poster: "assets/img/past/series-giam.jpg" },
  { key: "series-react-daehan", artist: "REACT / DAEHAN", title: "JAPAN LIVE TOUR SERIES 2022–2024", date: "2022.02 - 2024.07", sort: "2024-07-31", year: "2024", venue: "PLUSWIN HALL OSAKA / ROPPONGI / VILLEBOA", poster: "assets/img/past/series-react-daehan.jpg" },
  { key: "series-buzzk", artist: "buzz K", title: "LIVE TOUR SERIES 2020–2025", date: "2020.12 - 2025.09", sort: "2025-09-15", year: "2025", venue: "PLUSWIN HALL OSAKA / VILLEBOA / BIGCAT / TOYOSU PIT", poster: "assets/img/past/series-buzzk.jpg" },
];

/* ---------- media / press coverage (home #press) ----------
   Articles that feature PLUSWIN, grouped by artist on the home page.
   PRESSNOW and ツナググ ask that the official site introduces the article
   and links back to it, so those URLs must stay in this list.
   The home page shows artists in the order of PRESS_ARTISTS (below). */
const PRESS_ARTISTS = ["EHJM", "HANSE", "KEN", "HYUK", "DAEHAN", "ERU", "JINHO", "FRAME THE X"];

const PRESS = [
  /* ---------- EHJM ---------- */
  {
    id: "ehjm-tsunagugu-2026-12-23",
    artist: "EHJM",
    showEnd: "2027-02-14",
    date: "2026-12-23",
    dateLabel: "2026.12.23",
    source: "ツナググ プレスリリース",
    url: "https://press.portal-th.com/archives/55594",
    title: {
      ja: "E.HYUK × JUNGMO「EHJM」、2027年2月バレンタイン大阪公演開催決定！4人編成フルバンドで贈る『2027 EHJM VALENTINE LIVE IN OSAKA 〜Sweet & Bitter〜』",
      ko: "E.HYUK × JUNGMO 「EHJM」, 2027년 2월 발렌타인 오사카 공연 개최 결정! 4인 편성 풀밴드가 전하는 『2027 EHJM VALENTINE LIVE IN OSAKA 〜Sweet & Bitter〜』",
      en: "E.HYUK × JUNGMO's EHJM Announce a Valentine Show in Osaka for February 2027 with a Four-Piece Full Band"
    },
    desc: {
      ja: "無料プレスリリース配信サイト「ツナググ」に、プラスウイン株式会社のリリースとして掲載。2027年2月13日(土)・14日(日)に PLUSWIN HALL OSAKA で開催します。",
      ko: "무료 보도자료 배포 사이트 「쓰나구구」에 플러스윈 주식회사의 릴리스로 게재. 2027년 2월 13일(토)·14일(일) PLUSWIN HALL OSAKA에서 개최합니다.",
      en: "Posted on free press-release site Tsunagugu as a PLUSWIN release. The shows take place at PLUSWIN HALL OSAKA on 13–14 February 2027."
    }
  },
  {
    id: "ehjm-pressnow-2026-12-19",
    artist: "EHJM",
    showEnd: "2027-02-14",
    date: "2026-12-19",
    dateLabel: "2026.12.19",
    source: "PRESSNOW プレスリリース",
    url: "https://pressnow.jp/2026/12/19/pluswin-2/",
    title: {
      ja: "EHJM、2027年2月バレンタイン大阪公演開催決定！4人編成フルバンドで贈る『Sweet & Bitter』",
      ko: "EHJM, 2027년 2월 발렌타인 오사카 공연 개최 결정! 4인 편성 풀밴드가 전하는 『Sweet & Bitter』",
      en: "EHJM to Bring a Valentine Show to Osaka in February 2027 — 'Sweet & Bitter' with a Four-Piece Full Band"
    },
    desc: {
      ja: "E.HYUK × JUNGMO の EHJM が、2027年2月13日(土)・14日(日)に PLUSWIN HALL OSAKA でバレンタイン公演を開催。4人編成フルバンドでお届けします。",
      ko: "E.HYUK × JUNGMO의 EHJM이 2027년 2월 13일(토)·14일(일) PLUSWIN HALL OSAKA에서 발렌타인 공연을 개최합니다. 4인 편성 풀밴드로 선보입니다.",
      en: "E.HYUK × JUNGMO's EHJM bring their Valentine show to PLUSWIN HALL OSAKA on 13–14 February 2027, performed with a four-piece full band."
    }
  },
  {
    id: "ehjm-korepo-2026-12-19",
    artist: "EHJM",
    showEnd: "2027-02-14",
    date: "2026-12-19",
    dateLabel: "2026.12.19",
    source: "Korepo",
    url: "https://korepo.com/archives/1743948",
    title: {
      ja: "EHJM（E.HYUK × JUNGMO）2027年2月13日・14日 大阪公演『2027 EHJM VALENTINE LIVE IN OSAKA 〜Sweet & Bitter〜』開催決定",
      ko: "EHJM(E.HYUK × JUNGMO) 2027년 2월 13일·14일 오사카 공연 『2027 EHJM VALENTINE LIVE IN OSAKA 〜Sweet & Bitter〜』 개최 결정",
      en: "EHJM (E.HYUK × JUNGMO) to Play Osaka on 13–14 February 2027 — '2027 EHJM VALENTINE LIVE IN OSAKA 〜Sweet & Bitter〜'"
    },
    desc: {
      ja: "K-POP・韓国エンタメニュースのKorepoに、プラスウイン主催のバレンタイン公演の記事が掲載。4人編成フルバンドでお届けします。",
      ko: "K-POP·한국 엔터테인먼트 뉴스 사이트 Korepo에 플러스윈 주최 발렌타인 공연 기사가 게재되었습니다. 4인 편성 풀밴드로 선보입니다.",
      en: "Korean entertainment news site Korepo covered PLUSWIN's Valentine show, performed with a four-piece full band."
    }
  },
  {
    id: "ehjm-prerele-2026-12-18",
    artist: "EHJM",
    showEnd: "2027-02-14",
    date: "2026-12-18",
    dateLabel: "2026.12.18",
    source: "ぷれりり プレスリリース",
    url: "https://www.prerele.com/releases/detail/55797",
    title: {
      ja: "E.HYUK × JUNGMO「EHJM」、2027年2月バレンタイン大阪公演開催決定！4人編成フルバンドで贈る『2027 EHJM VALENTINE LIVE IN OSAKA 〜Sweet & Bitter〜』",
      ko: "E.HYUK × JUNGMO 「EHJM」, 2027년 2월 발렌타인 오사카 공연 개최 결정! 4인 편성 풀밴드가 전하는 『2027 EHJM VALENTINE LIVE IN OSAKA 〜Sweet & Bitter〜』",
      en: "E.HYUK × JUNGMO's EHJM Announce a Valentine Show in Osaka for February 2027 with a Four-Piece Full Band"
    },
    desc: {
      ja: "無料プレスリリース配信サイト「ぷれりり」に、プラスウイン株式会社のリリースとして掲載。チケットは12月21日18時より先着販売。",
      ko: "무료 보도자료 배포 사이트 「푸레리리」에 플러스윈 주식회사의 릴리스로 게재. 티켓은 12월 21일 18시부터 선착순 판매.",
      en: "Posted on free press-release site Prerele as a PLUSWIN release. Tickets go on sale first-come from 18:00 on 21 December."
    }
  },
  {
    id: "ehjm-zero-press-2026-12-19",
    artist: "EHJM",
    showEnd: "2027-02-14",
    date: "2026-12-19",
    dateLabel: "2026.12.19",
    source: "Zero Press",
    url: "https://zero-press.net/p/pressnow-15968",
    title: {
      ja: "EHJM、2027年2月バレンタイン大阪公演開催決定！4人編成フルバンドで贈る『Sweet & Bitter』",
      ko: "EHJM, 2027년 2월 발렌타인 오사카 공연 개최 결정! 4인 편성 풀밴드가 전하는 『Sweet & Bitter』",
      en: "EHJM to Bring a Valentine Show to Osaka in February 2027 — 'Sweet & Bitter' with a Four-Piece Full Band"
    },
    desc: {
      ja: "無料プレスリリース配信サイト「Zero Press」に、PRESSNOW掲載リリースの転載として掲載。",
      ko: "무료 보도자료 배포 사이트 「Zero Press」에 PRESSNOW 게재 릴리스 전재로 소개되었습니다.",
      en: "Free press-release site Zero Press republished the PRESSNOW release."
    }
  },

  /* ---------- HANSE ---------- */
  {
    id: "hanse-tsunagugu-2026-12-18",
    artist: "HANSE",
    showEnd: "2027-02-27",
    date: "2026-12-18",
    dateLabel: "2026.12.18",
    source: "ツナググ プレスリリース",
    url: "https://press.portal-th.com/archives/55475",
    title: {
      ja: "HANSE（VICTON）、2027年1月 大阪・宗右衛門町で単独公演 全5公演を開催",
      ko: "HANSE(VICTON), 2027년 1월 오사카·소에몬초에서 단독 공연 전 5회 개최",
      en: "HANSE (VICTON) to Hold Five Solo Shows in Osaka in January 2027"
    },
    desc: {
      ja: "VICTON の HANSE が、2027年1月8日・9日・11日・14日・15日に PLUSWIN HALL OSAKA で「2027 HANSE IN JAPAN \"THE LIVE\"」を開催。1月公演は全5公演です。",
      ko: "VICTON의 HANSE가 2027년 1월 8일·9일·11일·14일·15일 PLUSWIN HALL OSAKA에서 「2027 HANSE IN JAPAN \"THE LIVE\"」를 개최합니다. 1월 공연은 모두 5회입니다.",
      en: "VICTON's HANSE brings \"2027 HANSE IN JAPAN THE LIVE\" to PLUSWIN HALL OSAKA for five January shows: 8, 9, 11, 14 and 15 January 2027."
    }
  },
  {
    id: "hanse-poda-2027",
    artist: "HANSE",
    showEnd: "2027-02-27",
    date: "",
    dateLabel: "",
    source: "PODA",
    url: "https://dareae.info/event/2027-hanse-in-japan-the-live-2/",
    title: {
      ja: "2027 HANSE IN JAPAN THE LIVE — 日程・チケット情報",
      ko: "2027 HANSE IN JAPAN THE LIVE — 일정·티켓 정보",
      en: "2027 HANSE IN JAPAN THE LIVE — Dates and Tickets"
    },
    desc: {
      ja: "公演情報サイトPODAに、2027年1月8日〜15日（全5公演）と2月23日〜27日のPLUSWIN HALL OSAKA公演を掲載。",
      ko: "공연 정보 사이트 PODA에 2027년 1월 8일~15일(총 5회)과 2월 23일~27일 PLUSWIN HALL OSAKA 공연이 게재되어 있습니다.",
      en: "Event guide PODA lists the PLUSWIN HALL OSAKA shows: five dates in January 2027 (8–15) and four in February (23–27)."
    }
  },
  {
    id: "hanse-asianhana-2026-11-09",
    artist: "HANSE",
    showEnd: "2027-02-27",
    date: "2026-11-09",
    dateLabel: "2026.11.09",
    source: "アジアンハナ",
    url: "https://asian-hana2023.com/diary/257406",
    title: {
      ja: "VICTON出身のHANSE（ハンセ）、11月・12月に大阪で単独ライブ開催決定！",
      ko: "VICTON 출신 HANSE(한세), 11월·12월 오사카 단독 라이브 개최 결정!",
      en: "HANSE (ex-VICTON) to Hold Solo Lives in Osaka in November and December"
    },
    desc: {
      ja: "「HANSE JAPAN LIVE 2026 - Shine Forever」を11月24日〜26日、12月7日〜9日にPLUSWIN HALL OSAKAで開催。",
      ko: "「HANSE JAPAN LIVE 2026 - Shine Forever」를 11월 24일~26일, 12월 7일~9일 PLUSWIN HALL OSAKA에서 개최.",
      en: "'HANSE JAPAN LIVE 2026 - Shine Forever' runs at PLUSWIN HALL OSAKA on 24–26 November and 7–9 December."
    }
  },

  /* ---------- KEN ---------- */
  {
    id: "ken-prerele-2026-12-11",
    artist: "KEN",
    showEnd: "2026-12-20",
    date: "2026-12-11",
    dateLabel: "2026.12.11",
    source: "ぷれりり プレスリリース",
    url: "https://www.prerele.com/releases/detail/55518",
    title: {
      ja: "VIXX KEN、大阪4公演が大盛況のうちに終了！新アルバムを引っ提げ、いよいよ12月19日・20日東京公演へ！",
      ko: "VIXX KEN, 오사카 4공연 대성황 속 종료! 새 앨범을 들고 12월 19일·20일 도쿄 공연으로!",
      en: "VIXX's KEN Wraps Four Hit Osaka Shows — Tokyo Dates Next on 19–20 December"
    },
    desc: {
      ja: "無料プレスリリース配信サイト「ぷれりり」に、プラスウイン株式会社のリリースとして掲載。",
      ko: "무료 보도자료 배포 사이트 「푸레리리」에 플러스윈 주식회사의 릴리스로 게재.",
      en: "Posted on free press-release site Prerele as a PLUSWIN release."
    }
  },
  {
    id: "ken-korepo-2026-12-13",
    artist: "KEN",
    showEnd: "2026-12-20",
    date: "2026-12-13",
    dateLabel: "2026.12.13",
    source: "Korepo",
    url: "https://korepo.com/archives/1741947",
    title: {
      ja: "「VIXX」KEN、大阪4公演が大盛況！いよいよ12月19日・20日東京公演開催！",
      ko: "「VIXX」KEN, 오사카 4공연 대성황! 12월 19일·20일 도쿄 공연 개최!",
      en: "VIXX's KEN Sells Out Four Osaka Shows — Tokyo Dates Set for 19–20 December"
    },
    desc: {
      ja: "K-POP・韓国エンタメニュースのKorepoに、PLUSWIN HALL OSAKAでの大阪公演と東京公演の記事が掲載。",
      ko: "K-POP·한국 엔터테인먼트 뉴스 Korepo에 PLUSWIN HALL OSAKA 오사카 공연과 도쿄 공연 기사가 게재.",
      en: "Korepo covered the Osaka run at PLUSWIN HALL OSAKA and the upcoming Tokyo shows."
    }
  },
  {
    id: "ken-asianhana-2026-12-12",
    artist: "KEN",
    showEnd: "2026-12-20",
    date: "2026-12-12",
    dateLabel: "2026.12.12",
    source: "アジアンハナ",
    url: "https://asian-hana2023.com/diary/262983",
    title: {
      ja: "VIXX KEN、大阪4公演が大盛況のうちに終了！新アルバムを引っ提げ、いよいよ12月19日・20日東京公演へ！",
      ko: "VIXX KEN, 오사카 4공연 대성황 속 종료! 새 앨범을 들고 12월 19일·20일 도쿄 공연으로!",
      en: "VIXX's KEN Wraps Four Hit Osaka Shows — Tokyo Dates Next on 19–20 December"
    },
    desc: {
      ja: "アジアンエンタメ情報サイト「アジアンハナ」に、大阪4公演の終了と東京公演の案内が掲載。",
      ko: "아시안 엔터테인먼트 정보 사이트 「아시안하나」에 오사카 4공연 종료와 도쿄 공연 안내가 게재.",
      en: "Asian entertainment site Asian Hana covered the Osaka shows and the Tokyo dates."
    }
  },
  {
    id: "ken-mainichikpop-2026-12-01",
    artist: "KEN",
    showEnd: "2026-12-20",
    date: "2026-12-01",
    dateLabel: "2026.12.01",
    source: "まいにちKポ",
    url: "https://www.mainichikpop.com/news/ken%e3%80%8112%e6%9c%885%e6%97%a5%e3%83%bb6%e6%97%a5%e3%81%ab%e5%a4%a7%e9%98%aa%e3%80%8119%e6%97%a5%e3%83%bb20%e6%97%a5%e3%81%ab%e6%9d%b1%e4%ba%ac%e3%81%a7%e3%83%95%e3%82%a1%e3%83%b3%e3%82%a4%e3%83%99/",
    title: {
      ja: "KEN、12月5日・6日に大阪、19日・20日に東京でファンイベント開催！",
      ko: "KEN, 12월 5일·6일 오사카, 19일·20일 도쿄에서 팬 이벤트 개최!",
      en: "KEN to Hold Fan Events in Osaka on 5–6 December and Tokyo on 19–20 December"
    },
    desc: {
      ja: "K-POP情報サイト「まいにちKポ」に「2026 KEN MEET & GREET IN JAPAN」の開催案内が掲載。",
      ko: "K-POP 정보 사이트 「마이니치 K포」에 「2026 KEN MEET & GREET IN JAPAN」 개최 안내가 게재.",
      en: "K-POP news site Mainichi K-Pop introduced '2026 KEN MEET & GREET IN JAPAN'."
    }
  },
  {
    id: "ken-kanpen",
    artist: "KEN",
    showEnd: "2026-12-20",
    date: "",
    dateLabel: "",
    source: "韓ペン（Kanpen）",
    url: "https://kanpen.asia/archives/110840",
    title: {
      ja: "【KEN（VIXX）】大阪4公演が大盛況！いよいよ12月19日・20日東京公演開催",
      ko: "【KEN(VIXX)】오사카 4공연 대성황! 12월 19일·20일 도쿄 공연 개최",
      en: "KEN (VIXX): Four Hit Osaka Shows — Tokyo Dates on 19–20 December"
    },
    desc: {
      ja: "韓流メディア「韓ペン」に、大阪公演のレポートと東京公演の案内が掲載。",
      ko: "한류 미디어 「칸펜(Kanpen)」에 오사카 공연 리포트와 도쿄 공연 안내가 게재.",
      en: "Hallyu media Kanpen published a recap of the Osaka shows and details for Tokyo."
    }
  },
  {
    id: "ken-poda-2026",
    artist: "KEN",
    showEnd: "2026-12-20",
    date: "",
    dateLabel: "",
    source: "PODA",
    url: "https://dareae.info/event/2026-ken-meetgreet-in-japan/",
    title: {
      ja: "2026 KEN MEET&GREET IN JAPAN — 日程・チケット情報",
      ko: "2026 KEN MEET&GREET IN JAPAN — 일정·티켓 정보",
      en: "2026 KEN MEET&GREET IN JAPAN — Dates and Tickets"
    },
    desc: {
      ja: "公演情報サイトPODAに、大阪（12月5日・6日）と東京（12月19日・20日）の全4公演を掲載。",
      ko: "공연 정보 사이트 PODA에 오사카(12월 5일·6일)와 도쿄(12월 19일·20일) 전 4공연이 게재.",
      en: "Event guide PODA lists all four shows: Osaka on 5–6 December and Tokyo on 19–20 December."
    }
  },

  /* ---------- HYUK ---------- */
  {
    id: "hyuk-korepo-2026-11-11",
    artist: "HYUK",
    showEnd: "2026-12-27",
    date: "2026-11-11",
    dateLabel: "2026.11.11",
    source: "Korepo",
    url: "https://korepo.com/archives/1730495",
    title: {
      ja: "VIXX HYUK（ヒョク）、12月26日・27日に大阪でクリスマスファンミーティング開催決定！",
      ko: "VIXX HYUK(혁), 12월 26일·27일 오사카에서 크리스마스 팬미팅 개최 결정!",
      en: "VIXX's HYUK to Hold a Christmas Fan Meeting in Osaka on 26–27 December"
    },
    desc: {
      ja: "K-POP・韓国エンタメニュースのKorepoに「2026 HYUK FANMEETING LAST HOLIDAY X-MAS」の記事が掲載。",
      ko: "K-POP·한국 엔터테인먼트 뉴스 Korepo에 「2026 HYUK FANMEETING LAST HOLIDAY X-MAS」 기사가 게재.",
      en: "Korepo covered '2026 HYUK FANMEETING LAST HOLIDAY X-MAS' at PLUSWIN HALL OSAKA."
    }
  },
  {
    id: "hyuk-asianhana-2026-11-11",
    artist: "HYUK",
    showEnd: "2026-12-27",
    date: "2026-11-11",
    dateLabel: "2026.11.11",
    source: "アジアンハナ",
    url: "https://asian-hana2023.com/diary/257790",
    title: {
      ja: "VIXX HYUK（ヒョク）、12月26日・27日に大阪でクリスマスファンミーティング開催決定！",
      ko: "VIXX HYUK(혁), 12월 26일·27일 오사카에서 크리스마스 팬미팅 개최 결정!",
      en: "VIXX's HYUK to Hold a Christmas Fan Meeting in Osaka on 26–27 December"
    },
    desc: {
      ja: "アジアンエンタメ情報サイト「アジアンハナ」に、日本初の単独ファンミーティング開催決定の記事が掲載。",
      ko: "아시안 엔터테인먼트 정보 사이트 「아시안하나」에 일본 첫 단독 팬미팅 개최 결정 기사가 게재.",
      en: "Asian entertainment site Asian Hana announced his first solo fan meeting in Japan."
    }
  },
  {
    id: "hyuk-wowkorea-2026-11-12",
    artist: "HYUK",
    showEnd: "2026-12-27",
    date: "2026-11-12",
    dateLabel: "2026.11.12",
    source: "Wow!Korea（Infoseek）",
    url: "https://news.infoseek.co.jp/article/wowkorea_542198/",
    title: {
      ja: "「VIXX」HYUK（ヒョク）、12月に大阪で日本初の単独ファンミーティング開催決定！",
      ko: "「VIXX」HYUK(혁), 12월 오사카에서 일본 첫 단독 팬미팅 개최 결정!",
      en: "VIXX's HYUK to Hold His First Solo Fan Meeting in Japan in Osaka This December"
    },
    desc: {
      ja: "韓流メディアWow!Koreaの記事をInfoseekニュースで配信。",
      ko: "한류 미디어 Wow!Korea 기사가 Infoseek 뉴스로 배포되었습니다.",
      en: "Wow!Korea's report, distributed via Infoseek News."
    }
  },
  {
    id: "hyuk-poda-2026",
    artist: "HYUK",
    showEnd: "2026-12-27",
    date: "",
    dateLabel: "",
    source: "PODA",
    url: "https://dareae.info/event/hyuk-last-holiday-x-mas/",
    title: {
      ja: "2026 HYUK FANMEETING [LAST HOLIDAY X-MAS] — 日程・チケット情報",
      ko: "2026 HYUK FANMEETING [LAST HOLIDAY X-MAS] — 일정·티켓 정보",
      en: "2026 HYUK FANMEETING [LAST HOLIDAY X-MAS] — Dates and Tickets"
    },
    desc: {
      ja: "公演情報サイトPODAに、12月26日・27日のPLUSWIN HALL OSAKA公演（1部特典会・2部FAN-CON）を掲載。",
      ko: "공연 정보 사이트 PODA에 12월 26일·27일 PLUSWIN HALL OSAKA 공연(1부 특전회·2부 FAN-CON)이 게재.",
      en: "Event guide PODA lists the 26–27 December shows at PLUSWIN HALL OSAKA (Part 1 fan event, Part 2 FAN-CON)."
    }
  },

  /* ---------- DAEHAN ---------- */
  {
    id: "daehan-atpress-2026-03-04",
    artist: "DAEHAN",
    showEnd: "2026-12-27",
    date: "2026-03-04",
    dateLabel: "2026.03.04",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/578034",
    title: {
      ja: "韓国出身アーティストDAEHAN、日本活動10周年を迎え 2026年3月4日待望の2nd Single『逢いたい』リリース！",
      ko: "한국 출신 아티스트 DAEHAN, 일본 활동 10주년을 맞아 2026년 3월 4일 2nd Single 『逢いたい』 발매!",
      en: "DAEHAN Marks 10 Years in Japan with His Anticipated Second Single 'Aitai' on 4 March 2026"
    },
    desc: {
      ja: "プラスウイン株式会社のプレスリリース。日本活動10周年の節目に、松本一起さん作詞の2nd Singleをリリース。",
      ko: "플러스윈 주식회사의 보도자료. 일본 활동 10주년을 맞아 마츠모토 잇키 작사곡이 담긴 2nd Single을 발매.",
      en: "A PLUSWIN press release: for his 10th year in Japan, DAEHAN released a second single written by Ikki Matsumoto."
    }
  },
  {
    id: "daehan-zaikei-2026-03-04",
    artist: "DAEHAN",
    showEnd: "2026-12-27",
    date: "2026-03-04",
    dateLabel: "2026.03.04",
    source: "財経新聞 プレスリリース",
    url: "https://www.zaikei.co.jp/releases/3330481/",
    title: {
      ja: "韓国出身アーティストDAEHAN、日本活動10周年を迎え2026年3月4日待望の2nd Single『逢いたい』リリース！",
      ko: "한국 출신 아티스트 DAEHAN, 일본 활동 10주년을 맞아 2026년 3월 4일 2nd Single 『逢いたい』 발매!",
      en: "DAEHAN Marks 10 Years in Japan with His Anticipated Second Single 'Aitai' on 4 March 2026"
    },
    desc: {
      ja: "財経新聞のプレスリリース欄に、プラスウイン株式会社のリリースが掲載。",
      ko: "재경신문 보도자료란에 플러스윈 주식회사의 릴리스가 게재.",
      en: "PLUSWIN's release carried in the press-release section of Zaikei Shimbun."
    }
  },
  {
    id: "daehan-3rdnews-2026-03-04",
    artist: "DAEHAN",
    showEnd: "2026-12-27",
    date: "2026-03-04",
    dateLabel: "2026.03.04",
    source: "サードニュース",
    url: "https://news.3rd-in.co.jp/article/5f711096-17a1-11f1-8e18-9ca3ba083d71",
    title: {
      ja: "韓国アーティストDAEHAN、日本での10周年を祝い新曲リリース",
      ko: "한국 아티스트 DAEHAN, 일본 10주년 기념해 신곡 발매",
      en: "Korean Artist DAEHAN Marks 10 Years in Japan with New Single"
    },
    desc: {
      ja: "ニュースサイト「サードニュース」に、2nd Single『逢いたい』のリリースと10周年イベントの記事が掲載。",
      ko: "뉴스 사이트 「서드뉴스」에 2nd Single 『逢いたい』 발매와 10주년 이벤트 기사가 게재.",
      en: "News site Third News covered the single release and the 10th-anniversary events."
    }
  },
  {
    id: "daehan-poda-2026-11",
    artist: "DAEHAN",
    showEnd: "2026-12-27",
    date: "",
    dateLabel: "",
    source: "PODA",
    url: "https://dareae.info/event/daehan-japan-live-tour-3/",
    title: {
      ja: "2026 DAEHAN JAPAN LIVE TOUR（11月17日〜28日）— 日程・チケット情報",
      ko: "2026 DAEHAN JAPAN LIVE TOUR(11월 17일~28일) — 일정·티켓 정보",
      en: "2026 DAEHAN JAPAN LIVE TOUR (17–28 November) — Dates and Tickets"
    },
    desc: {
      ja: "公演情報サイトPODAに、PLUSWIN HALL ビレボアで開催された2026年11月のツアーを掲載。",
      ko: "공연 정보 사이트 PODA에 PLUSWIN HALL 빌레보아에서 열린 2026년 11월 투어가 게재.",
      en: "Event guide PODA lists the November 2026 tour at PLUSWIN HALL VILLEBOA."
    }
  },

  /* ---------- ERU ---------- */
  {
    id: "eru-korepo-2026-11-09",
    artist: "ERU",
    showEnd: "2026-12-12",
    date: "2026-11-09",
    dateLabel: "2026.11.09",
    source: "Korepo",
    url: "https://korepo.com/archives/1729621",
    title: {
      ja: "韓国実力派バラード歌手ERU（イル） 12月に大阪でファンミーティング開催決定！",
      ko: "한국 실력파 발라드 가수 ERU(이루), 12월 오사카 팬미팅 개최 결정!",
      en: "Korean Ballad Singer ERU to Hold a Fan Meeting in Osaka in December"
    },
    desc: {
      ja: "K-POP・韓国エンタメニュースのKorepoに、日本初のファンミーティングの記事が掲載。",
      ko: "K-POP·한국 엔터테인먼트 뉴스 Korepo에 일본 첫 팬미팅 기사가 게재.",
      en: "Korepo covered ERU's first fan meeting in Japan."
    }
  },
  {
    id: "eru-asianhana-2026-11-09",
    artist: "ERU",
    showEnd: "2026-12-12",
    date: "2026-11-09",
    dateLabel: "2026.11.09",
    source: "アジアンハナ",
    url: "https://asian-hana2023.com/diary/257407",
    title: {
      ja: "韓国実力派バラード歌手ERU（イル） 12月に大阪でファンミーティング開催決定！",
      ko: "한국 실력파 발라드 가수 ERU(이루), 12월 오사카 팬미팅 개최 결정!",
      en: "Korean Ballad Singer ERU to Hold a Fan Meeting in Osaka in December"
    },
    desc: {
      ja: "アジアンエンタメ情報サイト「アジアンハナ」に、日本初ファンミーティング開催決定の記事が掲載。",
      ko: "아시안 엔터테인먼트 정보 사이트 「아시안하나」에 일본 첫 팬미팅 개최 결정 기사가 게재.",
      en: "Asian entertainment site Asian Hana announced his first fan meeting in Japan."
    }
  },
  {
    id: "eru-prerele-2026-12-10",
    artist: "ERU",
    showEnd: "2026-12-12",
    date: "2026-12-10",
    dateLabel: "2026.12.10",
    source: "ぷれりり プレスリリース",
    url: "https://www.prerele.com/releases/detail/55483",
    title: {
      ja: "ERU（イル）日本初ファンミーティング、12月11日・12日大阪で開催",
      ko: "ERU(이루) 일본 첫 팬미팅, 12월 11일·12일 오사카에서 개최",
      en: "ERU's First Fan Meeting in Japan — 11–12 December in Osaka"
    },
    desc: {
      ja: "無料プレスリリース配信サイト「ぷれりり」に、プラスウイン株式会社のリリースとして掲載。",
      ko: "무료 보도자료 배포 사이트 「푸레리리」에 플러스윈 주식회사의 릴리스로 게재.",
      en: "Posted on free press-release site Prerele as a PLUSWIN release."
    }
  },
  {
    id: "eru-poda-2026",
    artist: "ERU",
    showEnd: "2026-12-12",
    date: "",
    dateLabel: "",
    source: "PODA",
    url: "https://dareae.info/event/2026-eru-fan-meeting-winter-memories-in-japan/",
    title: {
      ja: "2026 ERU FAN MEETING [Winter Memories] IN JAPAN — 日程・チケット情報",
      ko: "2026 ERU FAN MEETING [Winter Memories] IN JAPAN — 일정·티켓 정보",
      en: "2026 ERU FAN MEETING [Winter Memories] IN JAPAN — Dates and Tickets"
    },
    desc: {
      ja: "公演情報サイトPODAに、12月11日・12日のPLUSWIN HALL OSAKA公演を掲載。",
      ko: "공연 정보 사이트 PODA에 12월 11일·12일 PLUSWIN HALL OSAKA 공연이 게재.",
      en: "Event guide PODA lists the 11–12 December shows at PLUSWIN HALL OSAKA."
    }
  },

  /* ---------- JINHO ---------- */
  {
    id: "jinho-korepo-2026-11-24",
    artist: "JINHO",
    showEnd: "2027-01-17",
    date: "2026-11-24",
    dateLabel: "2026.11.24",
    source: "Korepo",
    url: "https://korepo.com/archives/1735105",
    title: {
      ja: "「PENTAGON」ジンホ（JINHO）、2027年1月に東京・大阪で新春イベント「JIN-UARY PARTY」開催決定！！",
      ko: "「PENTAGON」진호(JINHO), 2027년 1월 도쿄·오사카에서 신년 이벤트 「JIN-UARY PARTY」 개최 결정!!",
      en: "PENTAGON's JINHO to Hold New Year Event 'JIN-UARY PARTY' in Tokyo and Osaka in January 2027"
    },
    desc: {
      ja: "K-POP・韓国エンタメニュースのKorepoに、大阪公演（1月16日・17日 PLUSWIN HALL OSAKA）の記事が掲載。",
      ko: "K-POP·한국 엔터테인먼트 뉴스 Korepo에 오사카 공연(1월 16일·17일 PLUSWIN HALL OSAKA) 기사가 게재.",
      en: "Korepo covered the event, including the 16–17 January Osaka shows at PLUSWIN HALL OSAKA."
    }
  },
  {
    id: "jinho-asianhana-2026-11-25",
    artist: "JINHO",
    showEnd: "2027-01-17",
    date: "2026-11-25",
    dateLabel: "2026.11.25",
    source: "アジアンハナ",
    url: "https://asian-hana2023.com/diary/259887",
    title: {
      ja: "「PENTAGON」ジンホ（JINHO）、2027年1月に東京・大阪で新春イベント「JIN-UARY PARTY」開催決定！！",
      ko: "「PENTAGON」진호(JINHO), 2027년 1월 도쿄·오사카에서 신년 이벤트 「JIN-UARY PARTY」 개최 결정!!",
      en: "PENTAGON's JINHO to Hold New Year Event 'JIN-UARY PARTY' in Tokyo and Osaka in January 2027"
    },
    desc: {
      ja: "アジアンエンタメ情報サイト「アジアンハナ」に、大阪公演（1月16日・17日 PLUSWIN HALL OSAKA）の記事が掲載。",
      ko: "아시안 엔터테인먼트 정보 사이트 「아시안하나」에 오사카 공연(1월 16일·17일 PLUSWIN HALL OSAKA) 기사가 게재.",
      en: "Asian entertainment site Asian Hana covered the Osaka shows at PLUSWIN HALL OSAKA."
    }
  },
  {
    id: "jinho-wowkorea-2026-11-24",
    artist: "JINHO",
    showEnd: "2027-01-17",
    date: "2026-11-24",
    dateLabel: "2026.11.24",
    source: "Wow!Korea（Infoseek）",
    url: "https://news.infoseek.co.jp/article/wowkorea_543119/",
    title: {
      ja: "「PENTAGON」ジンホ（JINHO）、2027年1月に東京・大阪で新春イベント「JIN-UARY PARTY」開催決定！！",
      ko: "「PENTAGON」진호(JINHO), 2027년 1월 도쿄·오사카에서 신년 이벤트 「JIN-UARY PARTY」 개최 결정!!",
      en: "PENTAGON's JINHO to Hold New Year Event 'JIN-UARY PARTY' in Tokyo and Osaka in January 2027"
    },
    desc: {
      ja: "韓流メディアWow!Koreaの記事をInfoseekニュースで配信。",
      ko: "한류 미디어 Wow!Korea 기사가 Infoseek 뉴스로 배포되었습니다.",
      en: "Wow!Korea's report, distributed via Infoseek News."
    }
  },
  {
    id: "jinho-kanpen",
    artist: "JINHO",
    showEnd: "2027-01-17",
    date: "",
    dateLabel: "",
    source: "韓ペン（Kanpen）",
    url: "https://kanpen.asia/archives/109996",
    title: {
      ja: "【PENTAGON JINHO（ジンホ）】2027年の幕開けを日本のファンと東京・大阪で新春イベント開催決定！！",
      ko: "【PENTAGON JINHO(진호)】2027년 새해를 일본 팬과 도쿄·오사카에서 신년 이벤트 개최 결정!!",
      en: "PENTAGON's JINHO to Open 2027 with a New Year Event in Tokyo and Osaka"
    },
    desc: {
      ja: "韓流メディア「韓ペン」に、公演概要とチケット情報が掲載。",
      ko: "한류 미디어 「칸펜(Kanpen)」에 공연 개요와 티켓 정보가 게재.",
      en: "Hallyu media Kanpen listed the show details and ticket information."
    }
  },
  {
    id: "jinho-tocpress-2026-11-28",
    artist: "JINHO",
    showEnd: "2027-01-17",
    date: "2026-11-28",
    dateLabel: "2026.11.28",
    source: "TOCpress",
    url: "https://tocpress.tokyo/?p=23920",
    title: {
      ja: "PENTAGON JINHO（ジンホ）、2027年の幕開けを日本のファンと 東京・大阪で新春イベント開催決定！！「JIN-UARY PARTY」",
      ko: "PENTAGON JINHO(진호), 2027년 새해를 일본 팬과 도쿄·오사카에서 신년 이벤트 개최 결정!! 「JIN-UARY PARTY」",
      en: "PENTAGON's JINHO to Hold New Year Event 'JIN-UARY PARTY' in Tokyo and Osaka in January 2027"
    },
    desc: {
      ja: "「TOCpress」の韓流イベント情報に、開催決定の記事が掲載。",
      ko: "「TOCpress」 한류 이벤트 정보에 개최 결정 기사가 게재.",
      en: "TOCpress's Hallyu event section covered the announcement."
    }
  },
  {
    id: "jinho-poda-2026-12-10",
    artist: "JINHO",
    showEnd: "2027-01-17",
    date: "2026-12-10",
    dateLabel: "2026.12.10",
    source: "PODA",
    url: "https://dareae.info/jinho-jin-uary-party-info/",
    title: {
      ja: "ジンホ（PENTAGON）日本ファンコンサート『JIN-UARY PARTY!』東京・大阪で開催決定",
      ko: "진호(PENTAGON) 일본 팬콘서트 『JIN-UARY PARTY!』 도쿄·오사카 개최 결정",
      en: "JINHO (PENTAGON) Fan Concert 'JIN-UARY PARTY!' Comes to Tokyo and Osaka"
    },
    desc: {
      ja: "公演情報サイトPODAに、2027年1月10日・11日（東京）と16日・17日（大阪）の日程・チケット情報を掲載。",
      ko: "공연 정보 사이트 PODA에 2027년 1월 10일·11일(도쿄)과 16일·17일(오사카) 일정·티켓 정보가 게재.",
      en: "Event guide PODA lists dates and tickets for 10–11 January (Tokyo) and 16–17 January (Osaka)."
    }
  },

  /* ---------- FRAME THE X ---------- */
  {
    id: "frame-the-x-poda-2026",
    artist: "FRAME THE X",
    showEnd: "2026-12-30",
    date: "",
    dateLabel: "",
    source: "PODA",
    url: "https://dareae.info/event/frame-the-x-japan-winter-live-tour/",
    title: {
      ja: "FRAME THE X JAPAN WINTER LIVE TOUR「FIRST ：SNOWFALL」— 日程・チケット情報",
      ko: "FRAME THE X JAPAN WINTER LIVE TOUR 「FIRST ：SNOWFALL」 — 일정·티켓 정보",
      en: "FRAME THE X JAPAN WINTER LIVE TOUR 'FIRST : SNOWFALL' — Dates and Tickets"
    },
    desc: {
      ja: "公演情報サイトPODAに、12月20日〜30日のPLUSWIN HALL OSAKA公演と名古屋公演を掲載。",
      ko: "공연 정보 사이트 PODA에 12월 20일~30일 PLUSWIN HALL OSAKA 공연과 나고야 공연이 게재.",
      en: "Event guide PODA lists the 20–30 December shows at PLUSWIN HALL OSAKA and the Nagoya dates."
    }
  }
];

/* ---------- past-show media coverage (archive.html) ----------
   Articles about PLUSWIN shows up to 2026, kept off the home page so
   its MEDIA / PRESS tabs stay focused on the current runs. Every URL was
   checked on 2026-12-20: it opens (HTTP 200) and carries the show article.
   These have no showEnd, so they live on archive.html only. Home PRESS
   articles join this list automatically after showEnd + 7 days (site.js).
   The 2026 block below covers shows that ended before 2026-12-20 (newest
   first), followed by the earlier 2018-2025 links. */
const ARCHIVE_PRESS = [
  /* ---------- 2026 past shows (ended before 2026-12-20) ---------- */
  {
    id: "hatsumi-3rd-single-pressnow-2026-12-07",
    artist: "HATSUMI",
    date: "2026-12-07",
    dateLabel: "2026.12.07",
    source: "PRESSNOW プレスリリース",
    url: "https://pressnow.jp/2026/12/07/pluswin/",
    title: {
      ja: "京都の伝統文化継承に携わりながら歌手として活躍する「HATSUMI（竹田初美）」、3rdシングル『木屋町 艶Night』を2026年12月13日リリース！",
      ko: "교토의 전통문화 계승에 힘쓰며 가수로 활동하는 「HATSUMI(다케다 하츠미)」, 3rd 싱글 『기야마치 艶Night』를 2026년 12월 13일 발매!",
      en: "HATSUMI (Hatsumi Takeda), a Singer Carrying on Kyoto's Traditional Culture, Releases Her 3rd Single 'Kiyamachi 艶Night' on 13 December 2026"
    }
  },
  {
    id: "kik5o-asianhana-2026-11-11",
    artist: "Kik5o",
    date: "2026-11-11",
    dateLabel: "2026.11.11",
    source: "アジアンハナ",
    url: "https://asian-hana2023.com/diary/257791",
    title: {
      ja: "Mnetサバイバル番組優勝の実力派シンガーKik5o（キコ） 11月15日に大阪でファンコンサート開催決定！!「Kik5o FAN CONCERT RE IN OSAKA 2026」",
      ko: "Mnet 서바이벌 프로그램 우승 실력파 싱어 Kik5o, 11월 15일 오사카에서 팬콘서트 개최 결정! 「Kik5o FAN CONCERT RE IN OSAKA 2026」",
      en: "Mnet Survival Show Winner Kik5o to Hold 'Kik5o FAN CONCERT RE IN OSAKA 2026' on 15 November"
    }
  },
  {
    id: "ko-taewoon-korepo-2026-09-18",
    artist: "KO TAEWOON",
    date: "2026-09-18",
    dateLabel: "2026.09.18",
    source: "Korepo",
    url: "https://korepo.com/archives/1711583",
    title: {
      ja: "KO TAEWOON（コ・テウン）、日本初の単独ファンミーティングチケット好評発売中！ KO TAEWOON 1st FANMEETING in JAPAN [New Chapter:LINK] 特別な1日に期待が高まる!!",
      ko: "KO TAEWOON(코 태운), 일본 첫 단독 팬미팅 티켓 호평 판매 중! KO TAEWOON 1st FANMEETING in JAPAN [New Chapter:LINK] 특별한 하루에 기대가 높아진다!!",
      en: "Tickets On Sale for KO TAEWOON's First Solo Fan Meeting in Japan, 'KO TAEWOON 1st FANMEETING in JAPAN [New Chapter:LINK]'"
    }
  },
  {
    id: "ko-taewoon-korepo-2026-09-12",
    artist: "KO TAEWOON",
    date: "2026-09-12",
    dateLabel: "2026.09.12",
    source: "Korepo",
    url: "https://korepo.com/archives/1709192",
    title: {
      ja: "VANNERのメインボーカル・TAEHWANとして活躍した KO TAEWOON、日本初の単独ファンミーティング開催決定！秋を彩る特別な時間に期待!!",
      ko: "VANNER 메인보컬 TAEHWAN으로 활약한 KO TAEWOON, 일본 첫 단독 팬미팅 개최 결정! 가을을 물들일 특별한 시간에 기대!!",
      en: "KO TAEWOON, Who Rose to Fame as VANNER's Main Vocalist, to Hold His First Solo Fan Meeting in Japan This Autumn"
    }
  },
  {
    id: "ko-taewoon-asianhana-2026-09-08",
    artist: "KO TAEWOON",
    date: "2026-09-08",
    dateLabel: "2026.09.08",
    source: "アジアンハナ",
    url: "https://asian-hana2023.com/diary/247507",
    title: {
      ja: "VANNERのメインボーカル・TAEHWANとして活躍した KO TAEWOON、日本初の単独ファンミーティング開催決定！",
      ko: "VANNER 메인보컬 TAEHWAN으로 활약한 KO TAEWOON, 일본 첫 단독 팬미팅 개최 결정!",
      en: "KO TAEWOON, Former VANNER Main Vocalist, Announces His First Solo Fan Meeting in Japan"
    }
  },
  {
    id: "ko-taewoon-kanpen-2026-09-08",
    artist: "KO TAEWOON",
    date: "2026-09-08",
    dateLabel: "2026.09.08",
    source: "韓ペン（Kanpen）",
    url: "https://kanpen.asia/archives/107206",
    title: {
      ja: "【KO TAEWOON】VANNERのメインボーカル・TAEHWANとして活躍したKO TAEWOON、日本初の単独ファンミーティング開催決定！秋を彩る特別な時間に期待!!",
      ko: "【KO TAEWOON】VANNER 메인보컬 TAEHWAN으로 활약한 KO TAEWOON, 일본 첫 단독 팬미팅 개최 결정! 가을을 물들일 특별한 시간에 기대!!",
      en: "[KO TAEWOON] Former VANNER Main Vocalist Announces First Solo Fan Meeting in Japan"
    }
  },
  {
    id: "bae-jinyoung-korepo-2026-08-08",
    artist: "BAE JINYOUNG",
    date: "2026-08-08",
    dateLabel: "2026.08.08",
    source: "Korepo",
    url: "https://korepo.com/archives/1696356",
    title: {
      ja: "Wanna Oneメンバーとして活躍したBAE JINYOUNG、日本ファンミーティング開催決定！ 『2026 BAE JINYOUNG JAPAN FANMEETING [Autumn Breeze]』 秋を彩る特別な時間に期待!!",
      ko: "Wanna One 멤버로 활약한 BAE JINYOUNG, 일본 팬미팅 개최 결정! 『2026 BAE JINYOUNG JAPAN FANMEETING [Autumn Breeze]』 가을을 물들일 특별한 시간에 기대!!",
      en: "BAE JINYOUNG, Former Wanna One Member, to Hold '2026 BAE JINYOUNG JAPAN FANMEETING [Autumn Breeze]'"
    }
  },
  {
    id: "bae-jinyoung-asianhana-2026-08-08",
    artist: "BAE JINYOUNG",
    date: "2026-08-08",
    dateLabel: "2026.08.08",
    source: "アジアンハナ",
    url: "https://asian-hana2023.com/diary/242924",
    title: {
      ja: "Wanna Oneメンバーとして活躍したBAE JINYOUNG、 日本ファンミーティング開催決定！",
      ko: "Wanna One 멤버로 활약한 BAE JINYOUNG, 일본 팬미팅 개최 결정!",
      en: "BAE JINYOUNG, Who Shone as a Member of Wanna One, Announces Japan Fan Meeting"
    }
  },
  {
    id: "bae-jinyoung-tocpress-2026-08-08",
    artist: "BAE JINYOUNG",
    date: "2026-08-08",
    dateLabel: "2026.08.08",
    source: "TOCpress",
    url: "https://tocpress.tokyo/?p=22954",
    title: {
      ja: "Wanna Oneメンバーとして活躍したBAE JINYOUNG、 日本ファンミーティング開催決定！ 『2026 BAE JINYOUNG JAPAN FANMEETING [Autumn Breeze]』 秋を彩る特別な時間に期待!!",
      ko: "Wanna One 멤버로 활약한 BAE JINYOUNG, 일본 팬미팅 개최 결정! 『2026 BAE JINYOUNG JAPAN FANMEETING [Autumn Breeze]』 가을을 물들일 특별한 시간에 기대!!",
      en: "BAE JINYOUNG, Former Wanna One Member, to Hold '2026 BAE JINYOUNG JAPAN FANMEETING [Autumn Breeze]'"
    }
  },
  {
    id: "bae-jinyoung-kanpen-2026-08-08",
    artist: "BAE JINYOUNG",
    date: "2026-08-08",
    dateLabel: "2026.08.08",
    source: "韓ペン（Kanpen）",
    url: "https://kanpen.asia/archives/105961",
    title: {
      ja: "【ペ・ジニョン】Wanna One、CIXのメンバーとして活躍したBAE JINYOUNG、日本ファンミーティング開催決定！ 秋を彩る特別な時間に期待!!",
      ko: "【배진영】Wanna One·CIX 멤버로 활약한 BAE JINYOUNG, 일본 팬미팅 개최 결정! 가을을 물들일 특별한 시간에 기대!!",
      en: "[Bae Jin-young] Former Wanna One and CIX Member BAE JINYOUNG to Hold Japan Fan Meeting"
    }
  },
  {
    id: "jeon-woong-korepo-2026-07-08",
    artist: "JEON WOONG",
    date: "2026-07-08",
    dateLabel: "2026.07.08",
    source: "Korepo",
    url: "https://korepo.com/archives/1685434",
    title: {
      ja: "AB6IX チョン・ウン8月に日本ソロファンミーティング開催決定！ 『2026 JEON WOONG JAPAN FANMEETING』 “[WOONG SUMMER NIGHT]”』 真夏の夜を彩る特別な時間に期待!!",
      ko: "AB6IX 전웅, 8월 일본 솔로 팬미팅 개최 결정! 『2026 JEON WOONG JAPAN FANMEETING [WOONG SUMMER NIGHT]』 한여름 밤을 장식할 특별한 시간에 기대!!",
      en: "AB6IX's JEON WOONG to Hold '2026 JEON WOONG JAPAN FANMEETING [WOONG SUMMER NIGHT]' in August"
    }
  },
  {
    id: "jeon-woong-asianhana-2026-07-08",
    artist: "JEON WOONG",
    date: "2026-07-08",
    dateLabel: "2026.07.08",
    source: "アジアンハナ",
    url: "https://asian-hana2023.com/diary/237981",
    title: {
      ja: "AB6IX チョン・ウン8月に日本ソロファンミーティング開催決定！ 『2026 JEON WOONG JAPAN FANMEETING』 \"[WOONG SUMMER NIGHT]\"』",
      ko: "AB6IX 전웅, 8월 일본 솔로 팬미팅 개최 결정! 『2026 JEON WOONG JAPAN FANMEETING [WOONG SUMMER NIGHT]』",
      en: "AB6IX's JEON WOONG to Hold '2026 JEON WOONG JAPAN FANMEETING [WOONG SUMMER NIGHT]' in August"
    }
  },
  {
    id: "jeon-woong-tocpress-2026-07-08",
    artist: "JEON WOONG",
    date: "2026-07-08",
    dateLabel: "2026.07.08",
    source: "TOCpress",
    url: "https://tocpress.tokyo/?p=22753",
    title: {
      ja: "AB6IX チョン・ウン8月に日本ソロファンミーティング開催決定！ 『2026 JEON WOONG JAPAN FANMEETING』 “[WOONG SUMMER NIGHT]”』 真夏の夜を彩る特別な時間に期待!!",
      ko: "AB6IX 전웅, 8월 일본 솔로 팬미팅 개최 결정! 『2026 JEON WOONG JAPAN FANMEETING [WOONG SUMMER NIGHT]』 한여름 밤을 장식할 특별한 시간에 기대!!",
      en: "AB6IX's JEON WOONG to Hold '2026 JEON WOONG JAPAN FANMEETING [WOONG SUMMER NIGHT]' in August"
    }
  },
  {
    id: "jeon-woong-kanpen-2026-07-08",
    artist: "JEON WOONG",
    date: "2026-07-08",
    dateLabel: "2026.07.08",
    source: "韓ペン（Kanpen）",
    url: "https://kanpen.asia/archives/104897",
    title: {
      ja: "【チョン・ウン 】AB6IXのメンバー チョン・ウンが 8月1日（土）・2日（日）、東京にて日本ソロファンミーティング開催！本日7/8 ・20時～一般発売開始",
      ko: "【전웅】AB6IX 멤버 전웅, 8월 1일(토)·2일(일) 도쿄에서 일본 솔로 팬미팅 개최! 오늘 7/8 20시~ 일반 판매 시작",
      en: "[JEON WOONG] AB6IX's JEON WOONG to Hold Solo Fan Meeting in Tokyo on 1–2 August; General Sale Starts 8 July at 20:00"
    }
  },
  {
    id: "yeeun-asianhana-2026-06-30",
    artist: "YEEUN",
    date: "2026-06-30",
    dateLabel: "2026.06.30",
    source: "アジアンハナ",
    url: "https://asian-hana2023.com/diary/236630",
    title: {
      ja: "CLC出身YEEUN 大阪で日本ファンミーティング開催決定! 『2026 YEEUN JAPAN FANMEETING \"Scent of Memories -記憶の香り-\"』",
      ko: "CLC 출신 YEEUN, 오사카에서 일본 팬미팅 개최 결정! 『2026 YEEUN JAPAN FANMEETING \"Scent of Memories -기억의 향기-\"』",
      en: "CLC's YEEUN to Hold '2026 YEEUN JAPAN FANMEETING \"Scent of Memories -記憶の香り-\"' in Osaka"
    }
  },
  {
    id: "ehjm-asianhana-2026-06-20",
    artist: "EHJM",
    date: "2026-06-20",
    dateLabel: "2026.06.20",
    source: "アジアンハナ",
    url: "https://asian-hana2023.com/diary/235097",
    title: {
      ja: "韓国ロック界を代表する実力派ユニットEHJM、大阪公演開催決定！ 『2026 EHJM CONCERT IN OSAKA』 夏にピッタリの熱いイベントに期待が高まる！",
      ko: "한국 록계를 대표하는 실력파 유닛 EHJM, 오사카 공연 개최 결정! 『2026 EHJM CONCERT IN OSAKA』 여름에 딱 맞는 뜨거운 이벤트에 기대가 높아진다!",
      en: "Korean Rock Unit EHJM to Play '2026 EHJM CONCERT IN OSAKA' This Summer"
    }
  },
  {
    id: "cho-byeong-kyu-tocpress-2026-06-10",
    artist: "CHO BYEONG KYU",
    date: "2026-06-10",
    dateLabel: "2026.06.10",
    source: "TOCpress",
    url: "https://tocpress.tokyo/?p=22463",
    title: {
      ja: "韓国俳優チョ・ビョンギュ、7月大阪にて 日本ファンミーティングのチケット発売開始間近！ 『CHO BYEONG KYU 2026 JAPAN FAN MEETING ～Welcome to CAFÉ BK～』 『SKYキャッスル』『悪霊狩猟団：カウンターズ』で人気を集める実力派俳優、日本ファンとの特別な時間へ",
      ko: "한국 배우 조병규, 7월 오사카 일본 팬미팅 티켓 판매 임박! 『CHO BYEONG KYU 2026 JAPAN FAN MEETING ～Welcome to CAFÉ BK～』",
      en: "Korean Actor Cho Byeong Kyu Nears Ticket Sale for 'CHO BYEONG KYU 2026 JAPAN FAN MEETING ~Welcome to CAFÉ BK~' in Osaka"
    }
  },
  {
    id: "cho-byeong-kyu-kanpen-2026-06-10",
    artist: "CHO BYEONG KYU",
    date: "2026-06-10",
    dateLabel: "2026.06.10",
    source: "韓ペン（Kanpen）",
    url: "https://kanpen.asia/archives/104045",
    title: {
      ja: "【チョ・ビョンギュ】 7月18＆19日開催！ 日本ファンミーティング『Welcome to CAFE BK』のチケット発売日が決定！6月14日(日)正午よりスタート！『SKYキャッスル』『悪霊狩猟団：カウンターズ』で人気を集める実力派俳優！",
      ko: "【조병규】 7월 18·19일 개최! 일본 팬미팅 『Welcome to CAFE BK』 티켓 판매일 결정! 6월 14일(일) 정오부터 시작!",
      en: "[Cho Byeong Kyu] Tickets for 18–19 July Japan Fan Meeting 'Welcome to CAFE BK' Go on Sale 14 June"
    }
  },
  {
    id: "cho-byeong-kyu-korepo-2026-06-09",
    artist: "CHO BYEONG KYU",
    date: "2026-06-09",
    dateLabel: "2026.06.09",
    source: "Korepo",
    url: "https://korepo.com/archives/1675731",
    title: {
      ja: "韓国俳優チョ・ビョンギュ、7月大阪にて 日本ファンミーティングのチケット発売開始間近！ 『SKYキャッスル』『悪霊狩猟団：カウンターズ』で人気を集める実力派俳優、日本ファンとの特別な時間へ",
      ko: "한국 배우 조병규, 7월 오사카 일본 팬미팅 티켓 판매 임박! 『SKY 캐슬』『악귀: 카운터즈』로 인기를 모은 실력파 배우, 일본 팬과의 특별한 시간으로",
      en: "Korean Actor Cho Byeong Kyu Nears Ticket Sale for His July Osaka Fan Meeting"
    }
  },
  {
    id: "hanse-tocpress-report-2026-06-01",
    artist: "HANSE",
    date: "2026-06-01",
    dateLabel: "2026.06.01",
    source: "TOCpress",
    url: "https://tocpress.tokyo/?p=22344",
    title: {
      ja: "【オリジナルレポ】VICTON出身ハンセ、東京公演で魅せる唯一無二のオーラと圧倒的上質サウンド！6/7まで来日公演開催中",
      ko: "【오리지널 리포트】VICTON 출신 한세, 도쿄 공연에서 선보인 유일무이한 오라와 압도적 고음질 사운드! 6/7까지 방일 공연 개최 중",
      en: "[Original Report] VICTON's HANSE Mesmerises Tokyo with His Unique Aura and Polished Sound — Japan Run Continues Through 7 June"
    }
  },
  {
    id: "hanse-shine-forever-korepo-2026-05-12",
    artist: "HANSE",
    date: "2026-05-12",
    dateLabel: "2026.05.12",
    source: "Korepo",
    url: "https://korepo.com/archives/1665827",
    title: {
      ja: "VICTON出身のHANSE（ハンセ）、ニューシングル『Shine Forever』をリリース！ ニューメタルサウンドで新たな存在感を放つ 更に大阪・東京にて公演も開催！！",
      ko: "VICTON 출신 HANSE, 뉴 싱글 『Shine Forever』 발매! 뉴메탈 사운드로 새로운 존재감을 발휘, 나아가 오사카·도쿄에서 공연도 개최!!",
      en: "VICTON's HANSE Releases New Single 'Shine Forever' and Adds Osaka and Tokyo Shows"
    }
  },
  {
    id: "hanse-shine-forever-tocpress-2026-05-12",
    artist: "HANSE",
    date: "2026-05-12",
    dateLabel: "2026.05.12",
    source: "TOCpress",
    url: "https://tocpress.tokyo/?p=21907",
    title: {
      ja: "HANSE、ニューシングル『Shine Forever』をリリース！日本ライブ開催も決定",
      ko: "HANSE, 뉴 싱글 『Shine Forever』 발매! 일본 라이브 개최도 결정",
      en: "HANSE Releases New Single 'Shine Forever' and Announces Japan Live Shows"
    }
  },
  {
    id: "jinho-dear-you-kstyle-osaka-2026-04-22",
    artist: "JINHO",
    date: "2026-04-22",
    dateLabel: "2026.04.22",
    source: "Kstyle",
    url: "https://kstyle.com/article.ksn?articleNo=2278174",
    title: {
      ja: "PENTAGON ジンホ、ファンコンサート「Dear. You」で抜群の歌声を披露！メンバーからのサプライズ映像も",
      ko: "PENTAGON 지노, 팬콘서트 「Dear. You」에서 빼어난 가창력 선보여! 멤버들의 깜짝 영상도",
      en: "PENTAGON's JINHO Dazzles at Fan Concert 'Dear. You' — with a Surprise Video from the Members"
    }
  },
  {
    id: "klovers-fes-2026-spring-korepo-2026-04-12",
    artist: "K-LOVERS FES",
    date: "2026-04-12",
    dateLabel: "2026.04.12",
    source: "Korepo",
    url: "https://korepo.com/archives/1655912",
    title: {
      ja: "豪華K-POPアーティストが大阪に集結！『K-LOVERS FES 2026 SPRING』開催決定！ 春にピッタリの華やかなイベントに期待が高まる！",
      ko: "화려한 K-POP 아티스트가 오사카에 집결! 『K-LOVERS FES 2026 SPRING』 개최 결정! 봄에 딱 맞는 화려한 이벤트에 기대가 높아진다!",
      en: "Star-Studded K-POP Lineup Gathers in Osaka for 'K-LOVERS FES 2026 SPRING'"
    }
  },
  {
    id: "wooseung-asianhana-2026-04-05",
    artist: "WOOSEUNG",
    date: "2026-04-05",
    dateLabel: "2026.04.05",
    source: "アジアンハナ",
    url: "https://asian-hana2023.com/diary/223520",
    title: {
      ja: "KNK(クナクン)出身WOOSEUNG、 初の日本ファンミーティング開催決定！ 2026 WOOSEUNG 1st Fanmeeting in Osaka: [MAY BE] 大阪にて開催！",
      ko: "KNK(크나큰) 출신 WOOSEUNG, 첫 일본 팬미팅 개최 결정! 2026 WOOSEUNG 1st Fanmeeting in Osaka: [MAY BE] 오사카에서 개최!",
      en: "KNK's WOOSEUNG to Hold First Japan Fan Meeting '2026 WOOSEUNG 1st Fanmeeting in Osaka: [MAY BE]'"
    }
  },
  {
    id: "wooseung-atpress-2026-04-01",
    artist: "WOOSEUNG",
    date: "2026-04-01",
    dateLabel: "2026.04.01",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/585700",
    title: {
      ja: "KNK(クナクン)出身WOOSEUNG、 初の日本ファンミーティング開催決定！ 2026 WOOSEUNG 1st Fanmeeting in Osaka: [MAY BE] 大阪にて開催！待望の日本イベントに期待が高まる！",
      ko: "KNK(크나큰) 출신 WOOSEUNG, 첫 일본 팬미팅 개최 결정! 2026 WOOSEUNG 1st Fanmeeting in Osaka: [MAY BE] 오사카에서 개최! 기다리던 일본 이벤트에 기대가 높아진다!",
      en: "KNK's WOOSEUNG to Hold First Japan Fan Meeting in Osaka, '2026 WOOSEUNG 1st Fanmeeting in Osaka: [MAY BE]'"
    }
  },
  {
    id: "wooseung-zaikei-2026-04-01",
    artist: "WOOSEUNG",
    date: "2026-04-01",
    dateLabel: "2026.04.01",
    source: "財経新聞 プレスリリース",
    url: "https://www.zaikei.co.jp/releases/3376709/",
    title: {
      ja: "KNK(クナクン)出身WOOSEUNG、初の日本ファンミーティング開催決定！ 2026 WOOSEUNG 1st Fanmeeting in Osaka: [MAY BE] 大阪にて開催！待望の日本イベントに期待が高まる！",
      ko: "KNK(크나큰) 출신 WOOSEUNG, 첫 일본 팬미팅 개최 결정! 2026 WOOSEUNG 1st Fanmeeting in Osaka: [MAY BE] 오사카에서 개최! 기다리던 일본 이벤트에 기대가 높아진다!",
      en: "KNK's WOOSEUNG to Hold First Japan Fan Meeting in Osaka, '2026 WOOSEUNG 1st Fanmeeting in Osaka: [MAY BE]'"
    }
  },
  {
    id: "wooseung-korepo-2026-04-01",
    artist: "WOOSEUNG",
    date: "2026-04-01",
    dateLabel: "2026.04.01",
    source: "Korepo",
    url: "https://korepo.com/archives/1652364",
    title: {
      ja: "KNK(クナクン)出身WOOSEUNG、 初の日本ファンミーティング開催決定！ 2026 WOOSEUNG 1st Fanmeeting in Osaka: [MAY BE] 大阪にて開催！待望の日本イベントに期待が高まる！",
      ko: "KNK(크나큰) 출신 WOOSEUNG, 첫 일본 팬미팅 개최 결정! 2026 WOOSEUNG 1st Fanmeeting in Osaka: [MAY BE] 오사카에서 개최! 기다리던 일본 이벤트에 기대가 높아진다!",
      en: "KNK's WOOSEUNG to Hold First Japan Fan Meeting in Osaka, '2026 WOOSEUNG 1st Fanmeeting in Osaka: [MAY BE]'"
    }
  },
  {
    id: "zelo-atpress-2026-04-01",
    artist: "ZELO",
    date: "2026-04-01",
    dateLabel: "2026.04.01",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/585699",
    title: {
      ja: "B.A.P出身ZELO、除隊後初の日本ファンコンサート開催決定！ 『2026 ZELO FANCONCERT [COMIGO:NEXT CHAPTER]in Japan』大阪で開催！ 待望の日本イベントに期待が高まる！",
      ko: "B.A.P 출신 ZELO, 제대 후 첫 일본 팬콘서트 개최 결정! 『2026 ZELO FANCONCERT [COMIGO:NEXT CHAPTER] in Japan』 오사카에서 개최! 기다리던 일본 이벤트에 기대가 높아진다!",
      en: "B.A.P's ZELO Announces First Japan Fan Concert After Discharge, '2026 ZELO FANCONCERT [COMIGO:NEXT CHAPTER] in Japan' in Osaka"
    }
  },
  {
    id: "zelo-zaikei-2026-04-01",
    artist: "ZELO",
    date: "2026-04-01",
    dateLabel: "2026.04.01",
    source: "財経新聞 プレスリリース",
    url: "https://www.zaikei.co.jp/releases/3373339/",
    title: {
      ja: "B.A.P出身ZELO、除隊後初の日本ファンコンサート開催決定！ 『2026 ZELO FANCONCERT [COMIGO:NEXT CHAPTER]in Japan』大阪で開催！ 待望の日本イベントに期待が高まる！",
      ko: "B.A.P 출신 ZELO, 제대 후 첫 일본 팬콘서트 개최 결정! 『2026 ZELO FANCONCERT [COMIGO:NEXT CHAPTER] in Japan』 오사카에서 개최! 기다리던 일본 이벤트에 기대가 높아진다!",
      en: "B.A.P's ZELO Announces First Japan Fan Concert After Discharge, '2026 ZELO FANCONCERT [COMIGO:NEXT CHAPTER] in Japan' in Osaka"
    }
  },
  {
    id: "zelo-kstyle-2026-04-01",
    artist: "ZELO",
    date: "2026-04-01",
    dateLabel: "2026.04.01",
    source: "Kstyle",
    url: "https://kstyle.com/article.ksn?articleNo=2277413",
    title: {
      ja: "元B.A.PのZELO、除隊後初の来日ファンコンサートが決定！5月に大阪で2Days開催",
      ko: "전 B.A.P의 ZELO, 제대 후 첫 방일 팬콘서트 결정! 5월 오사카에서 2DAYS 개최",
      en: "Former B.A.P Member ZELO to Hold First Japan Fan Concert Since Discharge — Two Days in Osaka in May"
    }
  },
  {
    id: "zelo-korepo-2026-04-01",
    artist: "ZELO",
    date: "2026-04-01",
    dateLabel: "2026.04.01",
    source: "Korepo",
    url: "https://korepo.com/archives/1652369",
    title: {
      ja: "B.A.P出身ZELO、除隊後初の日本ファンコンサート開催決定！ 『2026 ZELO FANCONCERT [COMIGO:NEXT CHAPTER]in Japan』大阪で開催！待望の日本イベントに期待が高まる！",
      ko: "B.A.P 출신 ZELO, 제대 후 첫 일본 팬콘서트 개최 결정! 『2026 ZELO FANCONCERT [COMIGO:NEXT CHAPTER] in Japan』 오사카에서 개최! 기다리던 일본 이벤트에 기대가 높아진다!",
      en: "B.A.P's ZELO Announces First Japan Fan Concert After Discharge, '2026 ZELO FANCONCERT [COMIGO:NEXT CHAPTER] in Japan' in Osaka"
    }
  },
  {
    id: "jinho-dear-you-atpress-2026-03-17",
    artist: "JINHO",
    date: "2026-03-17",
    dateLabel: "2026.03.17",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/580974",
    title: {
      ja: "PENTAGONのJINHO、日本ファンコンサート 『2026 JINHO FAN CONCERT “Dear. You” in JAPAN』 開催決定！！春にピッタリな甘く力強い歌声に注目！",
      ko: "PENTAGON의 JINHO, 일본 팬콘서트 『2026 JINHO FAN CONCERT “Dear. You” in JAPAN』 개최 결정!! 봄에 어울리는 달콤하고 힘찬 목소리에 주목!",
      en: "PENTAGON's JINHO to Hold '2026 JINHO FAN CONCERT \"Dear. You\" in JAPAN' This Spring"
    }
  },
  {
    id: "jinho-dear-you-zaikei-2026-03-17",
    artist: "JINHO",
    date: "2026-03-17",
    dateLabel: "2026.03.17",
    source: "財経新聞 プレスリリース",
    url: "https://www.zaikei.co.jp/releases/3351635/",
    title: {
      ja: "PENTAGONのJINHO、日本ファンコンサート 『2026 JINHO FAN CONCERT “Dear. You” in JAPAN』 開催決定！！春にピッタリな甘く力強い歌声に注目！",
      ko: "PENTAGON의 JINHO, 일본 팬콘서트 『2026 JINHO FAN CONCERT “Dear. You” in JAPAN』 개최 결정!! 봄에 어울리는 달콤하고 힘찬 목소리에 주목!",
      en: "PENTAGON's JINHO to Hold '2026 JINHO FAN CONCERT \"Dear. You\" in JAPAN' This Spring"
    }
  },
  {
    id: "jinho-dear-you-kstyle-2026-03-17",
    artist: "JINHO",
    date: "2026-03-17",
    dateLabel: "2026.03.17",
    source: "Kstyle",
    url: "https://kstyle.com/article.ksn?articleNo=2276715",
    title: {
      ja: "PENTAGON ジンホ、来日コンサートを4月より開催！バースデー記念の特別な公演に注目",
      ko: "PENTAGON 지노, 4월부터 방일 콘서트 개최! 생일 기념 특별 공연에 주목",
      en: "PENTAGON's JINHO to Start His Japan Concerts in April — a Special Birthday Celebration Show"
    }
  },
  {
    id: "jinho-dear-you-korepo-2026-03-17",
    artist: "JINHO",
    date: "2026-03-17",
    dateLabel: "2026.03.17",
    source: "Korepo",
    url: "https://korepo.com/archives/1646811",
    title: {
      ja: "「PENTAGON」JINHO（ジンホ）、日本ファンコンサート『2026 JINHO FAN CONCERT “Dear. You” in JAPAN』 開催決定！！春にピッタリな甘く力強い歌声に注目！",
      ko: "「PENTAGON」JINHO, 일본 팬콘서트 『2026 JINHO FAN CONCERT “Dear. You” in JAPAN』 개최 결정!! 봄에 어울리는 달콤하고 힘찬 목소리에 주목!",
      en: "PENTAGON's JINHO Announces '2026 JINHO FAN CONCERT \"Dear. You\" in JAPAN'"
    }
  },
  {
    id: "jung-dae-hyun-atpress-2026-02-24",
    artist: "JUNG DAE HYUN",
    date: "2026-02-24",
    dateLabel: "2026.02.24",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/575088",
    title: {
      ja: "B.A.P出身 デヒョン 2026 JUNG DAE HYUN FANMEETING IN JAPAN “BLOOMING” 東京・大阪にて開催決定！",
      ko: "B.A.P 출신 대현, 2026 JUNG DAE HYUN FANMEETING IN JAPAN “BLOOMING” 도쿄·오사카에서 개최 결정!",
      en: "B.A.P's Daehyun to Hold '2026 JUNG DAE HYUN FANMEETING IN JAPAN \"BLOOMING\"' in Tokyo and Osaka"
    }
  },
  {
    id: "jung-dae-hyun-zaikei-2026-02-24",
    artist: "JUNG DAE HYUN",
    date: "2026-02-24",
    dateLabel: "2026.02.24",
    source: "財経新聞 プレスリリース",
    url: "https://www.zaikei.co.jp/releases/3315807/",
    title: {
      ja: "B.A.P出身 デヒョン 2026 JUNG DAE HYUN FANMEETING IN JAPAN “BLOOMING” 東京・大阪にて開催決定！",
      ko: "B.A.P 출신 대현, 2026 JUNG DAE HYUN FANMEETING IN JAPAN “BLOOMING” 도쿄·오사카에서 개최 결정!",
      en: "B.A.P's Daehyun to Hold '2026 JUNG DAE HYUN FANMEETING IN JAPAN \"BLOOMING\"' in Tokyo and Osaka"
    }
  },
  {
    id: "jung-dae-hyun-kstyle-2026-02-24",
    artist: "JUNG DAE HYUN",
    date: "2026-02-24",
    dateLabel: "2026.02.24",
    source: "Kstyle",
    url: "https://kstyle.com/article.ksn?articleNo=2275799",
    title: {
      ja: "B.A.P出身デヒョン、3月に来日ファンミーティングが決定！東京・大阪にて開催",
      ko: "B.A.P 출신 대현, 3월 방일 팬미팅 결정! 도쿄·오사카에서 개최",
      en: "B.A.P's Daehyun to Hold Japan Fan Meetings in Tokyo and Osaka in March"
    }
  },
  {
    id: "jung-dae-hyun-kanpen-2026-02-24",
    artist: "JUNG DAE HYUN",
    date: "2026-02-24",
    dateLabel: "2026.02.24",
    source: "韓ペン（Kanpen）",
    url: "https://kanpen.asia/archives/100219",
    title: {
      ja: "【チャン・デヒョン】B.A.P出身 デヒョン 「 2026 JUNG DAE HYUN FANMEETING IN JAPAN “BLOOMING”」 東京・大阪にて3月に開催決定！ファン待望の日本公演に期待が高まる！",
      ko: "【정대현】B.A.P 출신 대현 「2026 JUNG DAE HYUN FANMEETING IN JAPAN “BLOOMING”」 도쿄·오사카에서 3월 개최 결정! 팬들이 기다리던 일본 공연에 기대가 높아진다!",
      en: "[JUNG DAE HYUN] B.A.P's Daehyun to Bring '2026 JUNG DAE HYUN FANMEETING IN JAPAN \"BLOOMING\"' to Tokyo and Osaka in March"
    }
  },
  {
    id: "kik-atpress-2026-02-04",
    artist: "KIK",
    date: "2026-02-04",
    dateLabel: "2026.02.04",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/572405",
    title: {
      ja: "韓国発ロックバンドユニット〈KIK〉 2026年3月、東京・大阪にて初のJAPAN単独公演開催決定！ 【KIK Asia Tour 2026】",
      ko: "한국발 록 밴드 유닛 〈KIK〉, 2026년 3월 도쿄·오사카에서 첫 JAPAN 단독 공연 개최 결정! 【KIK Asia Tour 2026】",
      en: "Korean Rock Band Unit KIK to Hold First Solo Japan Shows in Tokyo and Osaka in March 2026 — 'KIK Asia Tour 2026'"
    }
  },
  {
    id: "kik-zaikei-2026-02-04",
    artist: "KIK",
    date: "2026-02-04",
    dateLabel: "2026.02.04",
    source: "財経新聞 プレスリリース",
    url: "https://www.zaikei.co.jp/releases/3289682/",
    title: {
      ja: "韓国発ロックバンドユニット〈KIK〉 2026年3月、東京・大阪にて初のJAPAN単独公演開催決定！ 【KIK Asia Tour 2026】",
      ko: "한국발 록 밴드 유닛 〈KIK〉, 2026년 3월 도쿄·오사카에서 첫 JAPAN 단독 공연 개최 결정! 【KIK Asia Tour 2026】",
      en: "Korean Rock Band Unit KIK to Hold First Solo Japan Shows in Tokyo and Osaka in March 2026 — 'KIK Asia Tour 2026'"
    }
  },
  {
    id: "kik-kstyle-2026-02-04",
    artist: "KIK",
    date: "2026-02-04",
    dateLabel: "2026.02.04",
    source: "Kstyle",
    url: "https://kstyle.com/article.ksn?articleNo=2274934",
    title: {
      ja: "PENTAGON ウソク率いるバンドKIK、3月に東京・大阪にて初の日本単独公演が決定！",
      ko: "PENTAGON 우석이 이끄는 밴드 KIK, 3월 도쿄·오사카에서 첫 일본 단독 공연 결정!",
      en: "KIK, the Band Led by PENTAGON's Wooseok, to Make Their Solo Japan Debut in Tokyo and Osaka in March"
    }
  },
  {
    id: "kik-korepo-2026-02-04",
    artist: "KIK",
    date: "2026-02-04",
    dateLabel: "2026.02.04",
    source: "Korepo",
    url: "https://korepo.com/archives/1633911",
    title: {
      ja: "韓国発ロックバンドユニット〈KIK〉 2026年3月、東京・大阪にて初のJAPAN単独公演開催決定！ 【KIK Asia Tour 2026】",
      ko: "한국발 록 밴드 유닛 〈KIK〉, 2026년 3월 도쿄·오사카에서 첫 JAPAN 단독 공연 개최 결정! 【KIK Asia Tour 2026】",
      en: "Korean Rock Band Unit KIK to Hold First Solo Japan Shows in Tokyo and Osaka in March 2026 — 'KIK Asia Tour 2026'"
    }
  },
  /* ---------- 2018-2025 past shows ---------- */
  {
    id: "jinho-winter-bloom-atpress-2025-12-24",
    artist: "JINHO",
    date: "2025-12-24",
    dateLabel: "2025.12.24",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/565760",
    title: {
      ja: "PENTAGON JINHO日本ファンコンサート「2026 JINHO FAN-CON “WINTER BLOOM” IN JAPAN」開催決定！",
      ko: "PENTAGON JINHO 일본 팬콘서트 「2026 JINHO FAN-CON “WINTER BLOOM” IN JAPAN」 개최 결정!",
      en: "PENTAGON's JINHO Announces Japan Fan Concert '2026 JINHO FAN-CON WINTER BLOOM IN JAPAN'"
    }
  },
  {
    id: "hayeon-korepo-2025-11-21",
    artist: "HAYEON",
    date: "2025-11-21",
    dateLabel: "2025.11.21",
    source: "Korepo",
    url: "https://korepo.com/archives/1610273",
    title: {
      ja: "HAYEON、日本で初の大阪単独公演開催決定！ “HAYEON – The First Bloom in Osaka”",
      ko: "HAYEON, 일본 첫 오사카 단독 공연 개최 결정! “HAYEON – The First Bloom in Osaka”",
      en: "HAYEON to Hold First Solo Show in Osaka — 'HAYEON – The First Bloom in Osaka'"
    }
  },
  {
    id: "lim-seul-ong-korepo-2025-11-12",
    artist: "LIM SEUL-ONG",
    date: "2025-11-12",
    dateLabel: "2025.11.12",
    source: "Korepo",
    url: "https://korepo.com/archives/1607134",
    title: {
      ja: "『2AM』イム・スロン、2025年ソロアジアツアー開催中！ 東京＆大阪は12月に合計4回公演「ONGBOARDING」",
      ko: "『2AM』임슬옹, 2025년 솔로 아시아 투어 개최 중! 도쿄·오사카 12월 총 4회 공연 「ONGBOARDING」",
      en: "2AM's Lim Seul-ong on His 2025 Asia Tour — Four Shows in Tokyo and Osaka in December"
    }
  },
  {
    id: "lim-seul-ong-atpress-2025-11-06",
    artist: "LIM SEUL-ONG",
    date: "2025-11-06",
    dateLabel: "2025.11.06",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/555722",
    title: {
      ja: "『2AM』イム・スロンが2025年ソロアジアツアー開催中！ 東京＆大阪は12月に合計4回の公演を開催予定",
      ko: "『2AM』임슬옹, 2025년 솔로 아시아 투어 개최 중! 도쿄·오사카 12월 총 4회 공연 예정",
      en: "2AM's Lim Seul-ong Continues 2025 Asia Tour with Four December Shows in Tokyo and Osaka"
    }
  },
  {
    id: "hanse-autumn-korepo-2025-10-24",
    artist: "HANSE",
    date: "2025-10-24",
    dateLabel: "2025.10.24",
    source: "Korepo",
    url: "https://korepo.com/archives/1601045",
    title: {
      ja: "VICTON出身HANSE（ハンセ）、10月に大阪で「HANSE JAPAN LIVE 2025 AUTUMN」開催決定！",
      ko: "VICTON 출신 HANSE(한세), 10월 오사카에서 「HANSE JAPAN LIVE 2025 AUTUMN」 개최 결정!",
      en: "VICTON's HANSE to Bring 'HANSE JAPAN LIVE 2025 AUTUMN' to Osaka in October"
    }
  },
  {
    id: "hanse-autumn-prtimes-2025-10-23",
    artist: "HANSE",
    date: "2025-10-23",
    dateLabel: "2025.10.23",
    source: "PR TIMES",
    url: "https://prtimes.jp/main/html/rd/p/000000004.000058279.html",
    title: {
      ja: "VICTON出身HANSE（ハンセ）、10月に大阪にてライブ開催決定！「HANSE JAPAN LIVE 2025 AUTUMN」",
      ko: "VICTON 출신 HANSE(한세), 10월 오사카 라이브 개최 결정! 「HANSE JAPAN LIVE 2025 AUTUMN」",
      en: "VICTON's HANSE Announces Osaka Live 'HANSE JAPAN LIVE 2025 AUTUMN' for October"
    }
  },
  {
    id: "crazangel-korepo-2025-08-28",
    artist: "CRAZANGEL",
    date: "2025-08-28",
    dateLabel: "2025.08.28",
    source: "Korepo",
    url: "https://korepo.com/archives/1583542",
    title: {
      ja: "韓国出身4人組ガールズグループ「CRAZANGEL」初来日、入場無料の「CRAZANGEL JAPAN PRE-DEBUT SHOWCASE」開催",
      ko: "한국 출신 4인조 걸그룹 「CRAZANGEL」 첫 방일, 입장 무료 「CRAZANGEL JAPAN PRE-DEBUT SHOWCASE」 개최",
      en: "CRAZANGEL to Make Their Japan Debut with Free 'CRAZANGEL JAPAN PRE-DEBUT SHOWCASE'"
    }
  },
  {
    id: "crazangel-kstyle-2025-08-28",
    artist: "CRAZANGEL",
    date: "2025-08-28",
    dateLabel: "2025.08.28",
    source: "Kstyle",
    url: "https://kstyle.com/article.ksn?articleNo=2267041",
    title: {
      ja: "CrazAngelが初来日！入場無料のショーケースライブを8月30日＆31日に開催",
      ko: "CrazAngel 첫 방일! 입장 무료 쇼케이스 라이브를 8월 30일·31일 개최",
      en: "CrazAngel Visits Japan for the First Time — Free Showcase Live on 30–31 August"
    }
  },
  {
    id: "ken-tokyo-atpress-2025-07-02",
    artist: "KEN",
    date: "2025-07-02",
    dateLabel: "2025.07.02",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/441345",
    title: {
      ja: "VIXX KEN 大阪に続き東京公演開催が決定！「2025 KEN MEET&GREET in Tokyo」",
      ko: "VIXX KEN, 오사카에 이어 도쿄 공연 개최 결정! 「2025 KEN MEET&GREET in Tokyo」",
      en: "VIXX's KEN Adds Tokyo Dates to '2025 KEN MEET&GREET in Tokyo' After Osaka"
    }
  },
  {
    id: "epts-ookini-korepo-2025-06-13",
    artist: "EPIC TRAVELS",
    date: "2025-06-13",
    dateLabel: "2025.06.13",
    source: "Korepo",
    url: "https://korepo.com/archives/1558857",
    title: {
      ja: "EPIC TRAVELS（EPTS）スペシャルライブ＆ファンミーティングが大阪で開催決定！“2025 EPTS SPECIAL LIVE & FANMEETING ‘OOKINI′”",
      ko: "EPIC TRAVELS(EPTS) 스페셜 라이브 & 팬미팅 오사카 개최 결정! “2025 EPTS SPECIAL LIVE & FANMEETING ‘OOKINI′”",
      en: "EPIC TRAVELS (EPTS) to Hold Special Live & Fan Meeting in Osaka"
    }
  },
  {
    id: "epts-ookini-atpress-2025-06-13",
    artist: "EPIC TRAVELS",
    date: "2025-06-13",
    dateLabel: "2025.06.13",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/439296",
    title: {
      ja: "EPIC TRAVELS（EPTS）スペシャルライブ＆ファンミーティングが大阪で開催決定！「2025 EPTS SPECIAL LIVE & FANMEETING 'OOKINI'」",
      ko: "EPIC TRAVELS(EPTS) 스페셜 라이브 & 팬미팅 오사카 개최 결정! 「2025 EPTS SPECIAL LIVE & FANMEETING 'OOKINI'」",
      en: "EPIC TRAVELS (EPTS) Announce Osaka Special Live & Fan Meeting '2025 EPTS SPECIAL LIVE & FANMEETING OOKINI'"
    }
  },
  {
    id: "hanse-june-zaikei-2025-06-02",
    artist: "HANSE",
    date: "2025-06-02",
    dateLabel: "2025.06.02",
    source: "財経新聞",
    url: "https://www.zaikei.co.jp/releases/2950314/",
    title: {
      ja: "VICTON出身 HANSE（ハンセ）、6月にファンイベントの開催が決定！",
      ko: "VICTON 출신 HANSE(한세), 6월 팬 이벤트 개최 결정!",
      en: "VICTON's HANSE to Hold Fan Events in June"
    }
  },
  {
    id: "choi-sung-yun-atpress-2025-05-27",
    artist: "CHOI SUNG YUN",
    date: "2025-05-27",
    dateLabel: "2025.05.27",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/437288",
    title: {
      ja: "CHOI SUNG YUN（チェ・ソンユン）THE 1ST FAN MEETING “ALL about Yun in OSAKA”と“TOKYO”開催が決定！",
      ko: "CHOI SUNG YUN(최성윤) THE 1ST FAN MEETING “ALL about Yun in OSAKA”·“TOKYO” 개최 결정!",
      en: "CHOI SUNG YUN to Hold 'THE 1ST FAN MEETING ALL about Yun' in Osaka and Tokyo"
    }
  },
  {
    id: "ehyuk-atpress-2025-03-31",
    artist: "E.HYUK",
    date: "2025-03-31",
    dateLabel: "2025.03.31",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/431563",
    title: {
      ja: "NORAZO出身のE.HYUK、大阪で単独公演が確定！「E.HYUK JAPAN LIVE 2025」",
      ko: "NORAZO 출신 E.HYUK, 오사카 단독 공연 확정! 「E.HYUK JAPAN LIVE 2025」",
      en: "NORAZO's E.HYUK Confirms Solo Show in Osaka — 'E.HYUK JAPAN LIVE 2025'"
    }
  },
  {
    id: "wooseok-korepo-2025-03-30",
    artist: "WOOSEOK",
    date: "2025-03-30",
    dateLabel: "2025.03.30",
    source: "Korepo",
    url: "https://korepo.com/archives/1533311",
    title: {
      ja: "PENTAGON出身WOOSEOK（ウソク）、フルバンド公演'火(花)'が大阪で4月5日・6日に開催決定！",
      ko: "PENTAGON 출신 WOOSEOK(우석), 풀밴드 공연 '火(花)' 오사카 4월 5일·6일 개최 결정!",
      en: "PENTAGON's WOOSEOK Brings Full-Band Show 'Hwa' to Osaka on 5–6 April"
    }
  },
  {
    id: "wooseok-atpress-2025-03-29",
    artist: "WOOSEOK",
    date: "2025-03-29",
    dateLabel: "2025.03.29",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/431307",
    title: {
      ja: "PENTAGON出身のWOOSEOK、フルバンド公演'火(花)'が大阪で4月5日・6日に開催決定！",
      ko: "PENTAGON 출신 WOOSEOK, 풀밴드 공연 '火(花)' 오사카 4월 5일·6일 개최 결정!",
      en: "PENTAGON's WOOSEOK to Perform Full-Band Show 'Hwa' in Osaka on 5–6 April"
    }
  },
  {
    id: "ken-osaka-korepo-2025-03-22",
    artist: "KEN",
    date: "2025-03-22",
    dateLabel: "2025.03.22",
    source: "Korepo",
    url: "https://korepo.com/archives/1530743",
    title: {
      ja: "VIXX KEN（ケン）、4月に大阪で単独イベント開催決定!!“2025 KEN MEET&GREET in Osaka”",
      ko: "VIXX KEN, 4월 오사카 단독 이벤트 개최 결정!! “2025 KEN MEET&GREET in Osaka”",
      en: "VIXX's KEN to Hold Solo Event in Osaka in April — '2025 KEN MEET&GREET in Osaka'"
    }
  },
  {
    id: "ken-osaka-atpress-2025-03-21",
    artist: "KEN",
    date: "2025-03-21",
    dateLabel: "2025.03.21",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/430341",
    title: {
      ja: "VIXX KEN、4月に大阪で単独イベント開催決定!!“2025 KEN MEET&GREET in Osaka”",
      ko: "VIXX KEN, 4월 오사카 단독 이벤트 개최 결정!! “2025 KEN MEET&GREET in Osaka”",
      en: "VIXX's KEN Announces April Solo Event in Osaka — '2025 KEN MEET&GREET in Osaka'"
    }
  },
  {
    id: "jung-seungwon-atpress-2025-02-21",
    artist: "JUNG SEUNGWON",
    date: "2025-02-21",
    dateLabel: "2025.02.21",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/427015",
    title: {
      ja: "チョン・スンウォン、2025年3月に日本公演が確定！",
      ko: "정승원(チョン・スンウォン), 2025년 3월 일본 공연 확정!",
      en: "JUNG SEUNGWON Confirms Japan Shows in March 2025"
    }
  },
  {
    id: "sion-atpress-2025-01-08",
    artist: "SION",
    date: "2025-01-08",
    dateLabel: "2025.01.08",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/421970",
    title: {
      ja: "シオン（Sion）、2025年2月に初の日本単独公演が確定！",
      ko: "시온(Sion), 2025년 2월 첫 일본 단독 공연 확정!",
      en: "SION Confirms First Solo Show in Japan for February 2025"
    }
  },
  {
    id: "zior-park-atpress-2024-12-23",
    artist: "ZIOR PARK",
    date: "2024-12-23",
    dateLabel: "2024.12.23",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/421384",
    title: {
      ja: "ZIOR PARK、2025年2月に大阪で初の日本公演が確定！「REST IN PEACE ZIOR PARK IN JAPAN」",
      ko: "ZIOR PARK, 2025년 2월 오사카 첫 일본 공연 확정! 「REST IN PEACE ZIOR PARK IN JAPAN」",
      en: "ZIOR PARK Sets First Japan Show in Osaka for February 2025 — 'REST IN PEACE ZIOR PARK IN JAPAN'"
    }
  },
  {
    id: "kr-train-ballad-korepo-2024-12-19",
    artist: "KR TRAIN",
    date: "2024-12-19",
    dateLabel: "2024.12.19",
    source: "Korepo",
    url: "https://korepo.com/archives/1501465",
    title: {
      ja: "ボムジン、ジェイミー、パク・ヒョンギュ、イ・バダ出演「KR TRAIN」バラード公演を2025年1月に開催",
      ko: "범진, 제이미, 박현규, 이바다 출연 「KR TRAIN」 발라드 공연 2025년 1월 개최",
      en: "BUMJIN, Jamie, Park Hyun-kyu and Lee Bada to Headline 'KR TRAIN' Ballad Shows in January 2025"
    }
  },
  {
    id: "high4-atpress-2024-11-27",
    artist: "HIGH4",
    date: "2024-11-27",
    dateLabel: "2024.11.27",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/418427",
    title: {
      ja: "HIGH4（ハイフォー）待望の復活「HIGH4 WAVE」JAPAN LIVE in OSAKA",
      ko: "HIGH4의 복귀 「HIGH4 WAVE」 JAPAN LIVE in OSAKA",
      en: "HIGH4 Return with 'HIGH4 WAVE' Japan Live in Osaka"
    }
  },
  {
    id: "unicode-korepo-2024-10-30",
    artist: "UNICODE",
    date: "2024-10-30",
    dateLabel: "2024.10.30",
    source: "Korepo",
    url: "https://korepo.com/archives/1483765",
    title: {
      ja: "全員日本人の新人K-POPアイドル「UNICODE」初の東京・大阪ツアー『TOGETHER UNICODE』が決定！",
      ko: "전원 일본인 신인 K-POP 아이돌 「UNICODE」 첫 도쿄·오사카 투어 『TOGETHER UNICODE』 개최 결정!",
      en: "All-Japanese K-POP Group UNICODE Announce First Tokyo–Osaka Tour 'TOGETHER UNICODE'"
    }
  },
  {
    id: "kr-train-hiphop-korepo-2024-10-03",
    artist: "KR TRAIN",
    date: "2024-10-03",
    dateLabel: "2024.10.03",
    source: "Korepo",
    url: "https://korepo.com/archives/1474199",
    title: {
      ja: "SLEEPY、U-Kwon、Brown Tigger出演『KR TRAIN FOR OSAKA, HIPHOP STATION VOL.1』を11/15・11/17に開催",
      ko: "SLEEPY, U-Kwon, Brown Tigger 출연 『KR TRAIN FOR OSAKA, HIPHOP STATION VOL.1』 11/15·11/17 개최",
      en: "SLEEPY, U-Kwon and Brown Tigger to Headline 'KR TRAIN FOR OSAKA, HIPHOP STATION VOL.1' on 15 & 17 November"
    }
  },
  {
    id: "friends-atpress-2024-09-26",
    artist: "WOOSEOK",
    date: "2024-09-26",
    dateLabel: "2024.09.26",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/411553",
    title: {
      ja: "PENTAGON出身のウソクが手掛ける『FRIENDS Vol.1 Presented by WOOSEOK』、10月22日東京で開催決定！",
      ko: "PENTAGON 출신 우석이 기획하는 『FRIENDS Vol.1 Presented by WOOSEOK』, 10월 22일 도쿄 개최 결정!",
      en: "WOOSEOK Presents 'FRIENDS Vol.1 Presented by WOOSEOK' in Tokyo on 22 October"
    }
  },
  {
    id: "lee-seong-jong-atpress-2024-08-20",
    artist: "LEE SEONG JONG",
    date: "2024-08-20",
    dateLabel: "2024.08.20",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/406276",
    title: {
      ja: "INFINITEのマンネ、ソンジョン待望の来日公演が決定！「2024 LEE SEONG JONG ASIA TOUR ＜もう一度＞ IN OSAKA」",
      ko: "INFINITE 막내 성종, 기다리던 방일 공연 결정! 「2024 LEE SEONG JONG ASIA TOUR ＜もう一度＞ IN OSAKA」",
      en: "INFINITE's LEE SEONG JONG Announces Japan Show '2024 LEE SEONG JONG ASIA TOUR: Once Again in Osaka'"
    }
  },
  {
    id: "choi-seon-atpress-2024-08-06",
    artist: "CHOI SE-ON",
    date: "2024-08-06",
    dateLabel: "2024.08.06",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/405458",
    title: {
      ja: "【I-LAND SEASON1】出演のCHOI SE-ON来日決定！「2024 CHOI SE-ON 1st JAPAN FANMEETING」",
      ko: "【I-LAND SEASON1】 출연 CHOI SE-ON 방일 결정! 「2024 CHOI SE-ON 1st JAPAN FANMEETING」",
      en: "I-LAND Season 1's CHOI SE-ON to Visit Japan for '2024 CHOI SE-ON 1st JAPAN FANMEETING'"
    }
  },
  {
    id: "moon-hee-ok-korepo-2024-08-06",
    artist: "MOON HEE OK",
    date: "2024-08-06",
    dateLabel: "2024.08.06",
    source: "Korepo",
    url: "https://korepo.com/archives/1452804",
    title: {
      ja: "韓国トロット界の女四天王ムン・ヒオク、大阪での来日公演が決定！「MOON HEE OK JAPAN LIVE 2024」",
      ko: "한국 트로트계 여성 4대 천왕 문희옥, 오사카 방일 공연 결정! 「MOON HEE OK JAPAN LIVE 2024」",
      en: "Trot Star MOON HEE OK to Make Her Japan Debut in Osaka — 'MOON HEE OK JAPAN LIVE 2024'"
    }
  },
  {
    id: "wooseok-bulmung-korepo-2024-02-10",
    artist: "WOOSEOK",
    date: "2024-02-10",
    dateLabel: "2024.02.10",
    source: "Korepo",
    url: "https://korepo.com/archives/1390007",
    title: {
      ja: "PENTAGON出身ウソク、日本初の単独ファンミーティング『WOOSEOK 2024 JAPAN FAN MEETING “BULMUNG”』",
      ko: "PENTAGON 출신 우석, 일본 첫 단독 팬미팅 『WOOSEOK 2024 JAPAN FAN MEETING “BULMUNG”』",
      en: "PENTAGON's WOOSEOK to Hold First Solo Fan Meeting in Japan — 'WOOSEOK 2024 JAPAN FAN MEETING BULMUNG'"
    }
  },
  {
    id: "lim-youngmin-xmas-atpress-2023-12-25",
    artist: "LIM YOUNG MIN",
    date: "2023-12-25",
    dateLabel: "2023.12.25",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/380285",
    title: {
      ja: "LIM YOUNG MIN、日本で誕生日にファンミーティング＆コンサート『2023 #LIMYOUNGMIN BIRTHDAY & CHRISTMAS』が開催決定！",
      ko: "LIM YOUNG MIN, 일본에서 생일에 팬미팅 & 콘서트 『2023 #LIMYOUNGMIN BIRTHDAY & CHRISTMAS』 개최 결정!",
      en: "LIM YOUNG MIN to Celebrate His Birthday with '2023 #LIMYOUNGMIN BIRTHDAY & CHRISTMAS' in Japan"
    }
  },
  {
    id: "lee-youngji-atpress-2023-12-15",
    artist: "LEE YOUNGJI",
    date: "2023-12-15",
    dateLabel: "2023.12.15",
    source: "@Press",
    url: "https://www.atpress.ne.jp/news/379459",
    title: {
      ja: "MZ世代を代表するアーティスト“LEE YOUNGJI（イ・ヨンジ）”、LEE YOUNGJI 1st ASIA TOUR \"THE MAIN CHARACTER\"-TOKYO開催決定！",
      ko: "MZ세대를 대표하는 아티스트 “LEE YOUNGJI(이영지)”, LEE YOUNGJI 1st ASIA TOUR \"THE MAIN CHARACTER\"-TOKYO 개최 결정!",
      en: "LEE YOUNGJI Announces 'LEE YOUNGJI 1st ASIA TOUR THE MAIN CHARACTER – Tokyo'"
    }
  },
  {
    id: "lim-youngmin-kstyle-2023-10-18",
    artist: "LIM YOUNG MIN",
    date: "2023-10-18",
    dateLabel: "2023.10.18",
    source: "Kstyle",
    url: "https://kstyle.com/article.ksn?articleNo=2227458",
    title: {
      ja: "元AB6IX イム・ヨンミン、ソロとして初！日本で単独ファンミーティング＆コンサートを11月に開催",
      ko: "전 AB6IX 임영민, 솔로로서 첫! 일본 단독 팬미팅 & 콘서트 11월 개최",
      en: "Ex-AB6IX LIM YOUNG MIN to Hold First Solo Fan Meeting & Concert in Japan in November"
    }
  },
  {
    id: "lim-youngmin-korepo-2023-10-18",
    artist: "LIM YOUNG MIN",
    date: "2023-10-18",
    dateLabel: "2023.10.18",
    source: "Korepo",
    url: "https://korepo.com/archives/1350395",
    title: {
      ja: "LIM YOUNG MINが、ソロとして日本で初の単独ファンミーティング＆コンサートを11月に開催！",
      ko: "LIM YOUNG MIN, 솔로로서 일본 첫 단독 팬미팅 & 콘서트 11월 개최!",
      en: "LIM YOUNG MIN Announces First Solo Fan Meeting & Concert in Japan for November"
    }
  },
  {
    id: "xenot-2018-kstyle-2018-11-02",
    artist: "XENO-T",
    date: "2018-11-02",
    dateLabel: "2018.11.02",
    source: "Kstyle",
    url: "https://kstyle.com/article.ksn?articleNo=2104145",
    title: {
      ja: "XENO-T、12月東京・大阪にてライブ＆ファンミーティング開催決定！今年のクリスマスは彼らと一緒に",
      ko: "XENO-T, 12월 도쿄·오사카 라이브 & 팬미팅 개최 결정! 올 크리스마스는 그들과 함께",
      en: "XENO-T to Hold Live & Fan Meeting in Tokyo and Osaka in December — Christmas with XENO-T"
    }
  },
  {
    id: "romeo-2018-korepo-2018-10-30",
    artist: "ROMEO",
    date: "2018-10-30",
    dateLabel: "2018.10.30",
    source: "Korepo",
    url: "https://korepo.com/archives/517229",
    title: {
      ja: "「ROMEO 2018 LIVE -Christmas Time！-」開催のお知らせ",
      ko: "「ROMEO 2018 LIVE -Christmas Time!-」 개최 안내",
      en: "ROMEO Announce 'ROMEO 2018 LIVE -Christmas Time!-'"
    }
  },
  {
    id: "klovers-fes-2018-kstyle-2018-08-27",
    artist: "K-LOVERS FES",
    date: "2018-08-27",
    dateLabel: "2018.08.27",
    source: "Kstyle",
    url: "https://kstyle.com/article.ksn?articleNo=2099815",
    title: {
      ja: "MR.MR＆ROMEO、大阪で開催される「K-LOVERS FES 2018」出演が決定！",
      ko: "MR.MR & ROMEO, 오사카에서 열리는 「K-LOVERS FES 2018」 출연 결정!",
      en: "MR.MR & ROMEO Confirmed for 'K-LOVERS FES 2018' in Osaka"
    }
  }
];

const GUIDES = [
  {
    ja: { t: "チケットについて", li: ["ご購入後のキャンセル・払い戻し・公演日の変更はできません。", "ご入場にはチケットが必要です。紛失・破損の場合も再発行はできません。", "3歳未満のお子様はご入場いただけません。", "お一人様4枚までご購入いただけます（公演により異なります）。", "会場の構造上、ステージが見えにくい席となる場合があります。", "チケットの転売・譲渡はできません。営利目的の転売はチケット不正転売禁止法により禁止されています。"] },
    ko: { t: "티켓 안내", li: ["구매 후 취소·환불·공연일 변경은 불가합니다.", "입장에는 티켓이 필요하며, 분실·훼손 시에도 재발급되지 않습니다.", "만 3세 미만은 입장할 수 없습니다.", "1인당 4매까지 구매할 수 있습니다(공연별로 다를 수 있음).", "공연장 구조상 무대가 잘 보이지 않는 좌석이 있을 수 있습니다.", "티켓의 전매·양도는 할 수 없습니다. 영리 목적의 전매는 일본 「티켓 부정전매금지법」으로 금지되어 있습니다."] },
    en: { t: "Tickets", li: ["Cancellations, refunds and date changes are not possible after purchase.", "A ticket is required for entry. Lost or damaged tickets cannot be reissued.", "Children under 3 are not admitted.", "Up to 4 tickets per person (varies by show).", "Some seats may have a restricted view of the stage.", "Tickets may not be resold or transferred. Resale for profit is prohibited under Japan’s Ticket Resale Prohibition Act."] },
  },
  {
    ja: { t: "特典会について", li: ["特典会への参加には、当日配布の参加券と有効な特典券が必要です。", "特典券は有料で、各公演の当日のみ有効です。", "列の往復や、繰り返しの並び直しは禁止です。", "特典券の購入枚数には上限があります。"] },
    ko: { t: "특전회 안내", li: ["특전회 참가에는 당일 배포되는 참가권과 유효한 특전권이 필요합니다.", "특전권은 유료이며, 각 공연 당일만 유효합니다.", "줄을 왕복하거나 반복해서 다시 서는 행위는 금지됩니다.", "특전권 구매 매수에는 상한이 있습니다."] },
    en: { t: "Fan events", li: ["Entry to a fan event requires the participation ticket handed out on the day and a valid event ticket.", "Event tickets are paid and valid only on the day of each show.", "Returning to the queue or re-queuing repeatedly is not allowed.", "There is a purchase limit on event tickets."] },
  },
  {
    ja: { t: "撮影について", li: ["スマートフォン撮影はスタッフが行います。画面録画機能とLive Photosは使用できません。", "撮影前にスタッフが端末の設定を確認します。", "ポーズは撮影前に決めてください。撮り直しは原則できません。", "アーティストへの過度な身体接触や、持ち物を持たせての撮影はできません。"] },
    ko: { t: "촬영 안내", li: ["스마트폰 촬영은 스태프가 진행합니다. 화면 녹화 기능과 Live Photos는 사용할 수 없습니다.", "촬영 전 스태프가 기기 설정을 확인합니다.", "포즈는 촬영 전에 정해 주세요. 원칙적으로 다시 찍을 수 없습니다.", "아티스트와 과도한 신체 접촉, 소지품을 들려주는 촬영은 할 수 없습니다."] },
    en: { t: "Photos", li: ["Staff take smartphone photos. Screen recording and Live Photos are not allowed.", "Staff check your device settings before shooting.", "Decide your pose beforehand. Retakes are generally not possible.", "No excessive physical contact with the artist, and no posing with personal items."] },
  },
  {
    ja: { t: "サイン会について", li: ["A5サイズのサインカード、またはA4サイズまでの私物にサインします。", "お名前を入れる場合は、事前にメモに書いてスタッフへお渡しください。", "ご本人のみ参加できます。ご同伴の方は参加できません。"] },
    ko: { t: "사인회 안내", li: ["A5 사이즈 사인 카드 또는 A4 사이즈까지의 소지품에 사인합니다.", "이름을 적는 경우 미리 메모에 적어 스태프에게 전달해 주세요.", "본인만 참여할 수 있으며 동반자는 참여할 수 없습니다."] },
    en: { t: "Signings", li: ["We sign A5 sign cards or personal items up to A4 size.", "If you would like your name written, write it on a note beforehand and hand it to staff.", "Only the ticket holder may take part; companions cannot join."] },
  },
  {
    ja: { t: "公演中のマナー", li: ["公演中の録音・録画・撮影は禁止です（主催者が認めた場合を除く）。", "特典会の撮影ルールは公演ごとに異なります。各公演の案内と当日の会場スタッフの指示に従ってください。", "泥酔状態でのご入場、および会場内での飲酒はご遠慮ください。", "お荷物を置いて席を取る行為は禁止です。", "他のお客様の視界を遮る行為、出演者へのやじや話しかけはご遠慮ください。"] },
    ko: { t: "공연 중 매너", li: ["공연 중 녹음·녹화·촬영은 금지입니다(주최자가 허용한 경우 제외).", "특전회 촬영 규칙은 공연마다 다릅니다. 각 공연 안내와 당일 현장 스태프의 안내를 따라 주세요.", "만취 상태로 입장하거나 공연장 안에서 음주하는 것은 삼가 주세요.", "짐을 놓아 자리를 맡는 행위는 금지입니다.", "다른 관객의 시야를 가리는 행위, 출연자에게 야유하거나 말을 거는 행위는 삼가 주세요."] },
    en: { t: "During the show", li: ["Recording, filming and photography during the show are prohibited unless the organiser announces otherwise.", "Fan-event photo rules differ by show — follow each show's notice and the venue staff's instructions on the day.", "Do not enter intoxicated or drink excessively inside the venue.", "Saving seats with bags or belongings is not allowed.", "Do not block other guests' view or shout at the performers."] },
  },
  {
    ja: { t: "プレゼント・差し入れ", li: ["現金、生き物、電子機器、手作りの食品、生もの、宗教関連の品、大きすぎる・重すぎる物はお受けできません。", "開封済み・使用済みの品物はお受けできません。", "お受けできない品物は会場で処分します。返却はできません。"] },
    ko: { t: "선물·서포트", li: ["현금, 살아있는 동물·곤충, 전자기기, 직접 만든 음식, 날것, 종교 관련 물품, 너무 크거나 무거운 물품은 받을 수 없습니다.", "개봉했거나 사용한 물품은 받을 수 없습니다.", "받을 수 없는 물품은 현장에서 폐기하며 반환하지 않습니다."] },
    en: { t: "Gifts and support", li: ["We cannot accept cash, living creatures, electronics, homemade food, fresh or raw food, religious items, or items that are too large or heavy.", "Opened or used items cannot be accepted.", "Items we cannot accept are disposed of at the venue and cannot be returned."] },
  },
  {
    ja: { t: "入場・禁止事項", li: ["入場チケット・特典券のコピーや偽造は固く禁止します。", "他のお客様への迷惑行為、勧誘・宣伝行為はご遠慮ください。", "スタッフの指示に従えない場合、ご退場いただくことがあります。"] },
    ko: { t: "입장·금지 사항", li: ["입장권·특전권의 복사나 위조는 엄격히 금지합니다.", "다른 관객에게 피해를 주는 행위, 권유·홍보 행위는 삼가 주세요.", "스태프의 안내에 따르지 않을 경우 퇴장을 요청할 수 있습니다."] },
    en: { t: "Entry and prohibited conduct", li: ["Copying or forging entry tickets or event tickets is strictly prohibited.", "Please do not disturb other guests or solicit or promote other events.", "Guests who do not follow staff instructions may be asked to leave."] },
  },
];

/* ---------- stand flowers & balloons ---------- */
const STAND_RULES = [
  {
    ja: { t: "対象となる公演", d: "プラスウインが主催するアーティストイベントのみ受け付けます。他会場のレンタルイベントは対象外です。主催者様へ直接お問い合わせください。" },
    ko: { t: "대상 공연", d: "플러스윈이 주최하는 아티스트 이벤트만 접수합니다. 다른 곳의 대관 이벤트는 대상이 아니므로 주최자에게 직접 문의해 주세요." },
    en: { t: "Which shows", d: "Only artist events produced by PLUSWIN. Events run by third-party hall renters are not handled here — please contact that event's organiser directly." }
  },
  {
    ja: { t: "事前申請制", d: "受付は開催1か月前から。事前の申請・許可がない場合や、注意事項を守っていただけない場合はお受けできません。" },
    ko: { t: "사전 신청제", d: "접수는 공연 1개월 전부터. 사전 신청·허가가 없거나 안내를 지키지 않는 경우는 받을 수 없습니다." },
    en: { t: "Advance application", d: "Applications open one month before the event. Without prior application and approval, or if these guidelines are not followed, stands cannot be accepted." }
  },
  {
    ja: { t: "対象ホール", d: "PLUSWIN HALL OSAKA（プラスウイン主催イベント）。他会場を希望する場合は会場名をご記入ください。会場によっては設置できない場合があります。" },
    ko: { t: "대상 홀", d: "PLUSWIN HALL OSAKA(플러스윈 주최 이벤트). 다른 공연장을 희망하는 경우 공연장 이름을 적어 주세요. 공연장에 따라 설치할 수 없는 경우가 있습니다." },
    en: { t: "Venue", d: "PLUSWIN HALL OSAKA (PLUSWIN-produced events). If you want another venue, write the venue name — some venues do not permit stands." }
  },
  {
    ja: { t: "搬入・撤去時間（撤去は必須）", d: "搬入・撤去の時間は、申請フォーム送信後にご連絡します（ご返信に数日いただく場合があります）。納品の際は、公演日とアーティスト名を必ずご記入ください。回収（撤去）は必ず行ってください。回収手配ができない場合は搬入自体もお受けできません。" },
    ko: { t: "반입·철수 시간(철수 필수)", d: "반입·철수 시간은 신청 폼을 보낸 뒤 안내드립니다(회신에 며칠 걸릴 수 있습니다). 납품 시 공연일과 아티스트 이름을 반드시 적어 주세요. 철수(회수)는 반드시 진행해 주셔야 합니다. 회수 준비가 되지 않으면 반입도 할 수 없습니다." },
    en: { t: "Delivery & removal (removal is required)", d: "We will let you know the delivery and removal times after you submit the form (a reply may take a few days). When delivering, the show date and artist name must be clearly written. Collection (removal) after the show is strictly required. Deliveries without arranged pickup cannot be accepted." }
  },
  {
    ja: { t: "引き取りの手配", d: "スタンド花・バルーンスタンドをご注文の際は、お花屋様への引き取り手配も必ずあわせてお願いします。" },
    ko: { t: "수거 준비", d: "스탠드 화환·벌룬 스탠드를 주문하실 때는 꽃집에 수거 준비도 반드시 함께 부탁해 주세요." },
    en: { t: "Pickup arrangement", d: "When you order a flower or balloon stand, you must also arrange collection with your florist." }
  },
  {
    ja: { t: "設置場所・管理", d: "設置場所はホール利用規定と消防法に基づき主催者側が判断し、順不同で設置します。場所・順番の指定や、返却・ご自身での管理に関するご要望はお受けできません。飾りきれない場合は一部を別スペースに設置することがあります。" },
    ko: { t: "설치 위치·관리", d: "설치 위치는 홀 이용 규정과 소방법에 따라 주최 측이 정하며, 순서와 관계없이 배치합니다. 위치·순서 지정이나 반환·직접 관리 요청은 받을 수 없습니다. 다 장식할 수 없을 때는 일부를 다른 공간에 설치할 수 있습니다." },
    en: { t: "Placement & management", d: "Placement inside or outside the venue is decided by the organiser under the hall rules and fire law, and stands are placed in no particular order. Requests for a specific place or order, for return, or to manage a stand yourself cannot be accepted. If space is limited, some stands may be placed in another area." }
  }
];

/* ---------- food, drink & gifts (差し入れ・プレゼント) ---------- */
const GIFT_GUIDE = [
  {
    kind: "ok",
    ja: {
      t: "市販品・一般の贈り物",
      badge: "搬入できます",
      d: "個包装で常温保存できる市販の食品・飲料と、ぬいぐるみやお手紙などの一般的な贈り物は搬入できます。",
      okHead: "搬入できるもの",
      ok: ["市販の個包装のお菓子・食品", "常温で保存できる飲料（ペットボトル・缶）", "ぬいぐるみ・お手紙・グッズなどの贈り物"],
      ngHead: "搬入できないもの",
      ng: ["手作りの食品・飲み物", "生もの（生菓子・刺身など）", "要冷蔵・要冷凍の食品", "アルコール類"]
    },
    ko: {
      t: "시판품·일반 선물",
      badge: "반입 가능",
      d: "개별 포장으로 상온 보관이 가능한 시판 식품·음료와 인형·편지 같은 일반 선물은 반입할 수 있습니다.",
      okHead: "반입할 수 있는 것",
      ok: ["시판 개별 포장 과자·식품", "상온 보관 음료(페트병·캔)", "인형·편지·굿즈 같은 선물"],
      ngHead: "반입할 수 없는 것",
      ng: ["직접 만든 음식·음료", "생것(생과자·회 등)", "냉장·냉동이 필요한 식품", "주류"]
    },
    en: {
      t: "Shop-bought food & ordinary gifts",
      badge: "Can be brought in",
      d: "Individually packaged, shelf-stable food and drink from shops, and ordinary gifts such as plush toys or letters, can be brought in.",
      okHead: "Accepted",
      ok: ["Individually wrapped shop-bought sweets and food", "Drinks that keep at room temperature (bottles, cans)", "Gifts such as plush toys, letters and goods"],
      ngHead: "Not accepted",
      ng: ["Homemade food or drink", "Raw food (fresh sweets, sashimi, …)", "Anything needing refrigeration or freezing", "Alcohol"]
    }
  },
  {
    kind: "ask",
    ja: {
      t: "お弁当・ケータリングなどのフードサポート",
      badge: "事前申請で可能",
      d: "お弁当・ケータリングなどのフードサポートは、事前に申請・調整ができた場合のみ承ります。搬入時間・数量・会場での保管の可否を、事前にご相談ください。",
      liHead: "お申し込み前にご確認ください",
      li: [
        "搬入・提供は公演当日の指定時間のみです（時間は申請後にご連絡します）。",
        "数量・アレルギー・賞味期限・提供方法を事前にお知らせください。",
        "会場に保管スペースがない場合があります。保温・冷蔵が必要なものは事前にご相談ください。",
        "ごみ・残品は業者またはお申込者でお持ち帰りください。"
      ]
    },
    ko: {
      t: "도시락·케이터링 등 음식 서포트",
      badge: "사전 신청 시 가능",
      d: "도시락·케이터링 등 음식 서포트는 사전에 신청·조정이 된 경우에만 받습니다. 반입 시간·수량·공연장 보관 가능 여부를 미리 상담해 주세요.",
      liHead: "신청 전에 확인해 주세요",
      li: [
        "반입·제공은 공연 당일 지정 시간에만 가능합니다(시간은 신청 후 안내드립니다).",
        "수량·알레르기·유통기한·제공 방법을 미리 알려 주세요.",
        "공연장에 보관 공간이 없을 수 있습니다. 보온·냉장이 필요하면 미리 상담해 주세요.",
        "쓰레기·남은 음식은 업체 또는 신청자가 가져가 주세요."
      ]
    },
    en: {
      t: "Boxed meals & catering",
      badge: "By advance application",
      d: "Food support such as boxed meals or catering is accepted only when it has been applied for and arranged in advance. Please discuss the delivery time, quantity and whether the venue can store it beforehand.",
      liHead: "Please check before applying",
      li: [
        "Delivery and serving only at the agreed time on the show day (we confirm the time after you apply).",
        "Tell us the quantity, allergies, best-before dates and how it will be served.",
        "The venue may have no storage space — please ask in advance if heating or chilling is needed.",
        "Waste and leftovers must be taken away by the vendor or the applicant."
      ]
    }
  }
];

/* ---------- artists (main page, under 02 WHAT WE DO) ---------- */
const ARTISTS = [
  {
    detail: [{"h": {"ja": "プロフィール", "ko": "프로필", "en": "Profile"}, "li": {"ja": ["生年月日：1990年10月30日", "出身地：兵庫県", "出身校：甲南女子大学 文学部 日本語日本文化学科", "大学在学中、現役アナウンサーに師事し、19歳で神戸のラジオ局のアシスタントDJとしてデビュー", "K-POP番組の大学生DJコンテストでファイナリストに選ばれ、関東・東海のラジオ局でも幅広く活動", "韓流サイト KOARI「DJ&MC Namiの韓流NOW」コラム連載中", "ラジオ大阪「namiがナミなみ！K-POP」メインパーソナリティーとして絶賛放送中!!", "K-POPナビゲーター、K-POPイベントMCとして活躍中！"], "ko": ["생년월일：1990년 10월 30일", "출생지：효고현", "출신교：고난여자대학교 문학부 일본어일본문화학과", "대학 재학 중 현역 아나운서에게 사사, 19세에 고베 라디오 방송국 어시스턴트 DJ로 데뷔", "K-POP 프로그램 대학생 DJ 콘테스트에서 파이널리스트에 선정, 간토·도카이 지역 라디오 방송국에서도 폭넓게 활동", "한류 사이트 KOARI 「DJ&MC nami의 한류 NOW」 칼럼 연재 중", "OBC 라디오 오사카 「nami가 나미나미! K-POP」 메인 퍼스낼리티로 절찬 방송 중!!", "K-POP 내비게이터, K-POP 이벤트 MC로 활약 중!"], "en": ["Born: 30 October 1990", "From: Hyogo, Japan", "Studied: Konan Women’s University, Faculty of Letters, Japanese Language & Culture", "Trained under a working announcer and made her debut at 19 as an assistant DJ on a Kobe radio station", "Finalist in a university-student DJ contest on a K-POP show; has since worked with radio stations across Kanto and Tokai", "Writes the column “DJ&MC Nami’s Hallyu NOW” for the Korean-culture site KOARI", "Main personality of Radio Osaka’s “nami ga Naminami! K-POP” — on air now!!", "Active as a K-POP navigator and K-POP event MC"]}}, {"h": {"ja": "メディア出演", "ko": "미디어 출연", "en": "Media appearances"}, "li": {"ja": ["フジテレビ「ポップUP!」「くろうと番付（専門家ランキング）」出演 — 韓流DJ&MC namiが選ぶ ネクストブレイク「韓国スター」ランキング", "朝日放送テレビ「K-POPドック!」2週連続ゲスト出演", "interfm［89.7MHz TOKYO］「namiノリ★K-POP」レギュラーMC", "MBSラジオ「namiと夜遊びK-POP」毎週日曜日 深夜1時10分〜", "文化放送「namiがナミなみ！K-POP」", "ラジオ大阪「namiがナミなみ！K-POP」", "ラジオ関西「ONEラジ!〜namiがナミなみ！K-POP〜」毎月第1・第2日曜日 深夜24時〜（24:00–24:30）絶賛放送中!"], "ko": ["후지TV 「팝UP!」 「쿠로토 반즈케(전문가 랭킹)」 출연 — 한류 DJ&MC nami가 뽑은 넥스트 브레이크 「한국 스타」 랭킹", "아사히방송 「K-POP 독!」 2주 연속 게스트 출연", "인터FM [89.7MHz TOKYO] 「nami 노리★K-POP」 레귤러 MC", "MBS 라디오 「nami와 밤놀이 K-POP」 매주 일요일 심야 1시 10분~", "분카방송 「nami가 나미나미! K-POP」", "OBC 라디오 오사카 「nami가 나미나미! K-POP」", "라디오 간사이 「ONE 라지! ~nami가 나미나미! K-POP~」 매월 첫째·둘째 일요일 심야 24시~(24:00–24:30) 절찬 방송 중!"], "en": ["Fuji TV “Pop UP!” — “Kuroto Banzuke (expert ranking)”: Hallyu DJ & MC nami’s pick of the next-breakout “Korean stars”", "ABC TV (Asahi Broadcasting) “K-POP Dock!” — guest two weeks in a row", "interfm (89.7 MHz Tokyo) “nami Nori★K-POP” — regular MC", "MBS Radio “nami to Yoasobi K-POP” — Sundays, 1:10 am", "Bunka Hoso “nami ga Naminami! K-POP”", "Radio Osaka “nami ga Naminami! K-POP”", "Radio Kansai “ONE Raji! ~nami ga Naminami! K-POP~” — 1st & 2nd Sunday of every month, 24:00–24:30 — on air now!"]}}, {"h": {"ja": "ラジオ / 講師・経歴", "ko": "라디오 / 강사·경력", "en": "Radio, lectures & career"}, "li": {"ja": ["RNC2012 ファイナリスト / FM aiai / FM MOOV・HONEY FM / FMうらやす / ZIP-FM", "FM OH!（FM大阪）/ MBSラジオ / ラジオ大阪 / 文化放送 / interfm / ラジオ関西", "G.U アリオ八尾 オープニング記念イベントMC / 「響のお笑いサバイバル」", "甲南女子大学 文学部 日本語日本文化学科 特別講師", "帝塚山学院大学 リベラルアーツ学部 特別講師 / 芝国際中学校・高等学校 特別講師", "日韓国交正常化60周年記念「THE HARMONY 60th」", "「KARA Special Live Welcome Act chay」でMCを担当"], "ko": ["RNC 2012 파이널리스트 / FM 아이아이 / FM MOOV·HONEY FM / FM 우라야스 / ZIP FM", "FM OH!(FM오사카) / MBS 라디오 / OBC 라디오 오사카 / 분카방송 / 인터FM / 라디오 간사이", "G.U 아리오 야오 오픈 기념 이벤트 MC / 「히비키 오와라이 서바이벌」", "고난여자대학교 문학부 일본어일본문화학과 특별강사", "데즈카야마가쿠인대학교 리버럴아츠학부 특별강사 / 도쿄 시바국제중학교·고등학교 특별강사", "한일 국교 정상화 60주년 기념 「THE HARMONY 60th」", "「KARA Special Live Welcome Act chay」에서 MC를 맡았다"], "en": ["RNC 2012 finalist / FM aiai / FM MOOV · HONEY FM / FM Urayasu / ZIP-FM", "FM OH! (FM Osaka) / MBS Radio / Radio Osaka / Bunka Hoso / interfm / Radio Kansai", "MC for the G.U Ario Yao opening event / “Hibiki no Owarai Survival”", "Guest lecturer, Japanese Language & Culture, Konan Women’s University", "Guest lecturer, Faculty of Liberal Arts, Tezukayama Gakuin University / Shiba Kokusai Junior & Senior High School", "“THE HARMONY 60th” — 60th anniversary of Japan–Korea diplomatic relations", "MC for “KARA Special Live Welcome Act chay”"]}}, {"h": {"ja": "韓流・K-POP MC、インタビュー経歴", "ko": "한류·K-POP MC, 인터뷰 경력", "en": "Hallyu & K-POP MC, interviews"}, "li": {"ja": ["KARA / チョ・ビョンギュ（俳優）/ ペ・ジニョン（Wanna One）/ イム・スルオン（2AM）/ ジンホ（PENTAGON）/ ウソク（PENTAGON）/ AB6IX / パク・ボム（2NE1）/ CRAVITY / PURPLE KISS / ノ・ミヌ / FTISLAND / デヒョン（B.A.P）/ ZELO（B.A.P）/ KEN（VIXX）/ ソンジョン（INFINITE）/ イェウン（CLC）/ A.C.E / JUNGGIGO / コ・テウン / キム・ドンハン（WEi）/ ジユン（4minute）/ キム・ジヌ（俳優）/ SunnyHill / イ・ビョンホン / イム・ヨンミン / ハンセ（VICTON）/ ソンユン（Golden Child）/ X:IN / UNICODE / TFN / Kik5o / MUSTB / ほか", "その他、各種リリースイベント、LIVE、ファンミーティングのMC、番組インタビュー"], "ko": ["KARA / 조병규(배우) / 배진영(워너원) / 임슬옹(2AM) / 진호(펜타곤) / 우석(펜타곤) / AB6IX / 박봄(2NE1) / CRAVITY / PURPLE KISS / 노민우 / FTISLAND / 대현(B.A.P) / 젤로(B.A.P) / 켄(VIXX) / 성종(인피니트) / 예은(CLC) / A.C.E / 정기고 / 고태운 / 김동한(WEi) / 지윤(포미닛) / 김진우(배우) / SunnyHill / 이병헌 / 임영민 / 한세(빅톤) / 성윤(골든차일드) / X:IN / UNICODE / TFN / Kik5o / MUSTB / etc…", "그 외 각종 릴리스 이벤트, LIVE, 팬미팅 MC, 방송 인터뷰"], "en": ["KARA / Cho Byung-gyu (actor) / Bae Jin-young (Wanna One) / Lim Seul-ong (2AM) / Jinho (PENTAGON) / Wooseok (PENTAGON) / AB6IX / Park Bom (2NE1) / CRAVITY / PURPLE KISS / Noh Min-woo / FTISLAND / Daehyun (B.A.P) / ZELO (B.A.P) / KEN (VIXX) / Sungjong (INFINITE) / Yeeun (CLC) / A.C.E / JUNGGIGO / Ko Tae-woon / Kim Dong-han (WEi) / Jiyoon (4minute) / Kim Jin-woo (actor) / SunnyHill / Lee Byung-hun / Lim Young-min / HANSE (VICTON) / Sungyoon (Golden Child) / X:IN / UNICODE / TFN / Kik5o / MUSTB / and more", "MC for many other release events, live shows and fan meetings, and broadcast interviews"]}}, {"h": {"ja": "イベント", "ko": "이벤트", "en": "Events"}, "li": {"ja": ["なんばHatchで定期開催の「K-LOVERS FES」メインMC", "リリースイベント、ファンミーティング、ファッションショー、韓国コスメ・ビューティーイベントのMC"], "ko": ["난바 Hatch에서 정기 개최되는 「K-LOVERS FES」 메인 MC", "릴리스 이벤트, 팬미팅, 패션쇼, 한국 화장품·뷰티 이벤트 MC"], "en": ["Main MC of K-LOVERS FES, held regularly at Namba Hatch", "MC for release events, fan meetings, fashion shows and Korean beauty events"]}}],
    gallery: ["assets/img/artists/nami-main.webp", "assets/img/artists/nami-g1.webp", "assets/img/artists/nami-g2.webp", "assets/img/artists/nami-g3.webp", "assets/img/artists/nami-g4.webp", "assets/img/artists/nami-g5.webp", "assets/img/artists/nami-g6.webp"],
    galleryWide: true,
    id: "nami",
    name: "nami",
    kana: { ja: "ナミ", ko: "나미", en: "" },
    role: { ja: "ラジオDJ・MC・K-POP／韓流ナビゲーター", ko: "라디오 DJ·MC·K-POP/한류 내비게이터", en: "Radio DJ · MC · K-POP & Hallyu navigator" },
    instagram: "https://www.instagram.com/1ove1dj/",
    photo: "assets/img/artists/nami-main.webp",
    shots: [],
    lead: {
      ja: "大学在学中、19歳で神戸のラジオ局のアシスタントDJとしてデビュー。現在ラジオ関西「ONEラジ!〜namiがナミなみ！K-POP〜」に出演中。ラジオ大阪「namiがナミなみ！K-POP」のメインパーソナリティーを務め、フジテレビ「ポップUP!」・朝日放送テレビ「K-POPドック!」への出演、なんばHatchの「K-LOVERS FES」メインMCをはじめ、K-POPのリリースイベント・ファンミーティングのMCやインタビューを数多く担当しています。",
      ko: "대학 재학 중 19세에 고베의 라디오 방송국 어시스턴트 DJ로 데뷔. 현재 라디오 간사이 「ONE라지! ~nami가 나미나미! K-POP~」에 출연 중. 라디오 오사카 「nami가 나미나미! K-POP」 메인 퍼스낼리티를 맡고 있으며, 후지TV 「팝UP!」·아사히방송 「K-POP 독!」 출연, 난바 Hatch 「K-LOVERS FES」 메인 MC를 비롯해 K-POP 릴리스 이벤트·팬미팅 MC와 인터뷰를 다수 진행하고 있습니다.",
      en: "Made her debut at 19 as an assistant DJ on a Kobe radio station while still at university. Now on air on Radio Kansai’s “ONE Raji! ~nami ga Naminami! K-POP~”. Main host of Radio Osaka’s “nami ga Naminami! K-POP”, with appearances on Fuji TV’s “Pop UP!” and ABC TV’s “K-POP Dock!”, main MC of K-LOVERS FES at Namba Hatch, and MC or interviewer at many K-POP release events and fan meetings."
    },
    facts: [
      { k: { ja: "生年月日", ko: "생년월일", en: "Born" }, v: { ja: "1990.10.30", ko: "1990.10.30", en: "30 Oct 1990" } },
      { k: { ja: "出身地", ko: "출신지", en: "From" }, v: { ja: "兵庫県", ko: "효고현", en: "Hyogo, Japan" } },
      { k: { ja: "出身校", ko: "출신 학교", en: "Studied at" }, v: { ja: "甲南女子大学 文学部", ko: "고난여자대학교 문학부", en: "Konan Women’s University" } },
      { k: { ja: "連載", ko: "연재", en: "Column" }, v: { ja: "KOARI「DJ&MC Namiの韓流NOW」", ko: "KOARI 「DJ&MC nami의 한류 NOW」", en: "KOARI “DJ&MC Nami’s Hallyu NOW”" } }
    ],
    works: [
      { k: { ja: "ラジオ", ko: "라디오", en: "Radio" }, v: { ja: "ラジオ関西「ONEラジ!〜namiがナミなみ！K-POP〜」放送中、ラジオ大阪「namiがナミなみ！K-POP」メインパーソナリティー、interfm「namiノリ★K-POP」、MBSラジオ「namiと夜遊びK-POP」、文化放送「namiがナミなみ！K-POP」ほか", ko: "라디오 간사이 「ONE라지! ~nami가 나미나미! K-POP~」 방송 중, 라디오 오사카 「nami가 나미나미! K-POP」 메인 퍼스낼리티, interfm 「nami 노리★K-POP」, MBS 라디오 「nami와 밤놀이 K-POP」, 분카방송 「nami가 나미나미! K-POP」 외", en: "On air now: “ONE Raji! ~nami ga Naminami! K-POP~” (Radio Kansai); main host of “nami ga Naminami! K-POP” (Radio Osaka); “nami Nori★K-POP” (interfm); “nami to Yoasobi K-POP” (MBS Radio); “nami ga Naminami! K-POP” (Bunka Hoso) and more" } },
      { k: { ja: "MC", ko: "MC", en: "MC" }, v: { ja: "KARA、AB6IX、CRAVITY、FTISLAND、PURPLE KISS、A.C.E、KEN（VIXX）、HANSE（VICTON）ほか、リリースイベント・ファンミーティング・インタビュー多数", ko: "KARA, AB6IX, CRAVITY, FTISLAND, PURPLE KISS, A.C.E, KEN(VIXX), HANSE(VICTON) 외 릴리스 이벤트·팬미팅·인터뷰 다수", en: "KARA, AB6IX, CRAVITY, FTISLAND, PURPLE KISS, A.C.E, KEN (VIXX), HANSE (VICTON) and many more — release events, fan meetings, interviews" } },
      { k: { ja: "TV", ko: "TV", en: "TV" }, v: { ja: "フジテレビ「ポップUP!」くろうと番付、朝日放送テレビ「K-POPドック!」出演ほか", ko: "후지TV 「팝UP!」 쿠로토 반즈케, 아사히방송 「K-POP 독!」 출연 외", en: "Fuji TV “Pop UP!” (Kuroto Banzuke) and ABC TV “K-POP Dock!” and more" } },
      { k: { ja: "講師", ko: "강사", en: "Lectures" }, v: { ja: "甲南女子大学・帝塚山学院大学・芝国際中学校・高等学校 特別講師", ko: "고난여자대학교·데즈카야마학원대학교·시바국제중학교·고등학교 특별 강사", en: "Guest lecturer at Konan Women’s University, Tezukayama Gakuin University and Shiba Kokusai Junior & Senior High School" } }
    ]
  },
  {
    detail: [{"h": {"ja": "プロフィール", "ko": "프로필", "en": "Profile"}, "li": {"ja": ["生年月日：1995年9月15日", "出身地：長野県", "身長：172cm", "趣味：韓流ドラマ・映画鑑賞、旅行", "特技：歌、ダンス（GIRLS HIPHOP）、料理", "資格：調理師免許"], "ko": ["생년월일: 1995년 9월 15일", "출신지: 나가노현", "키: 172cm", "취미: 한국 드라마·영화 감상, 여행", "특기: 노래, 댄스(GIRLS HIPHOP), 요리", "자격: 조리사 면허"], "en": ["Born 15 September 1995", "From Nagano, Japan", "Height 172 cm", "Likes Korean dramas, films and travel", "Skills: singing, dance (girls hip-hop), cooking", "Licensed cook"]}}, {"h": {"ja": "音楽", "ko": "음악", "en": "Music"}, "li": {"ja": ["2021年5月、ボーイズグループ buzz K（バズーカ）としてデビュー", "1st「Please comeback」2021年5月リリース（大阪 なんばHatch）", "2nd「POISON」2021年8月リリース（大阪 BIGCAT）", "3rd「明日へ」2021年12月リリース（東京 豊洲PIT）", "4th「DO THAT」2022年7月リリース（大阪 なんばHatch）", "5th「ALWAYS」2023年1月 メジャーレーベル ポニーキャニオンからリリース", "6th「Serenade」2024年7月リリース（大阪 なんばHatch）", "年間100本以上のライブを披露。なんばHatchではデビューの2021年から14回公演", "2026年1月11日 なんばHatchのイベントでMCを担当"], "ko": ["2021년 5월 보이그룹 buzz K(바주카)로 데뷔", "1st 「Please comeback」 2021년 5월 발매 (오사카 난바 Hatch)", "2nd 「POISON」 2021년 8월 발매 (오사카 BIGCAT)", "3rd 「明日へ(내일로)」 2021년 12월 발매 (도쿄 도요스 PIT)", "4th 「DO THAT」 2022년 7월 발매 (오사카 난바 Hatch)", "5th 「ALWAYS」 2023년 1월 메이저 레이블 포니캐니언 발매", "6th 「Serenade」 2024년 7월 발매 (오사카 난바 Hatch)", "연간 100회 이상 라이브. 난바 Hatch에서는 데뷔한 2021년부터 14회 공연", "2026년 1월 11일 난바 Hatch 이벤트 MC"], "en": ["Debuted in May 2021 with the boy group buzz K", "1st “Please comeback” — released May 2021 (Namba Hatch, Osaka)", "2nd “POISON” — released Aug 2021 (BIGCAT, Osaka)", "3rd “Ashita e” — released Dec 2021 (Toyosu PIT, Tokyo)", "4th “DO THAT” — released Jul 2022 (Namba Hatch, Osaka)", "5th “ALWAYS” — released Jan 2023, major label Pony Canyon", "6th “Serenade” — released Jul 2024 (Namba Hatch, Osaka)", "100+ live shows a year; 14 shows at Namba Hatch since 2021", "MC at the Namba Hatch event on 11 Jan 2026"]}}, {"h": {"ja": "舞台", "ko": "무대", "en": "Stage"}, "li": {"ja": ["「クォン家食堂-ALWAYS-」主演", "「クォン家食堂-ダークスーツとサイバーゲーム-」", "「クォン家食堂-失われた思い出と不思議な人形-」", "「フルコンタクト」", "「夢王国と眠れる100人の王子様」"], "ko": ["「권가식당 -ALWAYS-」 주연", "「권가식당 -다크 슈트와 사이버 게임-」", "「권가식당 -잃어버린 추억과 신기한 인형-」", "「풀콘택트」", "「꿈의 왕국과 잠자는 100명의 왕자님」"], "en": ["“Kwon’s Kitchen -ALWAYS-” (lead)", "“Kwon’s Kitchen -Dark Suit and Cyber Game-”", "“Kwon’s Kitchen -Lost Memories and a Mysterious Doll-”", "“Full Contact”", "“Yume Oukoku to Nemureru 100-nin no Ouji-sama”"]}}, {"h": {"ja": "ラジオ", "ko": "라디오", "en": "Radio"}, "li": {"ja": ["ラジオ大阪「namiがナミなみ！K-POP」アシスタント（2022.4–2024.3、2024.10–2026.3）", "文化放送「namiがナミなみ！K-POP」アシスタント（2024.4–2024.9）", "ラジオ大阪「buzz K Go Go キッチンカー」メインパーソナリティー（2024.1–2024.12）", "interfm「namiノリ★K-POP」アシスタント（2022.12–2023.3）", "MBSラジオ「namiと夜遊びK-POP」アシスタント（2021.4–2022.3）"], "ko": ["라디오 오사카 「nami가 나미나미! K-POP」 어시스턴트 (2022.4–2024.3, 2024.10–2026.3)", "분카방송 「nami가 나미나미! K-POP」 어시스턴트 (2024.4–2024.9)", "라디오 오사카 「buzz K Go Go 키친카」 메인 퍼스낼리티 (2024.1–2024.12)", "interfm 「nami 노리★K-POP」 어시스턴트 (2022.12–2023.3)", "MBS 라디오 「nami와 밤샘 K-POP」 어시스턴트 (2021.4–2022.3)"], "en": ["Radio Osaka “nami ga Naminami! K-POP” — assistant (Apr 2022–Mar 2024, Oct 2024–Mar 2026)", "Bunka Hoso “nami ga Naminami! K-POP” — assistant (Apr–Sep 2024)", "Radio Osaka “buzz K Go Go Kitchen Car” — main host (Jan–Dec 2024)", "interfm “nami Nori★K-POP” — assistant (Dec 2022–Mar 2023)", "MBS Radio “nami to Yoasobi K-POP” — assistant (Apr 2021–Mar 2022)"]}}, {"h": {"ja": "映画・TV・CM", "ko": "영화·TV·CM", "en": "Film, TV & ads"}, "li": {"ja": ["映画「めぐる」", "映画「囲む食卓」", "TBS「レンタルの恋」", "大塚製薬「ポカリスエット」WEB CM", "株式会社関通 社内用再現ドラマ（出向銀行員役）"], "ko": ["영화 「메구루」", "영화 「둘러앉은 식탁」", "TBS 「렌탈의 사랑」", "오츠카제약 「포카리스웨트」 WEB CM", "주식회사 간쓰 사내용 재현 드라마 (파견 은행원 역)"], "en": ["Film “Meguru”", "Film “Kakomu Shokutaku”", "TBS “Rental no Koi”", "Otsuka “Pocari Sweat” web ad", "Kantsu Co., Ltd. in-house drama (seconded banker)"]}}],
    gallery: ["assets/img/artists/rick-g1.webp", "assets/img/artists/rick-g2.webp", "assets/img/artists/rick-g3.webp", "assets/img/artists/rick-g4.webp", "assets/img/artists/rick-g5.webp", "assets/img/artists/rick-g6.webp", "assets/img/artists/rick-g7.webp"],
    id: "rick",
    name: "RICK",
    kana: { ja: "リック", ko: "릭", en: "" },
    role: { ja: "シンガー・俳優・ラジオパーソナリティー", ko: "가수·배우·라디오 퍼스낼리티", en: "Singer · Actor · Radio host" },
    instagram: "https://www.instagram.com/rick_buzzk/",
    photo: "assets/img/artists/rick-main.webp",
    shots: ["assets/img/artists/rick-1.webp", "assets/img/artists/rick-2.webp", "assets/img/artists/rick-3.webp", "assets/img/artists/rick-4.webp"],
    lead: {
      ja: "2021年5月、ボーイズグループ buzz K（バズーカ）としてデビュー。ポニーキャニオンからのメジャーリリース、年間100本以上のライブ、なんばHatchでの公演は14回。舞台・ラジオ・イベントMCでも活躍しています。",
      ko: "2021년 5월 보이그룹 buzz K(바주카)로 데뷔. 포니캐니언 메이저 발매, 연간 100회 이상의 라이브, 난바 Hatch 공연 14회. 무대·라디오·이벤트 MC로도 활동하고 있습니다.",
      en: "Debuted in May 2021 with the boy group buzz K. A major release on Pony Canyon, 100+ live shows a year and 14 shows at Namba Hatch — and active on stage, on radio and as an event MC."
    },
    facts: [
      { k: { ja: "生年月日", ko: "생년월일", en: "Born" }, v: { ja: "1995.09.15", ko: "1995.09.15", en: "15 Sep 1995" } },
      { k: { ja: "出身地", ko: "출신지", en: "From" }, v: { ja: "長野県", ko: "나가노현", en: "Nagano, Japan" } },
      { k: { ja: "身長", ko: "키", en: "Height" }, v: { ja: "172cm", ko: "172cm", en: "172 cm" } },
      { k: { ja: "特技", ko: "특기", en: "Skills" }, v: { ja: "歌・ダンス・料理（調理師免許）", ko: "노래·댄스·요리 (조리사 면허)", en: "Singing, dance, cooking (licensed cook)" } }
    ],
    works: [
      { k: { ja: "音楽", ko: "음악", en: "Music" }, v: { ja: "buzz K として6作品をリリース（5th「ALWAYS」はポニーキャニオンからメジャーリリース）", ko: "buzz K로 6개 작품 발매 (5th 「ALWAYS」는 포니캐니언 메이저 발매)", en: "Six releases with buzz K (5th “ALWAYS” a major release on Pony Canyon)" } },
      { k: { ja: "舞台", ko: "무대", en: "Stage" }, v: { ja: "「クォン家食堂-ALWAYS-」主演、「フルコンタクト」ほか", ko: "「권가식당 -ALWAYS-」 주연, 「풀콘택트」 외", en: "Lead in “Kwon’s Kitchen -ALWAYS-”, “Full Contact” and more" } },
      { k: { ja: "ラジオ", ko: "라디오", en: "Radio" }, v: { ja: "ラジオ大阪「namiがナミなみ！K-POP」アシスタント、「buzz K Go Go キッチンカー」メインパーソナリティーほか", ko: "라디오 오사카 「nami가 나미나미! K-POP」 어시스턴트, 「buzz K Go Go 키친카」 메인 퍼스낼리티 외", en: "Radio Osaka “nami ga Naminami! K-POP” (assistant), “buzz K Go Go Kitchen Car” (host) and more" } },
      { k: { ja: "映像", ko: "영상", en: "Screen" }, v: { ja: "映画「めぐる」「囲む食卓」、TBS「レンタルの恋」、大塚製薬「ポカリスエット」WEB CM", ko: "영화 「메구루」 「둘러앉은 식탁」, TBS 「렌탈의 사랑」, 오츠카제약 「포카리스웨트」 WEB CM", en: "Films “Meguru” and “Kakomu Shokutaku”, TBS “Rental no Koi”, Pocari Sweat web ad (Otsuka)" } }
    ]
  },
  {
    detail: [{"h": {"ja": "プロフィール", "ko": "프로필", "en": "Profile"}, "li": {"ja": ["出身地：高知県四万十市", "特技：LOCKダンス・運転・球技", "趣味：スポーツ観戦・モータースポーツ観戦・ゲーム"], "ko": ["출신지: 고치현 시만토시", "특기: 락킹(LOCK) 댄스·운전·구기 종목", "취미: 스포츠 관람·모터스포츠 관람·게임"], "en": ["From: Shimanto, Kochi, Japan", "Skills: locking dance, driving, ball sports", "Hobbies: watching sports and motorsport, gaming"]}}, {"h": {"ja": "出演", "ko": "출연", "en": "Appearances"}, "li": {"ja": ["2025年 K-LOVERS FES Vol.22（なんばHatch）", "2025年 K-LOVERS FES Vol.23（なんばHatch）", "2025年 第49回 村岡ふる里祭り", "2026年 K-LOVERS FES Vol.25（TEMPO HARBOR THEATER）"], "ko": ["2025년 K-LOVERS FES Vol.22 (난바 Hatch)", "2025년 K-LOVERS FES Vol.23 (난바 Hatch)", "2025년 제49회 무라오카 후루사토 마쓰리", "2026년 K-LOVERS FES Vol.25 (TEMPO HARBOR THEATER)"], "en": ["2025 — K-LOVERS FES Vol.22 (Namba Hatch)", "2025 — K-LOVERS FES Vol.23 (Namba Hatch)", "2025 — 49th Muraoka Furusato Festival", "2026 — K-LOVERS FES Vol.25 (TEMPO HARBOR THEATER)"]}}],
    gallery: ["assets/img/artists/bell-g1.webp", "assets/img/artists/bell-g2.webp", "assets/img/artists/bell-g3.webp", "assets/img/artists/bell-g4.webp"],
    galleryLead: true,
    id: "bell",
    name: "Bell",
    kana: { ja: "ベル", ko: "벨", en: "" },
    role: { ja: "", ko: "", en: "" },
    instagram: "https://www.instagram.com/bell_official00/",
    photo: "assets/img/artists/bell-main.webp",
    shots: [],
    lead: {
      ja: "高知県四万十市出身。クールなビジュアルと凛とした雰囲気、そしてふとした瞬間に見せる可愛らしい一面。そのギャップが魅力。2027年のデビューを目指し、練習生として活動中。一つひとつの経験を大切にしながら、自分らしい魅力を磨いている。ステージを通して多くの人に想いを届けられるアーティストを目指し、夢に向かって歩み続けている。",
      ko: "고치현 시만토시 출신. 쿨한 비주얼과 기품 있는 분위기, 그리고 문득문득 보여 주는 귀여운 모습. 그 반전이 매력입니다. 2027년 데뷔를 목표로 연습생으로 활동하고 있습니다. 하나하나의 경험을 소중히 여기며 자신만의 매력을 갈고닦고 있습니다. 무대를 통해 많은 사람에게 마음을 전할 수 있는 아티스트를 목표로, 꿈을 향해 계속 걸어가고 있습니다.",
      en: "From Shimanto, Kochi. A cool look and a poised, dignified air, with a cute side that shows in unguarded moments — that contrast is the charm. Now a trainee aiming to debut in 2027, treasuring every experience and polishing a charm that is Bell’s own. Working to become an artist who can reach many people through the stage, and still walking toward that dream."
    }
  }
];

/* ---------- business pillars ---------- */
const PILLARS = [
  {
    num: "01",
    en: "LIVE HALL & RENTAL",
    title: { ja: "ライブホール運営・レンタル", ko: "라이브홀 운영·대관", en: "Live hall & venue rental" },
    desc: {
      ja: "心斎橋の自社ホール PLUSWIN HALL OSAKA を運営し、ライブやイベントにレンタルしています。",
      ko: "신사이바시의 자사 공연장 PLUSWIN HALL OSAKA를 운영하며, 공연·이벤트용으로 대관합니다.",
      en: "We run our own venue in Shinsaibashi, PLUSWIN HALL OSAKA, and rent it out for shows and events."
    },
    tags: { ja: ["220席", "350名", "高精細LED", "音響・照明"], ko: ["220석", "350명", "고정밀 LED", "음향·조명"], en: ["220 seats", "350 standing", "HD LED", "Sound & lighting"] }
  },
  {
    num: "02",
    en: "EVENT PRODUCTION",
    title: { ja: "イベント企画・制作・運営", ko: "이벤트 기획·제작·운영", en: "Event planning & production" },
    desc: {
      ja: "ライブ、ファンミーティング、ショーケースまで。企画・制作・運営・出演者ブッキングを一貫して手がけます。韓国アーティストの来日公演を数多く担当。",
      ko: "라이브, 팬미팅, 쇼케이스까지. 기획·제작·운영·출연자 섭외를 일관되게 진행합니다. 한국 아티스트의 일본 공연을 다수 담당했습니다.",
      en: "From live shows and fan meetings to showcases — planning, production, operation and booking in one flow. Many Japan shows for Korean artists."
    },
    tags: { ja: ["企画", "制作", "運営", "ブッキング"], ko: ["기획", "제작", "운영", "섭외"], en: ["Planning", "Production", "Operation", "Booking"] }
  },
];

/* intrinsic size of every poster (WebP build), so <img width height> reserves the box (no layout shift) */
const POSTER_SIZE = {"assets/img/event-bae-jinyoung-2027.jpg":[900,1300],"assets/img/event-daehan.jpg":[900,1321],"assets/img/event-ehjm.jpg":[900,1272],"assets/img/event-eru.jpg":[900,1189],"assets/img/event-ftx.jpg":[765,1023],"assets/img/event-hanse.jpg":[900,1260],"assets/img/event-hyuk.jpg":[900,1192],"assets/img/event-jinho.jpg":[900,1118],"assets/img/event-ken.jpg":[900,1084],"assets/img/klovers/2018-vol1.jpg":[567,800],"assets/img/klovers/2018-vol2.jpg":[563,800],"assets/img/klovers/2019-vol10.jpg":[800,711],"assets/img/klovers/2019-vol3.jpg":[800,440],"assets/img/klovers/2019-vol4.jpg":[545,800],"assets/img/klovers/2019-vol5.jpg":[626,800],"assets/img/klovers/2019-vol6.jpg":[553,800],"assets/img/klovers/2019-vol7.jpg":[622,800],"assets/img/klovers/2019-vol8.jpg":[633,800],"assets/img/klovers/2019-vol9.jpg":[579,800],"assets/img/klovers/2022-vol13.jpg":[573,800],"assets/img/klovers/2022-vol14.jpg":[578,800],"assets/img/klovers/2022-vol15.jpg":[570,800],"assets/img/klovers/2023-vol18.jpg":[563,800],"assets/img/klovers/2023-vol19.jpg":[484,800],"assets/img/past/2face-showcase.jpg":[700,700],"assets/img/past/2face-tour.jpg":[700,370],"assets/img/past/3way-2024.jpg":[800,561],"assets/img/past/bae-jinyoung.jpg":[572,800],"assets/img/past/bumjin.jpg":[567,800],"assets/img/past/byunghun-2023.jpg":[569,800],"assets/img/past/cho-byeong-kyu.jpg":[563,800],"assets/img/past/choi-seon-fm-2024.jpg":[536,800],"assets/img/past/choi-seon.jpg":[595,595],"assets/img/past/choi-sung-yun.jpg":[700,632],"assets/img/past/crazangel-2025-tokyo.jpg":[565,800],"assets/img/past/crazangel.jpg":[641,800],"assets/img/past/daehan-2026.jpg":[640,800],"assets/img/past/daehyun-2025-dear-my-daby.jpg":[602,800],"assets/img/past/eastshine-2025-dec.jpg":[530,800],"assets/img/past/eastshine-2025.jpg":[637,800],"assets/img/past/eastshine.jpg":[800,528],"assets/img/past/ehjm.jpg":[565,800],"assets/img/past/ehyuk-2025.jpg":[800,800],"assets/img/past/elast-2023-osaka.jpg":[596,800],"assets/img/past/elast-2024-tour.jpg":[600,800],"assets/img/past/epts-ookini.jpg":[641,800],"assets/img/past/epts-story100.jpg":[533,800],"assets/img/past/epts-story50.jpg":[434,632],"assets/img/past/everglow.jpg":[568,800],"assets/img/past/flix-2025-04.jpg":[518,800],"assets/img/past/frame-the-x-2026.jpg":[640,800],"assets/img/past/friends.jpg":[700,700],"assets/img/past/go-wooseok.jpg":[700,700],"assets/img/past/greatguys-2020.jpg":[554,800],"assets/img/past/han.jpg":[700,700],"assets/img/past/hanse-2025-june.jpg":[640,800],"assets/img/past/hanse-2025-may.jpg":[800,800],"assets/img/past/hanse-2026.jpg":[548,800],"assets/img/past/hanse-winter.jpg":[600,600],"assets/img/past/hayeon.jpg":[561,800],"assets/img/past/high4.jpg":[700,700],"assets/img/past/i1it-2025-onevoice.jpg":[800,790],"assets/img/past/i1it-2026-namba.jpg":[800,541],"assets/img/past/jade-2020-online.jpg":[800,450],"assets/img/past/jeon-woong.jpg":[640,800],"assets/img/past/jinho-dear-you.jpg":[579,800],"assets/img/past/jinho-winter-bloom.jpg":[558,800],"assets/img/past/jung-dae-hyun.jpg":[531,800],"assets/img/past/jung-seungwon.jpg":[700,700],"assets/img/past/junggigo-2019.jpg":[585,800],"assets/img/past/ken-2025-osaka.jpg":[800,800],"assets/img/past/ken-tokyo.jpg":[700,635],"assets/img/past/kik.jpg":[565,800],"assets/img/past/kik5o-2025.jpg":[640,800],"assets/img/past/kik5o-2026.jpg":[645,800],"assets/img/past/kim-donghan-2018.jpg":[800,568],"assets/img/past/kim-kwon-2026.jpg":[576,800],"assets/img/past/klovers-2020-vol11.jpg":[392,800],"assets/img/past/klovers-2022-vol12.jpg":[580,800],"assets/img/past/klovers-2024-spring.jpg":[700,585],"assets/img/past/klovers-2024-summer.jpg":[700,530],"assets/img/past/klovers-2025.jpg":[635,800],"assets/img/past/klovers-2026-newyear.jpg":[442,625],"assets/img/past/klovers-2026-spring.jpg":[800,494],"assets/img/past/klovers-2026-summer.jpg":[800,561],"assets/img/past/ko-taewoon.jpg":[566,800],"assets/img/past/kr-train-tokyo-vol1.jpg":[566,800],"assets/img/past/kr-train-vol1.jpg":[565,800],"assets/img/past/kwon-shokudo-2024.jpg":[559,800],"assets/img/past/lee-jinsol.jpg":[558,800],"assets/img/past/lee-seong-jong.jpg":[565,800],"assets/img/past/lee-youngji.jpg":[800,572],"assets/img/past/lim-seul-ong.jpg":[581,800],"assets/img/past/lim-youngmin-2023-fm.jpg":[525,800],"assets/img/past/lim-youngmin-hanami.jpg":[700,495],"assets/img/past/lim-youngmin-valentine.jpg":[700,701],"assets/img/past/lim-youngmin-xmas.jpg":[573,800],"assets/img/past/moonheeok-2024.jpg":[548,800],"assets/img/past/oshimem-2021.jpg":[563,800],"assets/img/past/riri-2025.jpg":[800,800],"assets/img/past/romeo-hanabi.jpg":[800,568],"assets/img/past/romeo-xmas.jpg":[800,568],"assets/img/past/series-buzzk.jpg":[800,538],"assets/img/past/series-giam.jpg":[800,578],"assets/img/past/series-react-daehan.jpg":[800,524],"assets/img/past/sion.jpg":[700,700],"assets/img/past/sunnyhill-2020.jpg":[800,541],"assets/img/past/the-hidden-2018.jpg":[800,544],"assets/img/past/unicode-aing.jpg":[700,580],"assets/img/past/unicode-together.jpg":[699,699],"assets/img/past/wooseok-2025-hibana.jpg":[800,800],"assets/img/past/wooseok-2025-tokyo.jpg":[566,800],"assets/img/past/wooseok-bulmung.jpg":[700,693],"assets/img/past/wooseung.jpg":[556,800],"assets/img/past/woosik-2018.jpg":[800,568],"assets/img/past/xeno-t-2018.jpg":[800,777],"assets/img/past/xin.jpg":[638,800],"assets/img/past/yeeun.jpg":[593,800],"assets/img/past/yuseong-2019-fm.jpg":[800,566],"assets/img/past/zelo.jpg":[566,800],"assets/img/past/zior-park.jpg":[640,800]};

/* the © year follows the current year (Japan time) by itself, so nobody has
   to edit it every January */
(function () {
  var y = new Date(Date.now() + 9 * 60 * 60 * 1000).getUTCFullYear();
  ["ja", "ko", "en"].forEach(function (l) {
    var s = T[l] && T[l]["footer.copyright"];
    if (s) T[l]["footer.copyright"] = s.replace(/©\s*\d{4}/, "© " + y);
  });
})();
