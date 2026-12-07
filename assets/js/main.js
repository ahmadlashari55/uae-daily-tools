/* UAE Daily Tools — shared JS. Vanilla JS, no build step, no server.
   All calculations run in the visitor's browser; nothing is uploaded. */
(function () {
  "use strict";

  /* Footer year */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* Toast */
  var toastEl = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }
  window.udtToast = toast;

  /* Number formatting */
  function fmt(n, dec) {
    if (dec === undefined) dec = 2;
    return Number(n).toLocaleString("en-US", {
      minimumFractionDigits: dec, maximumFractionDigits: dec
    });
  }
  function fmt0(n) { return Math.round(n).toLocaleString("en-US"); }
  window.udtFmt = fmt;
  window.udtFmt0 = fmt0;

  /* ---- Shared rates: data/rates.json (single source of truth) ---- */
  var ratesCache = null;
  function ratesPath() {
    // Tool pages live one folder deep; homepage and info pages are at root.
    var p = window.location.pathname;
    return p.indexOf("/gold-rate/") > -1 || p.indexOf("/prayer-times-dubai/") > -1 ||
      p.indexOf("/uae-gratuity-calculator/") > -1 || p.indexOf("/uae-visa-fee-calculator/") > -1 ||
      p.indexOf("/aed-to-pkr-converter/") > -1 || p.indexOf("/dewa-bill-estimator/") > -1 ||
      p.indexOf("/uae-vat-calculator/") > -1 || p.indexOf("/uae-fuel-price-calculator/") > -1 ||
      p.indexOf("/salik-toll-calculator/") > -1 || p.indexOf("/zakat-calculator/") > -1 ||
      p.indexOf("/overstay-fine-calculator/") > -1 || p.indexOf("/leave-salary-calculator/") > -1 ||
      p.indexOf("/overtime-calculator/") > -1 || p.indexOf("/final-settlement-calculator/") > -1
      ? "../data/rates.json" : "data/rates.json";
  }
  function loadRates(cb) {
    if (ratesCache) { cb(ratesCache); return; }
    fetch(ratesPath())
      .then(function (r) { return r.json(); })
      .then(function (j) { ratesCache = j; cb(j); })
      .catch(function () { cb(null); });
  }
  window.udtLoadRates = loadRates;

  /* Fill any [data-rate] placeholders on the page from rates.json */
  loadRates(function (r) {
    if (!r) return;
    var els = document.querySelectorAll("[data-rate]");
    els.forEach(function (el) {
      var key = el.getAttribute("data-rate");
      if (key === "gold-24k") el.textContent = "AED " + fmt(r.gold.aed_per_gram["24K"]);
      if (key === "gold-22k") el.textContent = "AED " + fmt(r.gold.aed_per_gram["22K"]);
      if (key === "gold-21k") el.textContent = "AED " + fmt(r.gold.aed_per_gram["21K"]);
      if (key === "gold-18k") el.textContent = "AED " + fmt(r.gold.aed_per_gram["18K"]);
      if (key === "aed-pkr") el.textContent = "Rs " + fmt(r.aed_to_pkr.default_rate);
      if (key === "gold-updated") el.textContent = r.gold.updated_label;
      if (key === "aed-pkr-date") el.textContent = r.aed_to_pkr.interbank_date;
    });
  });

  /* ---- Copy result ---- */
  window.udtCopy = function (resultId, btn) {
    var el = document.getElementById(resultId);
    if (!el) return;
    var text = el.innerText || el.textContent;
    var done = function () { toast("Result copied!"); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
    function fallbackCopy(t) {
      var ta = document.createElement("textarea");
      ta.value = t; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
    }
  };

  /* ---- WhatsApp share ---- */
  window.udtShareWhatsApp = function (resultId) {
    var el = document.getElementById(resultId);
    var text = el ? (el.innerText || el.textContent) : document.title;
    var msg = (document.title + "\n\n" + text + "\n\n— UAE Daily Tools").slice(0, 900);
    window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank");
  };

  /* ---- Print ---- */
  window.udtPrint = function () { window.print(); };

  /* ---- "Was this helpful?" feedback (localStorage only, no server) ---- */
  document.querySelectorAll("[data-feedback]").forEach(function (box) {
    var key = "udt-feedback-" + box.getAttribute("data-feedback");
    var saved = null;
    try { saved = localStorage.getItem(key); } catch (e) {}
    var thanks = box.querySelector(".fb-thanks");
    var btns = box.querySelector(".fb-btns");
    function showSaved(v) {
      if (btns) btns.style.display = "none";
      if (thanks) { thanks.style.display = "block"; thanks.textContent = v === "yes" ? "Thank you! Your feedback has been saved." : "Thank you — we'll work on improving this page."; }
    }
    if (saved) showSaved(saved);
    box.querySelectorAll("button[data-vote]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-vote");
        try { localStorage.setItem(key, v); } catch (e) {}
        showSaved(v);
      });
    });
  });
})();
