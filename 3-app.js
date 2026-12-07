/* ============================================================
   Crafty Lady — interactions
   ============================================================ */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var PANELS = window.PANELS || [];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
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

  /* ---------- static text from data ---------- */
  var heroSub = document.getElementById("hero-sub");
  if (heroSub && SITE.heroLine) heroSub.textContent = SITE.heroLine;
  document.title = (SITE.brand || "Crafty Lady") + " — لوحات مرسومة بالإيد";
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var generalMsg = "أهلاً " + (SITE.brand || "Crafty Lady") + "، عايز أستفسر عن اللوحات المعروضة على الموقع.";
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.setAttribute("href", waLink(generalMsg));
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });

  /* ---------- build scenes ---------- */
  var scenesWrap = document.getElementById("scenes");
  var scenes = [];

  PANELS.forEach(function (p, i) {
    var section = document.createElement("section");
    section.className = "scene";
    section.dataset.index = String(i);
    section.innerHTML =
      '<div class="scene-inner">' +
        '<div class="scene-glow"></div>' +
        '<div class="art-wrap" role="button" tabindex="0" aria-label="افتح ' + esc(p.title) + ' كبيرة">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.alt || p.title) + '" loading="' + (i < 2 ? "eager" : "lazy") + '" decoding="async" />' +
          '<div class="veil"></div><div class="spot"></div>' +
          '<span class="zoom-badge">دوس تتفرج كبير</span>' +
        '</div>' +
        '<div class="caption">' +
          '<div class="cap-top">' +
            '<span class="cap-idx" dir="ltr">' + pad2(i + 1) + " / " + pad2(PANELS.length) + "</span>" +
            '<span class="cap-status' + (p.status === "اتبيعت" ? " is-sold" : "") + '">' + esc(p.status || "") + "</span>" +
          "</div>" +
          "<h2>" + esc(p.title) + "</h2>" +
          '<p class="cap-meta">' + esc(p.size) + " · " + esc(p.technique) + "</p>" +
          '<button class="cap-open" type="button">شوف اللوحة كبيرة <span>←</span></button>' +
        "</div>" +
      "</div>";
    scenesWrap.appendChild(section);

    var artWrap = section.querySelector(".art-wrap");
    artWrap.addEventListener("click", function () { openLightbox(i); });
    artWrap.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); }
    });
    section.querySelector(".cap-open").addEventListener("click", function () { openLightbox(i); });

    if (!reduceMotion) {
      var inner = section.querySelector(".scene-inner");
      inner.addEventListener("pointermove", function (e) {
        var r = artWrap.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width) * 100;
        var y = ((e.clientY - r.top) / r.height) * 100;
        artWrap.style.setProperty("--mx", clamp(x, -20, 120) + "%");
        artWrap.style.setProperty("--my", clamp(y, -20, 120) + "%");
      }, { passive: true });
    }

    scenes.push({ section: section, art: artWrap, img: artWrap.querySelector("img") });
  });

  /* ---------- scroll-driven motion ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var vh = window.innerHeight;
      for (var i = 0; i < scenes.length; i++) {
        var s = scenes[i];
        var rect = s.section.getBoundingClientRect();
        if (rect.bottom < -vh || rect.top > vh * 2) continue;
        var total = s.section.offsetHeight - vh;
        var p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0.5;
        if (!reduceMotion) {
          var drift = (0.5 - p) * 46;
          var sc = 1.06 + (0.5 - Math.abs(p - 0.5)) * 0.06;
          s.art.style.transform = "translate3d(0," + drift.toFixed(1) + "px,0)";
          s.img.style.transform = "scale(" + sc.toFixed(3) + ")";
        }
        var lit = 1 - Math.min(1, Math.abs(p - 0.5) * 2.2);
        s.section.querySelector(".scene-glow").style.opacity = lit.toFixed(2);
      }
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- rail ---------- */
  var rail = document.getElementById("rail");
  var railButtons = [];
  PANELS.forEach(function (p, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = pad2(i + 1);
    b.setAttribute("aria-label", "روح للوحة " + (i + 1));
    b.addEventListener("click", function () {
      scenes[i].section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
    rail.appendChild(b);
    railButtons.push(b);
  });

  var activeCount = 0;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var scene = en.target.closest(".scene");
      if (!scene) return;
      var was = scene.classList.contains("is-active");
      if (en.isIntersecting) {
        scene.classList.add("is-active");
        var idx = Number(scene.dataset.index);
        railButtons.forEach(function (b, j) { b.classList.toggle("is-on", j === idx); });
        if (!was) activeCount++;
      } else {
        scene.classList.remove("is-active");
        if (was) activeCount = Math.max(0, activeCount - 1);
      }
    });
    rail.classList.toggle("is-visible", activeCount > 0);
  }, { threshold: 0.45, rootMargin: "-5% 0px -5% 0px" });
  scenes.forEach(function (s) { io.observe(s.section.querySelector('.scene-inner')); });

  /* ---------- topbar ---------- */
  var topbar = document.getElementById("topbar");
  window.addEventListener("scroll", function () {
    topbar.classList.toggle("is-solid", window.scrollY > 40);
  }, { passive: true });

  /* ---------- reveal ---------- */
  var revIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); revIO.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".gallery-head, .about-inner, .order-inner, .steps li").forEach(function (el) {
    el.classList.add("reveal");
    revIO.observe(el);
  });

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbIdx = document.getElementById("lb-idx");
  var lbTitle = document.getElementById("lb-title");
  var lbStatus = document.getElementById("lb-status");
  var lbSize = document.getElementById("lb-size");
  var lbTech = document.getElementById("lb-technique");
  var lbYear = document.getElementById("lb-year");
  var lbPrice = document.getElementById("lb-price");
  var lbDesc = document.getElementById("lb-desc");
  var lbWa = document.getElementById("lb-wa");
  var current = 0;
  var lastFocus = null;

  function paintLightbox(i) {
    var p = PANELS[i];
    current = i;
    lbImg.src = p.image;
    lbImg.alt = p.alt || p.title;
    lbIdx.textContent = pad2(i + 1) + " / " + pad2(PANELS.length);
    lbTitle.textContent = p.title;
    lbStatus.textContent = p.status || "";
    lbStatus.className = "lb-status" + (p.status === "اتبيعت" ? " is-sold" : "");
    lbSize.textContent = p.size || "—";
    lbTech.textContent = p.technique || "—";
    lbYear.textContent = p.year || "—";
    lbPrice.textContent = p.price || "عند الطلب";
    lbDesc.textContent = p.description || "";
    lbWa.href = waLink(
      "أهلاً " + (SITE.brand || "Crafty Lady") + "، عايز أستفسر عن اللوحة رقم " + pad2(i + 1) +
      " (" + (p.title || "") + ") — " + (p.size || "") + ". ممكن التفاصيل والتوفر؟"
    );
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
  function step(dir) {
    paintLightbox((current + dir + PANELS.length) % PANELS.length);
  }

  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", function () { step(-1); });
  document.getElementById("lb-next").addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) {
    if (e.target === lb || e.target.classList.contains("lb-body")) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") step(-1);
    if (e.key === "ArrowLeft") step(1);
  });

  var touchX = null;
  lb.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 60) step(dx > 0 ? 1 : -1);
    touchX = null;
  }, { passive: true });
})();
