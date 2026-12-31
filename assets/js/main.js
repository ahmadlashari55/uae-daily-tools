/* NOTE: pages load main.min.js (minified, 31 Dec 2026). After editing this file, regenerate main.min.js or the change will not go live. */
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
    // Resolve data/rates.json relative to the site root by counting folder
    // depth: 0 = homepage/info pages, 1 = tool pages, 2 = amount pages
    // (e.g. /aed-to-pkr-converter/1000-aed-to-pkr/).
    var p = window.location.pathname;
    var marker = "/uae-daily-tools/";
    var i = p.indexOf(marker);
    var rel = i > -1 ? p.slice(i + marker.length) : p.replace(/^\//, "");
    var depth = rel.split("/").filter(function (s) { return s && s.indexOf(".") === -1; }).length;
    var prefix = depth === 0 ? "" : depth === 1 ? "../" : "../../";
    return prefix + "data/rates.json";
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
      if (key === "aed-pkr-date") el.textContent = r.aed_to_pkr.interbank_date_label || r.aed_to_pkr.interbank_date;
    });
  });

  /* ---- Day-change indicator + rate history tables (from rates.json history) ---- */
  function changeHtml(cur, prev, dec) {
    if (prev === undefined || prev === null || isNaN(prev)) return "—";
    var d = cur - prev;
    if (Math.abs(d) < 0.0001) return "<span class='chg-flat'>— 0.00 (0.00%)</span>";
    var pct = (d / prev * 100);
    var sign = d > 0 ? "+" : "−";
    var arrow = d > 0 ? "▲" : "▼";
    var cls = d > 0 ? "chg-up" : "chg-down";
    return "<span class='" + cls + "'>" + arrow + " " + sign + fmt(Math.abs(d), dec === undefined ? 2 : dec) +
      " (" + sign + fmt(Math.abs(pct)) + "%)</span>";
  }
  window.udtChangeHtml = changeHtml;

  /* Render a "last 7 days" history table into elId from history entries
     [{label, value}], newest last in the array; shown newest first. */
  window.udtRenderHistory = function (elId, entries, valueHead, dateHead) {
    var el = document.getElementById(elId);
    if (!el || !entries || !entries.length) return;
    var rows = "";
    var start = Math.max(0, entries.length - 7);
    for (var i = entries.length - 1; i >= start; i--) {
      var e = entries[i];
      var prev = i > 0 ? entries[i - 1].value : null;
      rows += "<tr><td>" + e.label + "</td><td class='num'>" + fmt(e.value) +
        "</td><td class='num'>" + changeHtml(e.value, prev) + "</td></tr>";
    }
    el.innerHTML = "<div class='table-wrap'><table class='bill'><tr><th>" + (dateHead || "Date") + "</th><th class='num'>" +
      valueHead + "</th><th class='num'>Change</th></tr>" + rows + "</table></div>";
  };


  /* Render trend stats + SVG line chart from history entries [{label, value}].
     Shows at most the last 14 recorded entries. Pure inline SVG, no libraries. */
  window.udtRenderTrend = function (elId, entries, unit) {
    var el = document.getElementById(elId);
    if (!el || !entries || entries.length < 2) return;
    var data = entries.slice(-14);
    var n = data.length;
    var vals = data.map(function (e) { return e.value; });
    var labels = data.map(function (e) { return e.label; });
    function shortLabel(s) { return String(s).replace(/ \d{4}$/, ""); }
    var hi = Math.max.apply(null, vals), lo = Math.min.apply(null, vals);
    var hiI = vals.indexOf(hi), loI = vals.indexOf(lo);
    var avg = vals.reduce(function (a, b) { return a + b; }, 0) / n;
    var W = 640, H = 210, padL = 58, padR = 16, padT = 18, padB = 32;
    var plotW = W - padL - padR, plotH = H - padT - padB;
    var padY = Math.max((hi - lo) * 0.25, hi * 0.0015, 0.05);
    var y0 = lo - padY, y1 = hi + padY;
    function X(i) { return padL + plotW * i / (n - 1); }
    function Y(v) { return padT + plotH * (1 - (v - y0) / (y1 - y0)); }
    var pts = vals.map(function (v, i) { return X(i).toFixed(1) + "," + Y(v).toFixed(1); }).join(" ");
    var grid = "";
    [y0 + (y1 - y0) * 0.12, (y0 + y1) / 2, y1 - (y1 - y0) * 0.12].forEach(function (gv) {
      var gy = Y(gv);
      grid += "<line x1='" + padL + "' y1='" + gy.toFixed(1) + "' x2='" + (padL + plotW) + "' y2='" + gy.toFixed(1) + "' stroke='#E5E7EB' stroke-width='1'/>" +
        "<text x='" + (padL - 6) + "' y='" + (gy + 4).toFixed(1) + "' text-anchor='end' font-size='11' fill='#6b7280'>" + fmt(gv) + "</text>";
    });
    var dots = vals.map(function (v, i) {
      return "<circle cx='" + X(i).toFixed(1) + "' cy='" + Y(v).toFixed(1) + "' r='3.5' fill='#0F766E' stroke='#fff' stroke-width='1.5'/>";
    }).join("");
    var svg = "<svg class='trend-chart' viewBox='0 0 " + W + " " + H + "' role='img' aria-label='Rate trend chart, " + shortLabel(labels[0]) + " to " + shortLabel(labels[n - 1]) + "'>" +
      grid +
      "<polygon points='" + X(0).toFixed(1) + "," + (padT + plotH).toFixed(1) + " " + pts + " " + X(n - 1).toFixed(1) + "," + (padT + plotH).toFixed(1) + "' fill='rgba(15,118,110,0.08)'/>" +
      "<polyline points='" + pts + "' fill='none' stroke='#0F766E' stroke-width='2.5' stroke-linejoin='round' stroke-linecap='round'/>" + dots +
      "<text x='" + X(n - 1).toFixed(1) + "' y='" + (Y(vals[n - 1]) - 10).toFixed(1) + "' text-anchor='end' font-size='12' font-weight='700' fill='#0F766E'>" + fmt(vals[n - 1]) + "</text>" +
      "<text x='" + X(0).toFixed(1) + "' y='" + (H - 8) + "' text-anchor='start' font-size='11' fill='#6b7280'>" + shortLabel(labels[0]) + "</text>" +
      "<text x='" + X(n - 1).toFixed(1) + "' y='" + (H - 8) + "' text-anchor='end' font-size='11' fill='#6b7280'>" + shortLabel(labels[n - 1]) + "</text></svg>";
    var stats = "<div class='trend-stats'>" +
      "<div class='trend-stat'><div class='ts-label'>Highest</div><div class='ts-value'>" + fmt(hi) + "</div><div class='ts-sub'>" + unit + " · " + shortLabel(labels[hiI]) + "</div></div>" +
      "<div class='trend-stat'><div class='ts-label'>Lowest</div><div class='ts-value'>" + fmt(lo) + "</div><div class='ts-sub'>" + unit + " · " + shortLabel(labels[loI]) + "</div></div>" +
      "<div class='trend-stat'><div class='ts-label'>Average</div><div class='ts-value'>" + fmt(avg) + "</div><div class='ts-sub'>" + unit + " · " + n + " recorded days</div></div>" +
      "<div class='trend-stat'><div class='ts-label'>Change</div><div class='ts-value'>" + changeHtml(vals[n - 1], vals[0]) + "</div><div class='ts-sub'>" + shortLabel(labels[0]) + " → " + shortLabel(labels[n - 1]) + "</div></div></div>";
    el.innerHTML = stats + svg;
  };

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
