/* Frontpage Captain — geteilte UI-Schicht · v2 · 12.09.2026 · Welle 2 CaptainForge-Schicht (Agent B2)
   Einbindung pro Seite: <link rel="stylesheet" href="assets/cf-layer.css?v=20260912cf1"/>
                         <script defer src="assets/cf-layer.js?v=20260912cf1"></script>
                         <script defer src="assets/fpc-ui.js?v=20260912cf1"></script>
   Leistet nur noch: 1) Burger-Navigation <=880px (P1: Nav war mobil komplett versteckt, kein Ersatz)
                      2) Header-CTA-Clip-Fix <=560px (CTA wandert prominent ins Menü-Panel)
   Das alte Bedienhilfen-Panel (A11Y_HTML), die site.css-Token-Brücke (--teal/--line2/--surface) und die
   --fs-Verbrauchsregel sind entfernt — Barrierefreiheit/Vorlesen/KI-Siegel liefert jetzt assets/cf-layer.js/css.
   Design-neutral: KEINE neuen Farben/Schriften — nur bestehende Tokens. vorschau.html bindet fpc-ui.js
   nicht ein und ist von dieser Datei unberührt. */
(function () {
  "use strict";

  var CSS = "" +
    ".fpc-burger{display:none;background:transparent;border:1px solid var(--line,rgba(255,255,255,.14));" +
    "border-radius:10px;padding:10px;cursor:pointer;line-height:0;flex:0 0 auto}" +
    ".fpc-burger span{display:block;width:20px;height:2px;background:var(--paper,#eef5fa);margin:4px 0;" +
    "border-radius:2px;transition:transform .25s,opacity .2s}" +
    '.fpc-burger[aria-expanded="true"] span:nth-child(1){transform:translateY(6px) rotate(45deg)}' +
    '.fpc-burger[aria-expanded="true"] span:nth-child(2){opacity:0}' +
    '.fpc-burger[aria-expanded="true"] span:nth-child(3){transform:translateY(-6px) rotate(-45deg)}' +
    "#fpcMnav{position:fixed;left:0;right:0;top:68px;z-index:120;background:var(--ink2,#0b121b);" +
    "border-bottom:1px solid var(--line,rgba(255,255,255,.10));padding:8px 18px 18px;display:none;" +
    "flex-direction:column;box-shadow:0 24px 50px rgba(0,0,0,.5)}" +
    "#fpcMnav.on{display:flex}" +
    "#fpcMnav a.lnk{display:block;padding:13px 4px;color:var(--paper,#eef5fa);font-weight:600;" +
    "font-size:1rem;border-bottom:1px solid var(--line,rgba(255,255,255,.07))}" +
    "#fpcMnav .langsw{display:flex;margin:12px 0 2px}" +
    "#fpcMnav a.cta{margin-top:14px;text-align:center;display:block}" +
    "@media(max-width:880px){.fpc-burger{display:block}}" +
    "@media(max-width:560px){nav.main a.cta{display:none}}" +
    "@media(min-width:881px){#fpcMnav{display:none!important}.fpc-burger{display:none!important}}";

  function init() {
    var st = document.createElement("style");
    st.id = "fpcUiCss";
    st.textContent = CSS;
    document.head.appendChild(st);

    /* ---- Burger-Navigation ---- */
    var nav = document.querySelector("nav.main");
    var bar = document.querySelector("header .bar");
    if (nav && bar && !document.getElementById("fpcBurger")) {
      var b = document.createElement("button");
      b.id = "fpcBurger";
      b.className = "fpc-burger";
      b.type = "button";
      b.setAttribute("aria-label", "Menü öffnen");
      b.setAttribute("aria-expanded", "false");
      b.setAttribute("aria-controls", "fpcMnav");
      b.innerHTML = "<span></span><span></span><span></span>";
      bar.appendChild(b);

      var panel = document.createElement("nav");
      panel.id = "fpcMnav";
      panel.setAttribute("aria-label", "Mobile Navigation");
      /* Desktop-Nav 1:1 klonen (Links, Sprachwahl inkl. onclick, CTA) — kein doppelter Pflege-Ort. */
      Array.prototype.forEach.call(nav.children, function (el) {
        panel.appendChild(el.cloneNode(true));
      });
      document.body.appendChild(panel);

      function close() {
        panel.classList.remove("on");
        b.setAttribute("aria-expanded", "false");
      }
      b.addEventListener("click", function () {
        var on = panel.classList.toggle("on");
        b.setAttribute("aria-expanded", on ? "true" : "false");
      });
      panel.addEventListener("click", function (e) {
        if (e.target.closest("a")) close();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") close();
      });
      window.addEventListener("resize", function () {
        if (window.innerWidth > 880) close();
      });
    }
  }

  if (document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init);
})();
