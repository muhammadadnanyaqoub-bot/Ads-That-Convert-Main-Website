/* =========================================================
   Ads That Convert — shared site engine (atc.js)
   Load once on any page:  <script src="/atc.js" defer></script>
   It does 3 things automatically:
     1. Loads Google Tag Manager (GTM-TGQVXH62)  -> pixel/tracking
     2. Loads the Cal.com popup (Free Strategy Call)
     3. Turns any "Book a Call" button into a Cal.com popup trigger
   No other code needed on the page. Change tracking/booking here
   ONCE and it updates on every page that loads this file.
   ========================================================= */
(function () {
  if (window.__ATC_JS__) return;            // never run twice
  window.__ATC_JS__ = true;

  /* ---------- 1) Google Tag Manager ---------- */
  var GTM_ID = "GTM-TGQVXH62";
  if (!document.querySelector('script[src*="googletagmanager.com/gtm.js"]')) {
    (function (w, d, s, l, i) {
      w[l] = w[l] || [];
      w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      var f = d.getElementsByTagName(s)[0],
          j = d.createElement(s),
          dl = l != "dataLayer" ? "&l=" + l : "";
      j.async = true;
      j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
      f.parentNode.insertBefore(j, f);
    })(window, document, "script", "dataLayer", GTM_ID);

    // GTM <noscript> fallback (for visitors with JS off)
    try {
      var ns = document.createElement("noscript");
      ns.innerHTML =
        '<iframe src="https://www.googletagmanager.com/ns.html?id=' + GTM_ID +
        '" height="0" width="0" style="display:none;visibility:hidden"></iframe>';
      (document.body || document.documentElement).insertBefore(
        ns, (document.body || document.documentElement).firstChild
      );
    } catch (e) {}
  }

  /* ---------- 2) Cal.com popup (namespace: strategy) ---------- */
  (function (C, A, L) {
    let p = function (a, ar) { a.q.push(ar); };
    let d = C.document;
    C.Cal = C.Cal || function () {
      let cal = C.Cal; let ar = arguments;
      if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; }
      if (ar[0] === L) {
        const api = function () { p(api, arguments); };
        const namespace = ar[1]; api.q = api.q || [];
        if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); }
        else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, "https://app.cal.com/embed/embed.js", "init");

  Cal("init", "strategy", { origin: "https://app.cal.com" });
  Cal.config = Cal.config || {};
  Cal.config.forwardQueryParams = true;
  Cal.ns.strategy("ui", {
    cssVarsPerTheme: { light: { "cal-brand": "#b1273f" } },
    hideEventTypeDetails: false,
    layout: "month_view"
  });

  /* ---------- 3) Wire up "Book a Call" buttons ---------- */
  // A button opens Cal.com if it: has class "book-call", OR has
  // attribute data-book, OR is an .btn whose text says "book a ...".
  function wireButtons() {
    var els = document.querySelectorAll('a, button');
    [].forEach.call(els, function (a) {
      if (a.getAttribute("data-cal-link")) return; // already wired
      var txt = (a.textContent || "");
      var match =
        a.classList.contains("book-call") ||
        a.hasAttribute("data-book") ||
        (a.classList.contains("btn") && /book a/i.test(txt));
      if (match) {
        a.setAttribute("data-cal-link", "ads-that-convert-call/strategy");
        a.setAttribute("data-cal-namespace", "strategy");
        a.setAttribute("data-cal-config", '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}');
      }
    });
  }

  if (document.readyState !== "loading") wireButtons();
  else document.addEventListener("DOMContentLoaded", wireButtons);
  setTimeout(wireButtons, 1500); // catch buttons that render late
})();
