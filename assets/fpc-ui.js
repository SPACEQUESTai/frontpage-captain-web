/* Frontpage Captain — geteilte UI-Schicht · v1 · 02.07.2026 · W1-Fixpaket 1 (SC-A P1/P2)
   Einbindung pro Seite: <link rel="stylesheet" href="assets/a11y.css"/>
                         <script defer src="assets/fpc-ui.js"></script>
                         <script defer src="assets/a11y.js"></script>
   Leistet: 1) Burger-Navigation <=880px (P1: Nav war mobil komplett versteckt, kein Ersatz)
            2) Header-CTA-Clip-Fix <=560px (CTA wandert prominent ins Menü-Panel)
            3) A11y-Panel-Rollout (P2: BFSG ist Verkaufsargument — Leiste fehlte überall außer vorschau)
            4) Token-Brücke: a11y.css erwartet alte site.css-Token (--teal/--line2/--surface/--ink-als-Text)
            5) --fs-Konsum: a11y.js setzt --fs, ohne diese Regeln würde Schriftgröße nicht wirken
   Design-neutral: KEINE neuen Farben/Schriften — nur bestehende Tokens. vorschau.html hat eigenes
   a11y-System (andere IDs) → dort NICHT einbinden. */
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
    "@media(min-width:881px){#fpcMnav{display:none!important}.fpc-burger{display:none!important}}" +
    "html{font-size:calc(100% * var(--fs,1))}body{font-size:calc(17px * var(--fs,1))}" +
    ".a11y-launch,.a11y-panel{--teal:var(--cyan,#36e0cf);--line2:var(--line,rgba(255,255,255,.14));" +
    "--surface:var(--surf,#101a26)}" +
    ".a11y-panel{--ink:var(--paper,#eef5fa)}";

  /* Markup 1:1 aus dem funktionierenden a11y.js-Gespann (Yellow-Referenz) — IDs müssen zu a11y.js passen. */
  var A11Y_HTML = '<button aria-expanded="false" aria-haspopup="dialog" aria-label="Barrierefreiheit" class="a11y-launch" id="a11yLaunch" onclick="a11yToggle()" type="button"><svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="3.6" r="2.1"></circle><path d="M20.5 8.2c-.1.5-.6.9-1.2.8L15 8.4v3.1l1.9 6.6c.2.7-.2 1.4-.9 1.6-.7.2-1.4-.2-1.6-.9L13 14h-2l-1.4 4.8c-.2.7-.9 1.1-1.6.9-.7-.2-1.1-.9-.9-1.6L9 11.5V8.4l-4.3.6c-.6.1-1.1-.3-1.2-.8-.1-.6.3-1.1.9-1.2L11 6.3h2l4.6.7c.6.1 1 .6.9 1.2z"></path></svg></button>' +
    '<div aria-label="Barrierefreiheit" aria-modal="false" class="a11y-panel" id="a11yPanel" role="dialog">' +
    '<button aria-label="Schließen" class="a11y-x" onclick="a11yClose()" type="button">×</button>' +
    "<h3>Barrierefreiheit</h3>" +
    '<p class="a11y-sub">Stell die Seite so ein, wie es für dich am besten passt.</p>' +
    '<div class="a11y-grp"><span>Schrift</span><div class="a11y-row">' +
    '<button aria-label="Schrift kleiner" class="a11y-btn" onclick="a11yFs(-0.1)" type="button">A−</button>' +
    '<button class="a11y-btn" onclick="a11yReset()" type="button">Reset</button>' +
    '<button aria-label="Schrift größer" class="a11y-btn" onclick="a11yFs(0.1)" type="button">A+</button>' +
    "</div></div>" +
    '<div class="a11y-grp"><span>Ansicht</span><div class="a11y-row">' +
    '<button aria-pressed="false" class="a11y-btn" id="a11yHcBtn" onclick="a11yHc()" type="button">◑ Kontrast</button>' +
    '<button aria-pressed="false" class="a11y-btn" id="a11yMotionBtn" onclick="a11yMotion()" type="button">⏸ Ruhig</button>' +
    "</div></div>" +
    '<button class="a11y-speak" id="a11ySpeakBtn" onclick="a11ySpeak()" type="button">' +
    '<svg fill="none" height="18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" viewBox="0 0 24 24" width="18"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M15.5 8.5a5 5 0 010 7M19 5a9 9 0 010 14"></path></svg>' +
    '<span class="lbl">Seite vorlesen</span></button></div>';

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

    /* ---- A11y-Panel injizieren (nur wenn die Seite keins hat) ---- */
    if (!document.getElementById("a11yPanel")) {
      var w = document.createElement("div");
      w.innerHTML = A11Y_HTML;
      while (w.firstChild) document.body.appendChild(w.firstChild);
    }
  }

  if (document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init);
})();
