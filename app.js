/* ============================================================
   Crafty Lady — interactions, language and currency
   ============================================================ */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var PANELS = window.PANELS || [];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var LS_KEY = "crafty-lady:lang";

  /* ---------- currency ---------- */
  var FX = {
    rate: (SITE.fx && SITE.fx.egpPerUsd) || 53.92,
    date: (SITE.fx && SITE.fx.updated) || "2026-12-07",
    source: (SITE.fx && SITE.fx.source) || "exchangerate-api.com",
    url: "https://open.er-api.com/v6/latest/USD"
  };

  /* ---------- strings ---------- */
  var STR = {
    en: {
      "nav.about": "About the studio",
      "nav.gallery": "Gallery",
      "nav.order": "How to order",
      "hero.eyebrow": "Original paintings · one of each",
      "hero.title1": "Every painting",
      "hero.title2": "is born once",
      "hero.cta1": "Enter the gallery",
      "hero.cta2": "Talk to us",
      "hero.scroll": "Scroll",
      "sound.off": "Music",
      "sound.on": "Sound off",
      "sound.play": "Play music",
      "sound.mute": "Mute music",
      "about.kicker": "About the studio",
      "about.p1": "I'm Youstine. I live between Sharm El-Sheikh and Cairo, with my husband, my daughter and my dogs.",
      "about.p2": "I paint at home, usually with a dog asleep somewhere near my feet and something half finished on the table.",
      "about.p3a": "Everything on this page is made by hand, by me.",
      "about.p3b": "It starts with a plain surface and a picture in my head:",
      "about.m1": "a copper wire cat curled into a night sky",
      "about.m2": "a sunflower built up in thick strokes",
      "about.m3": "a face drawn in one black line",
      "about.p3c": "I paint, I bend wire, I sew thread, I glue shells and glass. Then I frame it, or I don't.",
      "about.p4": "No two are the same, and nothing here is printed or repeated.",
      "about.p5": "I also paint t-shirts and furniture, and I take commissions. Tell me what you want it to feel like, and I'll draw it for you before I start.",
      "about.sig": "Youstine",
      "about.sigsub": "Crafty Lady · Sharm El-Sheikh and Cairo",
      "gallery.kicker": "The gallery",
      "gallery.h2": "Three paintings to a row",
      "gallery.lede": "The row moves at its own pace, each painting standing in its own light. Tap any painting to open it large and see the size and the price.",
      "order.kicker": "How to order",
      "order.h2": "Three steps and it is on your wall",
      "order.s1.t": "Pick the painting",
      "order.s1.d": "Browse the gallery and tap the one you like.",
      "order.s2.t": "Message us on WhatsApp",
      "order.s2.d": "Send us the painting's name and we will confirm the size, price and availability.",
      "order.s3.t": "Receive it",
      "order.s3.d": "We pack it and deliver it, or you collect it from the studio.",
      "order.note": "Every painting also comes in other sizes — the price depends on the size, just ask us on WhatsApp.",
      "order.cta": "Message us on WhatsApp",
      "footer.tag": "Original hand-painted panels · Cairo",
      "footer.rights": "All rights reserved.",
      "footer.fx": "EGP prices converted at 1 USD = {r} EGP · rate of {d} · {s}",
      "wa.fab": "WhatsApp",
      "lb.size": "Size",
      "lb.price": "Price",
      "lb.cta": "Ask about this painting on WhatsApp",
      "lb.note": "Full details and availability will be sent to you on WhatsApp.",
      "lb.close": "Close",
      "lb.prev": "Previous painting",
      "lb.next": "Next painting",
      "lb.details": "Painting details",
      "card.open": "View large",
      "card.aria": "Open {t} large",
      "status.available": "Available",
      "status.sold": "Sold",
      "cta.k": "Your own painting",
      "cta.t": "If you want something made for your wall, message us on WhatsApp and we will make it.",
      "price.onrequest": "Price on request",
      "wa.general": "Hello Crafty Lady, I would like to ask about the paintings on the website.",
      "wa.panel": "Hello Crafty Lady, I would like to ask about painting no. {n} ({t}) — {s} — {p}. Could you send me the details and availability?",
      "title": "Crafty Lady — Hand-painted panels",
      "desc": "Crafty Lady — original hand-painted panels, each one a single piece. Browse the gallery and order the painting you like on WhatsApp."
    },
    ar: {
      "nav.about": "عن الاستوديو",
      "nav.gallery": "المعرض",
      "nav.order": "إزاى تطلب",
      "hero.eyebrow": "لوحات أصلية · قطعة واحدة من كل لوحة",
      "hero.title1": "كل لوحة",
      "hero.title2": "اتولدت مرة واحدة",
      "hero.cta1": "ادخل قاعة العرض",
      "hero.cta2": "اتكلم معانا",
      "hero.scroll": "انزل",
      "sound.off": "موسيقى",
      "sound.on": "اقفل الصوت",
      "sound.play": "شغّل الموسيقى",
      "sound.mute": "اقفل الموسيقى",
      "about.kicker": "عن الاستوديو",
      "about.p1": "أنا يوستينا. عايشة بين شرم الشيخ والقاهرة، مع جوزي وبنتي وكلابي.",
      "about.p2": "برسم في البيت، غالباً وكلب نايم جنب رجليا وحاجة نصها خلصانة على الترابيزة.",
      "about.p3a": "كل حاجة على الصفحة دي معمولة بالإيد، بإيديا أنا.",
      "about.p3b": "بتبدأ بسطح فاضي وصورة في دماغي:",
      "about.m1": "قطة من السلك النحاسي متلخبطة في سما ليل",
      "about.m2": "عبّاد الشمس مبني بضربات فرشاة تقيلة",
      "about.m3": "ووش مرسوم بخط أسود واحد",
      "about.p3c": "برسم، وبلوي السلك، وبخيط الخيط، وبلزق أصداف وزجاج. وبعدين بحطها في برواز، أو مبحطهاش.",
      "about.p4": "مفيش اتنين زي بعض، ومفيش حاجة هنا مطبوعة أو مكررة.",
      "about.p5": "برسم كمان تيشيرتات وأثاث، وباخد شغل بالطلب. قوللي عايز الإحساس يكون إزاي، وأنا هرسمهولك قبل ما أبدأ.",
      "about.sig": "يوستينا",
      "about.sigsub": "Crafty Lady · شرم الشيخ والقاهرة",
      "gallery.kicker": "قاعة العرض",
      "gallery.h2": "تلات لوحات في صف واحد",
      "gallery.lede": "الصف بيتمشي على مهله، وكل لوحة واقفة في نورها. دوس على أي لوحة تفتح كبيرة وتشوف المقاس والسعر.",
      "order.kicker": "إزاى تطلب",
      "order.h2": "تلات خطوات وبقت على حيطة عندك",
      "order.s1.t": "اختار اللوحة",
      "order.s1.d": "اتفرج على المعرض ودوس على اللوحة اللي عجبتك.",
      "order.s2.t": "كلمنا على واتساب",
      "order.s2.d": "ابعتلنا اسم اللوحة، وهنأكدلك المقاس والسعر والتوفر.",
      "order.s3.t": "استلمها",
      "order.s3.d": "بنجهزها للتغليف والتوصيل، أو تستلمها من الاستوديو.",
      "order.note": "كل لوحة متاحة بمقاسات تانية كمان — السعر بيختلف على حسب المقاس، اسألنا عليه على واتساب.",
      "order.cta": "كلمنا على واتساب",
      "footer.tag": "لوحات أصلية مرسومة بالإيد · القاهرة",
      "footer.rights": "كل الحقوق محفوظة.",
      "footer.fx": "الأسعار بالجنيه، والدولار محسوب على 1 دولار = {r} ج.م · سعر {d} · {s}",
      "wa.fab": "واتساب",
      "lb.size": "المقاس",
      "lb.price": "السعر",
      "lb.cta": "اسأل عن اللوحة على واتساب",
      "lb.note": "هيتبعتلك التفاصيل الكاملة والتوفر على واتساب.",
      "lb.close": "إغلاق",
      "lb.prev": "اللوحة السابقة",
      "lb.next": "اللوحة التالية",
      "lb.details": "تفاصيل اللوحة",
      "card.open": "تتفرج كبير",
      "card.aria": "افتح {t} كبيرة",
      "status.available": "متاحة",
      "status.sold": "اتبيعت",
      "cta.k": "لوحتك انت",
      "cta.t": "لو عايز حاجة على مقاس حيطة عندك، كلمنا على واتساب وهنشتغل عليها.",
      "price.onrequest": "السعر عند الطلب",
      "wa.general": "أهلاً Crafty Lady، عايز أستفسر عن اللوحات المعروضة على الموقع.",
      "wa.panel": "أهلاً Crafty Lady، عايز أستفسر عن اللوحة رقم {n} ({t}) — {s} — {p}. ممكن التفاصيل والتوفر؟",
      "title": "Crafty Lady — لوحات مرسومة بالإيد",
      "desc": "Crafty Lady — لوحات أصلية مرسومة بالإيد، كل لوحة قطعة واحدة. اتفرج على المعرض واطلب اللوحة اللي عجبتك على واتساب."
    }
  };

  /* ---------- helpers ---------- */
  function t(key, vars) {
    var s = (STR[LANG] && STR[LANG][key]) || (STR.en[key] || key);
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function waLink(text) {
    var num = String(SITE.whatsapp || "").replace(/[^\d]/g, "");
    if (!num) return "#";
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(text);
  }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function num(n) { return Number(n).toLocaleString("en-US"); }

  function egp(n) {
    if (!n) return t("price.onrequest");
    return num(n) + (LANG === "ar" ? " ج.م" : " EGP");
  }
  function usd(n) {
    if (!n || !FX.rate) return "";
    return "≈ $" + num(Math.round(n / FX.rate));
  }
  function fxDate() {
    var d = new Date(FX.date + "T12:00:00Z");
    if (isNaN(d)) return FX.date;
    return d.toLocaleDateString(LANG === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
  }
  function rateText() { return Number(FX.rate).toFixed(2); }

  function titleOf(p) { return LANG === "ar" ? (p.titleAr || p.title) : p.title; }
  function altOf(p) { return LANG === "ar" ? (p.alt || p.titleAr || p.title) : (p.altEn || p.title); }
  function isSold(p) { return p.sold === true || p.status === "اتبيعت"; }
  function statusLabel(p) { return isSold(p) ? t("status.sold") : t("status.available"); }

  /* ---------- language state ---------- */
  var LANG = "en";
  try { if (localStorage.getItem(LS_KEY) === "ar") LANG = "ar"; } catch (e) {}

  /* ---------- elements ---------- */
  var wall = document.getElementById("scenes");
  var cards = [];
  var heroAudio = document.getElementById("hero-audio");
  var sBtn = document.getElementById("sound-toggle");
  var sLabel = sBtn ? sBtn.querySelector(".sound-label") : null;
  var heroSub = document.getElementById("hero-sub");
  var footFx = document.getElementById("footer-fx");
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbIdx = document.getElementById("lb-idx");
  var lbTitle = document.getElementById("lb-title");
  var lbStatus = document.getElementById("lb-status");
  var lbSize = document.getElementById("lb-size");
  var lbPrice = document.getElementById("lb-price");
  var lbWa = document.getElementById("lb-wa");
  var current = 0;
  var lastFocus = null;

  function soundLabels() {
    var on = sBtn && sBtn.classList.contains("is-on");
    if (sLabel) sLabel.textContent = on ? t("sound.on") : t("sound.off");
    if (sBtn) {
      sBtn.setAttribute("aria-label", on ? t("sound.mute") : t("sound.play"));
      sBtn.setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  /* ---------- the wall ---------- */
  function buildWall() {
    if (!wall) return;
    wall.innerHTML = "";
    cards = [];

    PANELS.forEach(function (p, i) {
      var card = document.createElement("article");
      card.className = "card";
      card.dataset.index = String(i);
      var name = titleOf(p);
      card.innerHTML =
        '<button class="card-btn" type="button" aria-label="' + esc(t("card.aria", { t: name })) + '">' +
          '<span class="card-frame">' +
            '<img src="' + esc(p.image) + '" alt="' + esc(altOf(p)) + '" loading="' + (i < 3 ? "eager" : "lazy") + '" decoding="async" />' +
            '<span class="card-idx" dir="ltr">' + pad2(i + 1) + "</span>" +
            '<span class="card-glow" aria-hidden="true"></span>' +
            '<span class="card-open" aria-hidden="true">' + esc(t("card.open")) + "</span>" +
          "</span>" +
          '<span class="card-meta">' +
            '<span class="card-line">' +
              '<span class="card-title" dir="' + (LANG === "ar" ? "rtl" : "ltr") + '">' + esc(name) + "</span>" +
            "</span>" +
            '<span class="card-foot">' +
              '<span class="card-price" dir="ltr">' + esc(egp(p.price)) + "</span>" +
              '<span class="card-usd" dir="ltr">' + esc(usd(p.price)) + "</span>" +
              '<span class="card-status' + (isSold(p) ? " is-sold" : "") + '">' + esc(statusLabel(p)) + "</span>" +
            "</span>" +
          "</span>" +
        "</button>";
      wall.appendChild(card);
      card.querySelector(".card-btn").addEventListener("click", function () { openLightbox(i); });
      var frame = card.querySelector(".card-frame");
      if (!reduceMotion) {
        card.addEventListener("pointermove", function (e) {
          var r = frame.getBoundingClientRect();
          frame.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%");
          frame.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%");
        }, { passive: true });
      }
      cards.push({ card: card, frame: frame });
    });

    var cta = document.createElement("article");
    cta.className = "card card--cta";
    cta.innerHTML =
      '<a class="card-cta" data-wa href="#">' +
        '<span class="card-cta-k">' + esc(t("cta.k")) + "</span>" +
        '<span class="card-cta-t">' + esc(t("cta.t")) + "</span>" +
      "</a>";
    wall.appendChild(cta);
    var waA = cta.querySelector("[data-wa]");
    waA.setAttribute("href", waLink(t("wa.general")));
    waA.setAttribute("target", "_blank");
    waA.setAttribute("rel", "noopener");

    wall.classList.toggle("has-orphan", (PANELS.length + 1) % 3 === 1);
    positionCards();
  }

  /* ---------- lightbox ---------- */
  function paintLightbox(i) {
    var p = PANELS[i];
    if (!p) return;
    current = i;
    lbImg.src = p.image;
    lbImg.alt = altOf(p);
    lbIdx.textContent = pad2(i + 1) + " / " + pad2(PANELS.length);
    if (LANG === "ar" && p.title) {
      lbTitle.innerHTML = esc(titleOf(p)) +
        '<span class="lb-title-en">' + esc(p.title) + "</span>";
    } else {
      lbTitle.textContent = p.title;
    }
    lbTitle.dir = LANG === "ar" ? "rtl" : "ltr";
    lbStatus.textContent = statusLabel(p);
    lbStatus.className = "lb-status" + (isSold(p) ? " is-sold" : "");
    lbSize.innerHTML = '<span dir="ltr">' + esc(p.size || "—") + "</span>";
    lbPrice.innerHTML =
      '<span class="lb-price-row">' +
        '<span class="lb-now" dir="ltr">' + esc(egp(p.price)) + "</span>" +
        '<span class="lb-usd" dir="ltr">' + esc(usd(p.price)) + "</span>" +
      "</span>" +
      (p.was ? '<span class="lb-price-row lb-price-row--was">' +
        '<s class="lb-was" dir="ltr">' + esc(egp(p.was)) + "</s>" +
        '<span class="lb-usd" dir="ltr">' + esc(usd(p.was)) + "</span>" +
      "</span>" : "");
    lbWa.href = waLink(t("wa.panel", {
      n: pad2(i + 1), t: titleOf(p), s: p.size || "", p: egp(p.price)
    }));
    lbWa.setAttribute("target", "_blank");
    lbWa.setAttribute("rel", "noopener");
  }
  function openLightbox(i) {
    lastFocus = document.activeElement;
    paintLightbox(i);
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("lb-close").focus({ preventScroll: true });
  }
  function closeLightbox() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function step(dir) { paintLightbox((current + dir + PANELS.length) % PANELS.length); }

  function paintFooter() {
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
    if (footFx) footFx.textContent = t("footer.fx", { r: rateText(), d: fxDate(), s: FX.source });
  }

  /* ---------- apply language ---------- */
  function applyLang(next, remember) {
    LANG = next === "ar" ? "ar" : "en";
    if (remember !== false) { try { localStorage.setItem(LS_KEY, LANG); } catch (e) {} }

    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
    document.title = t("title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("desc"));
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", t("title"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    if (heroSub) heroSub.textContent = LANG === "ar"
      ? (SITE.heroLine || "")
      : (SITE.heroLineEn || "");

    var lbEl = document.getElementById("lightbox");
    if (lbEl) lbEl.setAttribute("aria-label", t("lb.details"));
    var c = document.getElementById("lb-close"); if (c) c.setAttribute("aria-label", t("lb.close"));
    var pv = document.getElementById("lb-prev"); if (pv) pv.setAttribute("aria-label", t("lb.prev"));
    var nx = document.getElementById("lb-next"); if (nx) nx.setAttribute("aria-label", t("lb.next"));
    document.querySelectorAll(".wa-fab, .wa-top").forEach(function (a) { a.setAttribute("aria-label", t("wa.fab")); });

    if (pv) pv.textContent = LANG === "ar" ? "›" : "‹";
    if (nx) nx.textContent = LANG === "ar" ? "‹" : "›";

    soundLabels();

    document.querySelectorAll("[data-wa]").forEach(function (a) {
      if (a.closest(".card--cta")) return;
      a.setAttribute("href", waLink(t("wa.general")));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });

    document.querySelectorAll("#lang-switch button").forEach(function (b) {
      var on = b.getAttribute("data-lang") === LANG;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });

    buildWall();
    if (lb && lb.classList.contains("is-open")) paintLightbox(current);
    paintFooter();
  }

  /* ---------- hero slideshow ---------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
  if (slides.length > 1) {
    var sIdx = 0;
    setInterval(function () {
      slides[sIdx].classList.remove("is-on");
      sIdx = (sIdx + 1) % slides.length;
      slides[sIdx].classList.add("is-on");
    }, 5400);
  }

  /* ---------- hero leaves ---------- */
  var leafBox = document.getElementById("leaves");
  if (leafBox && !reduceMotion) {
    var tints = ["#c69a4e", "#b1543a", "#8a6b32", "#9c5a2c", "#d0b16a"];
    for (var li = 0; li < 22; li++) {
      var leaf = document.createElement("span");
      leaf.className = "leaf";
      leaf.style.left = (Math.random() * 100).toFixed(1) + "%";
      leaf.style.width = (12 + Math.random() * 15).toFixed(0) + "px";
      leaf.style.opacity = (0.38 + Math.random() * 0.47).toFixed(2);
      leaf.style.animationDuration = (11 + Math.random() * 11).toFixed(1) + "s";
      leaf.style.animationDelay = (-Math.random() * 20).toFixed(1) + "s";
      var inner = document.createElement("i");
      inner.style.animationDuration = (3 + Math.random() * 3.5).toFixed(1) + "s";
      inner.style.animationDelay = (-Math.random() * 4).toFixed(1) + "s";
      inner.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1C7 5 3 9 3 14a9 9 0 0 0 18 0c0-5-4-9-9-13Z" fill="' +
        tints[li % tints.length] + '"/></svg>';
      leaf.appendChild(inner);
      leafBox.appendChild(leaf);
    }
  }

  /* ---------- sound ---------- */
  if (heroAudio && sBtn) {
    sBtn.addEventListener("click", function () {
      if (heroAudio.paused) {
        heroAudio.muted = false;
        heroAudio.volume = 0.42;
        var pr = heroAudio.play();
        if (pr && pr.catch) pr.catch(function () {});
        sBtn.classList.add("is-on");
      } else {
        heroAudio.pause();
        sBtn.classList.remove("is-on");
      }
      soundLabels();
    });
  }

  /* ---------- parallax ---------- */
  function positionCards() {
    if (reduceMotion) return;
    var vh = window.innerHeight;
    cards.forEach(function (c, i) {
      var r = c.card.getBoundingClientRect();
      if (r.bottom < -240 || r.top > vh + 240) return;
      var mid = r.top + r.height / 2 - vh / 2;
      var shift = clamp(-mid * 0.04, -24, 24) * (i % 2 ? -1 : 1);
      c.card.style.setProperty("--shift", shift.toFixed(1) + "px");
    });
  }
  if (!reduceMotion) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; positionCards(); });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
  }

  /* ---------- topbar ---------- */
  var topbar = document.getElementById("topbar");
  if (topbar) {
    window.addEventListener("scroll", function () {
      topbar.classList.toggle("is-solid", window.scrollY > 40);
    }, { passive: true });
  }

  /* ---------- language switch ---------- */
  var sw = document.getElementById("lang-switch");
  if (sw) {
    sw.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-lang]") : null;
      if (!b) return;
      var next = b.getAttribute("data-lang");
      if (next === LANG) return;
      applyLang(next);
    });
  }

  /* ---------- reveal ---------- */
  var revIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); revIO.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".gallery-head, .about-beat, .order-inner, .steps li").forEach(function (el) {
    el.classList.add("reveal");
    revIO.observe(el);
  });

  /* ---------- lightbox wiring ---------- */
  if (lb) {
    document.getElementById("lb-close").addEventListener("click", closeLightbox);
    document.getElementById("lb-prev").addEventListener("click", function () { step(-1); });
    document.getElementById("lb-next").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) {
      if (e.target === lb || e.target.classList.contains("lb-body")) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") step(LANG === "ar" ? -1 : 1);
      if (e.key === "ArrowLeft") step(LANG === "ar" ? 1 : -1);
    });
    var touchX = null;
    lb.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 60) step(dx > 0 ? -1 : 1);
      touchX = null;
    }, { passive: true });
  }

  /* ---------- live exchange rate (baked rate is the fallback) ---------- */
  function fetchRate() {
    if (!window.fetch) return;
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 3500);
    fetch(FX.url, ctl ? { signal: ctl.signal } : {})
      .then(function (r) { return r.json(); })
      .then(function (j) {
        clearTimeout(timer);
        var v = j && j.rates && j.rates.EGP;
        if (!v || !isFinite(v) || v < 5 || v > 500) return;
        var date = FX.date;
        if (j.time_last_update_utc) {
          var d = new Date(j.time_last_update_utc);
          if (!isNaN(d)) date = d.toISOString().slice(0, 10);
        }
        var moved = Math.abs(v - FX.rate) / FX.rate > 0.005;
        FX.rate = v;
        FX.date = date;
        if (moved) {
          buildWall();
          if (lb && lb.classList.contains("is-open")) paintLightbox(current);
        }
        paintFooter();
      })
      .catch(function () { clearTimeout(timer); });
  }

  /* ---------- go ---------- */
  applyLang(LANG, false);
  fetchRate();
})();
