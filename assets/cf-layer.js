/* CaptainForge-Schicht — cf-layer.js · v20260912cf1 · gehört zu assets/cf-layer.css
   a) Skip-Link-Reparatur  b) Bedienhilfen-Knopf #cf-a11y-knopf  c) Panel #cf-a11y-panel
   d) Vorlesen (KI-Stimme) #cf-vorlesen-leiste / window.cfVorlesen  e) KI-Siegel-Badge #cf-badge + #cf-info
   f) DE/EN/FR/NL/AR, reagiert live auf html[lang].  Kein Inline-Handler, kein eval, keine Abhängigkeit. */
(function () {
"use strict";
if (window.__cfLayerGeladen) { return; }
window.__cfLayerGeladen = true;

var KEY = "cf-bedienhilfen";
var SPRACHEN = { de: 1, en: 1, fr: 1, nl: 1, ar: 1 };

/* ------------------------------------------------------------- Wörterbuch */
var WB = {
de: {
 region: "Bedienhilfen und KI-Kennzeichnung",
 knopf: "Darstellung anpassen",
 titel: "Darstellung anpassen",
 sub: "Stell die Seite so ein, wie es für dich am besten passt.",
 schliessen: "Schließen",
 g_schrift: "Schriftgröße",
 g_ansicht: "Ansicht",
 fs_aria: "Schriftgröße {n} Prozent",
 zeilen: "Größerer Zeilenabstand",
 kontrast: "Hoher Kontrast",
 ruhe: "Bewegung anhalten",
 schrift: "Gut lesbare Schrift",
 links: "Links unterstreichen",
 an: "An", aus: "Aus",
 vorlesen: "Seite vorlesen · KI-Stimme",
 vorlesen_stopp: "Vorlesen beenden",
 ki_zeile: "Synthetische KI-Stimme (Text-zu-Sprache), liest nur den Seitentext.",
 nicht_da: "In diesem Browser nicht verfügbar",
 reset: "Zurücksetzen",
 barrierefrei: "Erklärung zur Barrierefreiheit",
 speicher: "Einstellungen bleiben nur in diesem Browser gespeichert.",
 badge_text: "KI · CaptainForge",
 badge_aria: "KI-Kennzeichnung von CaptainForge öffnen",
 siegel_alt: "CaptainForge-AI-Siegel — KI-gefertigte Inhalte",
 info_titel: "Gefertigt von CaptainForge",
 info_p1: "Diese Seite ist Handarbeit mit KI-Kraft — entworfen, gebaut und Stück für Stück geprüft von CaptainForge (Inhaber: Thomas Knörnschild).",
 info_p2: "Unser Captain ist eine eigene, auf Claude von Anthropic aufbauende KI-Crew; Bilder, Videos und 3D-Szenen entstehen und reifen u. a. mit Higgsfield, Grok und Adobe.",
 info_p3: "Alle KI-erstellten oder KI-bearbeiteten Inhalte sind auf dieser Seite gekennzeichnet (EU AI Act, Art. 50). Die Vorlesefunktion nutzt eine synthetische KI-Stimme.",
 impressum: "Impressum",
 vl_liest: "KI-Stimme liest:",
 vl_pause: "Pause", vl_weiter: "Weiter", vl_stopp: "Stopp",
 vl_zahl: "Absatz {a} von {b}",
 vl_start: "Vorlesen gestartet. Synthetische KI-Stimme.",
 vl_pausiert: "Vorlesen pausiert.",
 vl_fort: "Vorlesen fortgesetzt.",
 vl_ende: "Vorlesen beendet.",
 vl_leer: "Kein vorlesbarer Text gefunden."
},
en: {
 region: "Accessibility tools and AI labelling",
 knopf: "Adjust appearance",
 titel: "Adjust appearance",
 sub: "Set this page up the way that works best for you.",
 schliessen: "Close",
 g_schrift: "Text size",
 g_ansicht: "View",
 fs_aria: "Text size {n} percent",
 zeilen: "Increase line spacing",
 kontrast: "High contrast",
 ruhe: "Stop motion",
 schrift: "Easy-to-read font",
 links: "Underline links",
 an: "On", aus: "Off",
 vorlesen: "Read page aloud · AI voice",
 vorlesen_stopp: "Stop reading",
 ki_zeile: "Synthetic AI voice (text to speech), reads the page text only.",
 nicht_da: "Not available in this browser",
 reset: "Reset",
 barrierefrei: "Accessibility statement",
 speicher: "Settings are stored in this browser only.",
 badge_text: "AI · CaptainForge",
 badge_aria: "Open the CaptainForge AI labelling notice",
 siegel_alt: "CaptainForge AI seal — AI-crafted content",
 info_titel: "Crafted by CaptainForge",
 info_p1: "This page is handmade with AI power — designed, built and checked piece by piece by CaptainForge (owner: Thomas Knörnschild).",
 info_p2: "Our Captain is an in-house AI crew built on Claude by Anthropic; images, videos and 3D scenes are created and refined with Higgsfield, Grok and Adobe, among others.",
 info_p3: "All AI-created or AI-edited content on this page is labelled as such (EU AI Act, Art. 50). The read-aloud function uses a synthetic AI voice.",
 impressum: "Legal notice",
 vl_liest: "AI voice reading:",
 vl_pause: "Pause", vl_weiter: "Resume", vl_stopp: "Stop",
 vl_zahl: "Paragraph {a} of {b}",
 vl_start: "Reading started. Synthetic AI voice.",
 vl_pausiert: "Reading paused.",
 vl_fort: "Reading resumed.",
 vl_ende: "Reading finished.",
 vl_leer: "No readable text found."
},
fr: {
 region: "Aides à la lecture et marquage IA",
 knopf: "Adapter l'affichage",
 titel: "Adapter l'affichage",
 sub: "Réglez la page comme cela vous convient le mieux.",
 schliessen: "Fermer",
 g_schrift: "Taille du texte",
 g_ansicht: "Affichage",
 fs_aria: "Taille du texte {n} pour cent",
 zeilen: "Interligne plus grand",
 kontrast: "Contraste élevé",
 ruhe: "Arrêter les animations",
 schrift: "Police très lisible",
 links: "Souligner les liens",
 an: "Activé", aus: "Désactivé",
 vorlesen: "Lire la page · voix IA",
 vorlesen_stopp: "Arrêter la lecture",
 ki_zeile: "Voix IA synthétique (synthèse vocale), lit uniquement le texte de la page.",
 nicht_da: "Non disponible dans ce navigateur",
 reset: "Réinitialiser",
 barrierefrei: "Déclaration d'accessibilité",
 speicher: "Les réglages restent uniquement dans ce navigateur.",
 badge_text: "IA · CaptainForge",
 badge_aria: "Ouvrir la note de marquage IA de CaptainForge",
 siegel_alt: "Sceau IA CaptainForge — contenus réalisés avec l'IA",
 info_titel: "Réalisé par CaptainForge",
 info_p1: "Cette page est un travail artisanal avec la force de l'IA — conçue, construite et vérifiée pièce par pièce par CaptainForge (propriétaire : Thomas Knörnschild).",
 info_p2: "Notre Captain est une équipe IA maison fondée sur Claude d'Anthropic ; les images, vidéos et scènes 3D naissent et mûrissent notamment avec Higgsfield, Grok et Adobe.",
 info_p3: "Tous les contenus créés ou retouchés par IA sont signalés sur cette page (règlement européen sur l'IA, art. 50). La lecture à voix haute utilise une voix IA synthétique.",
 impressum: "Mentions légales",
 vl_liest: "La voix IA lit :",
 vl_pause: "Pause", vl_weiter: "Reprendre", vl_stopp: "Arrêter",
 vl_zahl: "Paragraphe {a} sur {b}",
 vl_start: "Lecture démarrée. Voix IA synthétique.",
 vl_pausiert: "Lecture en pause.",
 vl_fort: "Lecture reprise.",
 vl_ende: "Lecture terminée.",
 vl_leer: "Aucun texte à lire trouvé."
},
nl: {
 region: "Toegankelijkheidshulpen en AI-markering",
 knopf: "Weergave aanpassen",
 titel: "Weergave aanpassen",
 sub: "Stel de pagina in zoals het voor jou het prettigst werkt.",
 schliessen: "Sluiten",
 g_schrift: "Tekstgrootte",
 g_ansicht: "Weergave",
 fs_aria: "Tekstgrootte {n} procent",
 zeilen: "Grotere regelafstand",
 kontrast: "Hoog contrast",
 ruhe: "Beweging stoppen",
 schrift: "Goed leesbaar lettertype",
 links: "Links onderstrepen",
 an: "Aan", aus: "Uit",
 vorlesen: "Pagina voorlezen · AI-stem",
 vorlesen_stopp: "Voorlezen stoppen",
 ki_zeile: "Synthetische AI-stem (tekst-naar-spraak), leest alleen de paginatekst.",
 nicht_da: "Niet beschikbaar in deze browser",
 reset: "Herstellen",
 barrierefrei: "Toegankelijkheidsverklaring",
 speicher: "Instellingen blijven alleen in deze browser bewaard.",
 badge_text: "AI · CaptainForge",
 badge_aria: "AI-markering van CaptainForge openen",
 siegel_alt: "CaptainForge AI-zegel — met AI gemaakte inhoud",
 info_titel: "Gemaakt door CaptainForge",
 info_p1: "Deze pagina is handwerk met AI-kracht — ontworpen, gebouwd en stuk voor stuk gecontroleerd door CaptainForge (eigenaar: Thomas Knörnschild).",
 info_p2: "Onze Captain is een eigen AI-crew op basis van Claude van Anthropic; beelden, video's en 3D-scènes ontstaan en rijpen onder meer met Higgsfield, Grok en Adobe.",
 info_p3: "Alle door AI gemaakte of bewerkte inhoud is op deze pagina gemarkeerd (EU AI Act, art. 50). De voorleesfunctie gebruikt een synthetische AI-stem.",
 impressum: "Colofon",
 vl_liest: "AI-stem leest:",
 vl_pause: "Pauze", vl_weiter: "Verder", vl_stopp: "Stoppen",
 vl_zahl: "Alinea {a} van {b}",
 vl_start: "Voorlezen gestart. Synthetische AI-stem.",
 vl_pausiert: "Voorlezen gepauzeerd.",
 vl_fort: "Voorlezen hervat.",
 vl_ende: "Voorlezen beëindigd.",
 vl_leer: "Geen voorleesbare tekst gevonden."
},
ar: {
 region: "أدوات الوصول ووسم الذكاء الاصطناعي",
 knopf: "تعديل العرض",
 titel: "تعديل العرض",
 sub: "اضبط الصفحة بالشكل الأنسب لك.",
 schliessen: "إغلاق",
 g_schrift: "حجم النص",
 g_ansicht: "العرض",
 fs_aria: "حجم النص {n} بالمئة",
 zeilen: "تباعد أسطر أكبر",
 kontrast: "تباين عالٍ",
 ruhe: "إيقاف الحركة",
 schrift: "خط سهل القراءة",
 links: "تسطير الروابط",
 an: "مُفعّل", aus: "مُعطّل",
 vorlesen: "قراءة الصفحة · صوت ذكاء اصطناعي",
 vorlesen_stopp: "إيقاف القراءة",
 ki_zeile: "صوت ذكاء اصطناعي (تحويل النص إلى كلام)، يقرأ نص الصفحة فقط.",
 nicht_da: "غير متاح في هذا المتصفح",
 reset: "إعادة الضبط",
 barrierefrei: "بيان إمكانية الوصول",
 speicher: "تُحفظ الإعدادات في هذا المتصفح فقط.",
 badge_text: "ذكاء اصطناعي · CaptainForge",
 badge_aria: "فتح بيان وسم الذكاء الاصطناعي من CaptainForge",
 siegel_alt: "ختم CaptainForge للذكاء الاصطناعي — محتوى مصنوع بالذكاء الاصطناعي",
 info_titel: "من صنع CaptainForge",
 info_p1: "هذه الصفحة عمل يدوي بقوة الذكاء الاصطناعي — صممتها وبنتها وفحصتها قطعة قطعة CaptainForge (المالك: توماس كنيرنشيلد).",
 info_p2: "كابتن الخاص بنا هو طاقم ذكاء اصطناعي خاص مبني على Claude من Anthropic؛ وتُنتج الصور والفيديوهات والمشاهد ثلاثية الأبعاد وتُصقل بأدوات منها Higgsfield وGrok وAdobe.",
 info_p3: "جميع المحتويات المُنشأة أو المُعدَّلة بالذكاء الاصطناعي موسومة في هذه الصفحة (قانون الذكاء الاصطناعي الأوروبي، المادة 50). وتستخدم وظيفة القراءة صوتًا اصطناعيًا.",
 impressum: "بيانات الناشر",
 vl_liest: "صوت الذكاء الاصطناعي يقرأ:",
 vl_pause: "إيقاف مؤقت", vl_weiter: "متابعة", vl_stopp: "إيقاف",
 vl_zahl: "الفقرة {a} من {b}",
 vl_start: "بدأت القراءة. صوت ذكاء اصطناعي.",
 vl_pausiert: "تم إيقاف القراءة مؤقتًا.",
 vl_fort: "استُؤنفت القراءة.",
 vl_ende: "انتهت القراءة.",
 vl_leer: "لم يُعثر على نص قابل للقراءة."
}
};

function sprache() {
  var l = (document.documentElement.getAttribute("lang") || "de").slice(0, 2).toLowerCase();
  return SPRACHEN[l] ? l : "de";
}
function t(k) {
  var w = WB[sprache()] || WB.de;
  return w[k] != null ? w[k] : (WB.de[k] != null ? WB.de[k] : k);
}

/* --------------------------------------------------------- Einstellungen */
var reduzierteBewegung = false;
try { reduzierteBewegung = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) {}

var s = { f: "100", zeilen: false, kontrast: false, ruhe: reduzierteBewegung, schrift: false, links: false };
try {
  var roh = localStorage.getItem(KEY);
  if (roh) {
    var g = JSON.parse(roh);
    if (g && typeof g === "object") {
      if (g.f === "100" || g.f === "125" || g.f === "150" || g.f === "200") { s.f = g.f; }
      s.zeilen = !!g.zeilen; s.kontrast = !!g.kontrast; s.ruhe = !!g.ruhe;
      s.schrift = !!g.schrift; s.links = !!g.links;
    }
  }
} catch (e) {}
function sichern() { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

/* ---------------------------------------------------------------- Helfer */
function fokussierbare(wurzel) {
  var liste = wurzel.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])');
  var raus = [], i;
  for (i = 0; i < liste.length; i++) {
    if (liste[i].offsetWidth || liste[i].offsetHeight || liste[i].getClientRects().length) { raus.push(liste[i]); }
  }
  return raus;
}

/* -------------------------------------------------- a) Skip-Link-Reparatur */
function skipReparieren() {
  var m = document.querySelector("main");
  if (m && !m.hasAttribute("tabindex")) { m.setAttribute("tabindex", "-1"); }
  var skip = document.querySelector("a.skip[href^='#']");
  if (skip) {
    var id = skip.getAttribute("href").slice(1);
    var ziel = id ? document.getElementById(id) : null;
    if (ziel && !ziel.hasAttribute("tabindex")) { ziel.setAttribute("tabindex", "-1"); }
  }
}

/* i) Altsystem entfernen — außer die Seite bringt ihr eigenes Panel mit */
var eigenesPanel = !!document.querySelector("[data-cf-eigenes-panel]");
function altEntfernen() {
  if (eigenesPanel) { return; }
  var ids = ["a11yPanel", "a11yLaunch"], i, e;
  for (i = 0; i < ids.length; i++) {
    e = document.getElementById(ids[i]);
    if (e && e.parentNode) { e.parentNode.removeChild(e); }
  }
}

/* ----------------------------------------------------------- DOM aufbauen */
var wurzel, knopf, panel, backdrop, badge, info, leiste;
var fsKnoepfe = [], schalter = [], resetKnopf, vorleseKnopf, vlLabel, kiZeile, panelTitel, panelSub,
    panelHinweis, panelBfLink, panelZu, infoZu, infoTitel, infoAbs, infoBf, infoImp,
    siegelBild, badgeText, vlText, vlZahl, vlPause, vlStopp, vlStatus;

var ICON = '<svg aria-hidden="true" focusable="false" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="3.6" r="2.1"></circle><path d="M20.5 8.2c-.1.5-.6.9-1.2.8L15 8.4v3.1l1.9 6.6c.2.7-.2 1.4-.9 1.6-.7.2-1.4-.2-1.6-.9L13 14h-2l-1.4 4.8c-.2.7-.9 1.1-1.6.9-.7-.2-1.1-.9-.9-1.6L9 11.5V8.4l-4.3.6c-.6.1-1.1-.3-1.2-.8-.1-.6.3-1.1.9-1.2L11 6.3h2l4.6.7c.6.1 1 .6.9 1.2z"></path></svg>';
var ICON_TON = '<svg aria-hidden="true" focusable="false" fill="none" height="18" width="18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M15.5 8.5a5 5 0 010 7M19 5a9 9 0 010 14"></path></svg>';
var STUFEN = ["100", "125", "150", "200"];
var SCHALTER = ["zeilen", "kontrast", "ruhe", "schrift", "links"];
var SIEGEL = "assets/siegel/captain-forge-ai-seal-";

/* Beschriftungen bleiben leer — beschriften() füllt sie sprachabhängig. */
function markup() {
  var fs = "", tg = "", i;
  for (i = 0; i < STUFEN.length; i++) {
    fs += '<button type="button" class="cf-btn cf-fs" data-cf-f="' + STUFEN[i] + '" aria-pressed="false">' + STUFEN[i] + ' %</button>';
  }
  for (i = 0; i < SCHALTER.length; i++) {
    tg += '<button type="button" class="cf-btn cf-breit" data-cf-t="' + SCHALTER[i] + '" aria-pressed="false"><span class="cf-t"></span><span class="cf-zustand"></span></button>';
  }
  return '<div id="cf-backdrop" aria-hidden="true"></div>' +
    (eigenesPanel ? "" :
      '<button id="cf-a11y-knopf" type="button" aria-haspopup="dialog" aria-controls="cf-a11y-panel" aria-expanded="false">' + ICON + '</button>' +
      '<div id="cf-a11y-panel" role="dialog" aria-modal="true" aria-labelledby="cf-a11y-titel" inert>' +
        '<button id="cf-a11y-zu" type="button" class="cf-x">×</button>' +
        '<h2 id="cf-a11y-titel"></h2><p class="cf-sub"></p>' +
        '<div class="cf-grp"><span class="cf-label" id="cf-lbl-schrift"></span>' +
          '<div class="cf-row" role="group" aria-labelledby="cf-lbl-schrift">' + fs + '</div></div>' +
        '<div class="cf-grp"><span class="cf-label" id="cf-lbl-ansicht"></span>' +
          '<div class="cf-row" role="group" aria-labelledby="cf-lbl-ansicht">' + tg + '</div></div>' +
        '<div class="cf-grp"><button id="cf-vorlesen-knopf" type="button" class="cf-speak" aria-pressed="false">' +
          ICON_TON + '<span class="cf-lbl"></span></button><p class="cf-ki-zeile"></p></div>' +
        '<div class="cf-row"><button id="cf-reset" type="button" class="cf-btn"></button></div>' +
        '<p class="cf-hinweis"><span></span><br><a class="cf-link" href="barrierefreiheit.html"></a></p>' +
      '</div>') +
    '<button id="cf-badge" type="button" aria-haspopup="dialog" aria-controls="cf-info" aria-expanded="false">' +
      '<img id="cf-siegel-bild" src="' + SIEGEL + '128.png" alt="" width="34" height="34"><span class="cf-badge-text"></span></button>' +
    '<div id="cf-info" role="dialog" aria-modal="true" aria-labelledby="cf-info-titel" inert>' +
      '<button id="cf-zu" type="button" class="cf-x">×</button>' +
      '<div class="cf-muenze-wrap"><img id="cf-muenze" src="' + SIEGEL + '256.png" alt="" width="128" height="128"></div>' +
      '<h2 id="cf-info-titel"></h2><p></p><p></p><p></p>' +
      '<div class="cf-links-zeile"><a class="cf-link" href="barrierefreiheit.html"></a>' +
      '<a class="cf-link" href="impressum.html"></a></div></div>' +
    '<div id="cf-vorlesen-leiste"><div class="cf-vl-kopf"><span class="cf-vl-punkt" aria-hidden="true"></span>' +
      '<span class="cf-vl-text" id="cf-vl-text"></span><span class="cf-vl-zahl" id="cf-vl-zahl"></span></div>' +
      '<div class="cf-vl-knoepfe"><button id="cf-vl-pause" type="button"></button>' +
      '<button id="cf-vl-stopp" type="button"></button></div>' +
      '<span class="cf-sr" id="cf-vl-status" role="status" aria-live="polite"></span></div>';
}

function bauen() {
  wurzel = document.createElement("div");
  wurzel.id = "cf-schicht";
  wurzel.setAttribute("role", "region");
  wurzel.setAttribute("aria-label", t("region"));
  wurzel.innerHTML = markup();
  document.body.appendChild(wurzel);

  var q = function (sel) { return wurzel.querySelector(sel); };
  backdrop = q("#cf-backdrop");
  badge = q("#cf-badge"); badgeText = q("#cf-badge .cf-badge-text"); siegelBild = q("#cf-siegel-bild");
  info = q("#cf-info"); infoZu = q("#cf-zu"); infoTitel = q("#cf-info-titel");
  infoAbs = info.querySelectorAll("p");
  infoBf = info.querySelectorAll("a")[0]; infoImp = info.querySelectorAll("a")[1];
  leiste = q("#cf-vorlesen-leiste"); vlText = q("#cf-vl-text"); vlZahl = q("#cf-vl-zahl");
  vlPause = q("#cf-vl-pause"); vlStopp = q("#cf-vl-stopp"); vlStatus = q("#cf-vl-status");

  panel = q("#cf-a11y-panel");
  if (!panel) { return; }
  knopf = q("#cf-a11y-knopf"); panelZu = q("#cf-a11y-zu");
  panelTitel = q("#cf-a11y-titel"); panelSub = q(".cf-sub");
  vorleseKnopf = q("#cf-vorlesen-knopf"); vlLabel = q("#cf-vorlesen-knopf .cf-lbl");
  kiZeile = q(".cf-ki-zeile"); resetKnopf = q("#cf-reset");
  panelHinweis = q(".cf-hinweis"); panelBfLink = q(".cf-hinweis a");

  var i;
  var fsListe = panel.querySelectorAll("[data-cf-f]");
  for (i = 0; i < fsListe.length; i++) {
    (function (el) {
      fsKnoepfe.push(el);
      el.addEventListener("click", function () { s.f = el.getAttribute("data-cf-f"); sichern(); anwenden(); });
    }(fsListe[i]));
  }
  var tgListe = panel.querySelectorAll("[data-cf-t]");
  for (i = 0; i < tgListe.length; i++) {
    (function (el) {
      var name = el.getAttribute("data-cf-t");
      schalter.push({ name: name, knopf: el, txt: el.querySelector(".cf-t"), zust: el.querySelector(".cf-zustand") });
      el.addEventListener("click", function () { s[name] = !s[name]; sichern(); anwenden(); });
    }(tgListe[i]));
  }
  resetKnopf.addEventListener("click", function () {
    s = { f: "100", zeilen: false, kontrast: false, ruhe: reduzierteBewegung, schrift: false, links: false };
    sichern(); anwenden();
  });
  vorleseKnopf.addEventListener("click", function () {
    if (Vorlesen.aktiv()) { Vorlesen.stop(); } else { Vorlesen.start(); }
  });
}

/* ------------------------------------------------- Einstellungen anwenden */
function videosAnhalten() {
  var v = document.getElementsByTagName("video"), i;
  for (i = 0; i < v.length; i++) { try { if (!v[i].paused) { v[i].pause(); } } catch (e) {} }
}

function anwenden() {
  var cl = document.documentElement.classList, i;
  cl.toggle("cf-f125", s.f === "125");
  cl.toggle("cf-f150", s.f === "150");
  cl.toggle("cf-f200", s.f === "200");
  cl.toggle("cf-zeilen", !!s.zeilen);
  cl.toggle("cf-kontrast", !!s.kontrast);
  cl.toggle("cf-ruhe", !!s.ruhe);
  cl.toggle("cf-schrift", !!s.schrift);
  cl.toggle("cf-links", !!s.links);
  for (i = 0; i < fsKnoepfe.length; i++) {
    var stufe = fsKnoepfe[i].getAttribute("data-cf-f");
    fsKnoepfe[i].setAttribute("aria-pressed", s.f === stufe ? "true" : "false");
    fsKnoepfe[i].setAttribute("aria-label", t("fs_aria").replace("{n}", stufe));
  }
  for (i = 0; i < schalter.length; i++) {
    var an = !!s[schalter[i].name];
    schalter[i].knopf.setAttribute("aria-pressed", an ? "true" : "false");
    schalter[i].zust.textContent = an ? t("an") : t("aus");
  }
  if (s.ruhe) { videosAnhalten(); }
}

/* Solange „Bewegung anhalten" aktiv ist, jedes erneute Starten abfangen */
document.addEventListener("play", function (e) {
  if (s.ruhe && e.target && e.target.tagName === "VIDEO") { try { e.target.pause(); } catch (err) {} }
}, true);

/* ---------------------------------------------------- Dialog-Grundmechanik */
var offenerDialog = null, letzterOeffner = null;

function dialogAuf(d, oeffner, ersterFokus) {
  if (offenerDialog) { dialogZu(); }
  letzterOeffner = oeffner || null;
  d.removeAttribute("inert");
  d.classList.add("offen");
  backdrop.classList.add("offen");
  if (oeffner) { oeffner.setAttribute("aria-expanded", "true"); }
  offenerDialog = d;
  var ziel = ersterFokus || fokussierbare(d)[0];
  if (ziel) { try { ziel.focus(); } catch (e) {} }
}
function dialogZu() {
  if (!offenerDialog) { return; }
  var d = offenerDialog, o = letzterOeffner;
  offenerDialog = null; letzterOeffner = null;
  d.classList.remove("offen");
  d.setAttribute("inert", "");
  backdrop.classList.remove("offen");
  if (o) { o.setAttribute("aria-expanded", "false"); try { o.focus(); } catch (e) {} }
}
function fokusfalle(e) {
  if (!offenerDialog || e.key !== "Tab") { return; }
  var f = fokussierbare(offenerDialog);
  if (!f.length) { return; }
  var erster = f[0], letzter = f[f.length - 1], a = document.activeElement;
  if (e.shiftKey) {
    if (a === erster || !offenerDialog.contains(a)) { e.preventDefault(); letzter.focus(); }
  } else if (a === letzter || !offenerDialog.contains(a)) { e.preventDefault(); erster.focus(); }
}

/* ------------------------------------------------------ d) Vorlesen (KI) */
var Vorlesen = (function () {
  var stuecke = [], idx = 0, laeuft = false, pausiert = false, aktuellesEl = null, stimme = null, syn = null;
  try { syn = window.speechSynthesis || null; } catch (e) { syn = null; }
  var verfuegbar = !!(syn && typeof window.SpeechSynthesisUtterance === "function");

  function stimmeWaehlen() {
    if (!syn || !syn.getVoices) { return null; }
    var l = sprache(), v = [], i;
    try { v = (syn.getVoices() || []).filter(function (x) { return x.localService === true; }); } catch (e) { return null; }
    for (i = 0; i < v.length; i++) { if (v[i].lang && v[i].lang.toLowerCase().indexOf(l + "-") === 0) { return v[i]; } }
    for (i = 0; i < v.length; i++) { if (v[i].lang && v[i].lang.slice(0, 2).toLowerCase() === l) { return v[i]; } }
    return null;
  }
  if (syn && typeof syn.addEventListener === "function") {
    syn.addEventListener("voiceschanged", function () { stimme = stimmeWaehlen(); });
  }

  /* Was nie vorgelesen wird: Rahmen der Seite, die Schicht selbst, Nicht-Text, aria-hidden.
     Nur-für-Screenreader-Text (.cf-sr o. ä.) wird bewusst MITgelesen. */
  var NICHT_LESEN = "[aria-hidden='true'],#cf-schicht,header,footer,nav,.skip,script,style,noscript,template,svg,iframe,canvas,video,audio,select,textarea";
  var BLOCKANZEIGE = /^(block|flow-root|list-item|table|table-row|table-cell|table-caption|flex|grid|-webkit-box)$/;

  function sichtbar(e) {
    if (!e) { return false; }
    if (!(e.offsetWidth || e.offsetHeight || e.getClientRects().length)) { return false; }
    var st = window.getComputedStyle(e);
    return !(!st || st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0);
  }

  /* Nächster Block-Vorfahr — er wird zur Vorlese-Einheit und bekommt .cf-liest.
     Text in Inline-Elementen (span, a, strong …) gehört damit zu seinem Block. */
  function blockVon(el, wurzel) {
    var e = el, st;
    while (e) {
      st = window.getComputedStyle(e);
      if (st && BLOCKANZEIGE.test(st.display)) { return e; }
      if (e === wurzel) { return wurzel; }
      e = e.parentElement;
    }
    return wurzel;
  }

  /* Punkte schützen, an denen NICHT getrennt werden darf (Zahlen, Abkürzungen, Domains, URLs) */
  var P_MASKE = String.fromCharCode(1), D_MASKE = String.fromCharCode(2);
  var ABK = /\b(Abs|Art|Nr|Ziff|ca|bzw|usw|etc|inkl|exkl|evtl|ggf|vgl|bspw|sog|max|min|Tel|Bsp|Mio|Mrd|Str|St|Dr|Prof|Ing|Hr|Fr|Mr|Mrs|Jr|Sr|vs|No|z|B|u|a|d|h|i|S|v|o)\./g;
  var TLD = /\.(com|de|org|net|eu|io|ai|app|dev|html|php|js|css|json|xml|png|jpe?g|webp|mp4|pdf|txt|svg)\b/gi;

  function schuetzen(t) {
    return t
      .replace(/(https?):\/\//gi, "$1" + D_MASKE + "//")   /* https://… */
      .replace(/(\d)\.(?=\d)/g, "$1" + P_MASKE)            
      .replace(ABK, "$1" + P_MASKE)                        /* Abs. · z. B. · u. a. */
      .replace(TLD, P_MASKE + "$1");                       /* frontpagecaptain.com */
  }
  function entschuetzen(t) {
    return t.split(P_MASKE).join(".").split(D_MASKE).join(":");
  }

  /* Chrome bricht lange Utterances ab → Sätze/Absätze in Stücke ≤ 200 Zeichen */
  function zerlegen(text) {
    var roh = schuetzen(text.replace(/\s+/g, " ").trim()), raus = [], i, teil, schnitt, puffer = "";
    if (!roh) { return raus; }
    var saetze = roh.match(/[^.!?…:;\n]+[.!?…:;]*\s*/g) || [roh];
    for (i = 0; i < saetze.length; i++) {
      teil = saetze[i].trim();
      if (!teil) { continue; }
      /* Langer Satz wird hart getrennt — vorher den Puffer leeren, sonst kippt die Reihenfolge */
      if (teil.length > 200 && puffer) { raus.push(puffer.trim()); puffer = ""; }
      while (teil.length > 200) {
        schnitt = teil.lastIndexOf(" ", 200);
        if (schnitt < 60) { schnitt = 200; }
        raus.push(teil.slice(0, schnitt).trim());
        teil = teil.slice(schnitt).trim();
      }
      if ((puffer + " " + teil).trim().length > 200) { if (puffer) { raus.push(puffer.trim()); } puffer = teil; }
      else { puffer = (puffer ? puffer + " " : "") + teil; }
    }
    if (puffer.trim()) { raus.push(puffer.trim()); }
    for (i = 0; i < raus.length; i++) { raus[i] = entschuetzen(raus[i]); }
    return raus;
  }

  /* ALLER sichtbare Text in <main>, in DOM-Reihenfolge, blockweise gebündelt.
     Jeder Textknoten gehört genau einem Block → keine Doppelungen, keine Lücken. */
  function sammeln() {
    var quelle = document.querySelector("main") || document.body;
    var laeufer = document.createTreeWalker(quelle, NodeFilter.SHOW_TEXT, null, false);
    var bloecke = [], texte = [], liste = [], n, el, blk, txt, i, k, teile;
    while ((n = laeufer.nextNode())) {
      txt = (n.nodeValue || "").replace(/\s+/g, " ").trim();
      if (!txt) { continue; }
      el = n.parentElement;
      if (!el || el.closest(NICHT_LESEN) || !sichtbar(el)) { continue; }
      blk = blockVon(el, quelle);
      if (!sichtbar(blk)) { continue; }
      i = bloecke.indexOf(blk);
      if (i < 0) { bloecke.push(blk); texte.push(txt); }
      else { texte[i] += " " + txt; }
    }
    var nr = 0;
    for (i = 0; i < bloecke.length; i++) {
      if (texte[i].length < 2) { continue; }
      teile = zerlegen(texte[i]);
      if (!teile.length) { continue; }
      nr++;
      for (k = 0; k < teile.length; k++) { liste.push({ el: bloecke[i], text: teile[k], absatz: nr }); }
    }
    return liste;
  }

  function markieren(e) {
    if (aktuellesEl === e) { return; }
    if (aktuellesEl) { aktuellesEl.classList.remove("cf-liest"); }
    aktuellesEl = e || null;
    if (!aktuellesEl) { return; }
    aktuellesEl.classList.add("cf-liest");
    if (!document.documentElement.classList.contains("cf-ruhe")) {
      try { aktuellesEl.scrollIntoView({ block: "center", behavior: "smooth" }); }
      catch (err) { try { aktuellesEl.scrollIntoView(); } catch (e2) {} }
    }
  }
  function melden(txt) { if (vlStatus) { vlStatus.textContent = txt; } }

  function anzeige() {
    if (!stuecke.length || !vlText) { return; }
    var st = stuecke[Math.min(idx, stuecke.length - 1)];
    vlText.textContent = t("vl_liest") + " " + st.text.slice(0, 90);
    vlZahl.textContent = t("vl_zahl").replace("{a}", String(st.absatz)).replace("{b}", String(stuecke[stuecke.length - 1].absatz));
  }
  function knopfZustand() {
    if (!vorleseKnopf) { return; }
    vorleseKnopf.setAttribute("aria-pressed", laeuft ? "true" : "false");
    if (vlLabel) { vlLabel.textContent = laeuft ? t("vorlesen_stopp") : t("vorlesen"); }
  }

  function sprich() {
    if (!laeuft || idx >= stuecke.length) { if (laeuft) { beenden(); } return; }
    var st = stuecke[idx], l = sprache();
    markieren(st.el);
    anzeige();
    var u = new window.SpeechSynthesisUtterance(st.text);
    u.lang = l === "en" ? "en-GB" : (l === "ar" ? "ar-SA" : l + "-" + l.toUpperCase());
    if (!stimme) { stimme = stimmeWaehlen(); }
    if (stimme) { u.voice = stimme; u.lang = stimme.lang; }
    u.rate = 1; u.pitch = 1;
    u.onend = function () { if (!laeuft || pausiert) { return; } idx++; sprich(); };
    u.onerror = function () { if (!laeuft || pausiert) { return; } idx++; sprich(); };
    try { syn.speak(u); } catch (e) { beenden(); }
  }

  function start() {
    if (!verfuegbar) { return false; }
    if (laeuft) { return true; }
    stuecke = sammeln(); idx = 0;
    if (!stuecke.length) { melden(t("vl_leer")); return false; }
    laeuft = true; pausiert = false;
    /* Ein offener Dialog verdeckt die Leiste (Backdrop 320 > Leiste 300) → schließen */
    dialogZu();
    try { syn.cancel(); } catch (e) {}
    stimme = stimmeWaehlen();
    if (leiste) { leiste.classList.add("offen"); }
    if (vlPause) { vlPause.textContent = t("vl_pause"); }
    knopfZustand();
    melden(t("vl_start"));
    sprich();
    return true;
  }
  function beenden() {
    laeuft = false; pausiert = false;
    try { if (syn) { syn.cancel(); } } catch (e) {}
    markieren(null);
    if (leiste) { leiste.classList.remove("offen"); }
    knopfZustand();
    melden(t("vl_ende"));
  }
  function pause() {
    if (!laeuft || pausiert) { return; }
    pausiert = true;
    try { syn.pause(); } catch (e) {}
    if (vlPause) { vlPause.textContent = t("vl_weiter"); }
    melden(t("vl_pausiert"));
  }
  function weiter() {
    if (!laeuft || !pausiert) { return; }
    pausiert = false;
    try { syn.resume(); } catch (e) {}
    if (vlPause) { vlPause.textContent = t("vl_pause"); }
    melden(t("vl_fort"));
  }

  return {
    start: start, pause: pause, weiter: weiter,
    stop: function () { if (laeuft) { beenden(); } },
    umschalten: function () { if (laeuft) { beenden(); } else { start(); } },
    aktiv: function () { return laeuft; },
    pausiert: function () { return pausiert; },
    verfuegbar: function () { return verfuegbar; },
    neuAnzeigen: function () { knopfZustand(); if (laeuft) { anzeige(); } },
    stimmeNeu: function () { stimme = stimmeWaehlen(); }
  };
}());

window.cfVorlesen = {
  start: function () { return Vorlesen.start(); },
  stop: function () { Vorlesen.stop(); },
  toggle: function () { Vorlesen.umschalten(); },
  pause: function () { Vorlesen.pause(); },
  weiter: function () { Vorlesen.weiter(); },
  aktiv: function () { return Vorlesen.aktiv(); },
  verfuegbar: function () { return Vorlesen.verfuegbar(); }
};

/* ------------------------------------------- f) Beschriftungen (Sprache) */
function beschriften() {
  var i;
  wurzel.setAttribute("aria-label", t("region"));
  badge.setAttribute("aria-label", t("badge_aria"));
  badgeText.textContent = t("badge_text");
  siegelBild.setAttribute("alt", t("siegel_alt"));
  infoZu.setAttribute("aria-label", t("schliessen"));
  infoTitel.textContent = t("info_titel");
  for (i = 0; i < infoAbs.length; i++) { infoAbs[i].textContent = t("info_p" + (i + 1)); }
  infoBf.textContent = t("barrierefrei");
  infoImp.textContent = t("impressum");
  vlStopp.textContent = t("vl_stopp");
  vlPause.textContent = Vorlesen.pausiert() ? t("vl_weiter") : t("vl_pause");
  if (!panel) { return; }
  knopf.setAttribute("aria-label", t("knopf"));
  panelZu.setAttribute("aria-label", t("schliessen"));
  panelTitel.textContent = t("titel");
  panelSub.textContent = t("sub");
  panel.querySelector("#cf-lbl-schrift").textContent = t("g_schrift");
  panel.querySelector("#cf-lbl-ansicht").textContent = t("g_ansicht");
  for (i = 0; i < schalter.length; i++) { schalter[i].txt.textContent = t(schalter[i].name); }
  kiZeile.textContent = t("ki_zeile");
  resetKnopf.textContent = t("reset");
  panelBfLink.textContent = t("barrierefrei");
  panelHinweis.firstChild.textContent = t("speicher");
  if (!Vorlesen.verfuegbar()) {
    vorleseKnopf.setAttribute("disabled", "disabled");
    vlLabel.textContent = t("vorlesen") + " — " + t("nicht_da");
  } else {
    Vorlesen.neuAnzeigen();
  }
}

/* ------------------------------------------------------------------ Start */
function init() {
  skipReparieren();
  altEntfernen();
  bauen();
  anwenden();
  beschriften();

  if (panel) {
    knopf.addEventListener("click", function () {
      if (panel.classList.contains("offen")) { dialogZu(); } else { dialogAuf(panel, knopf, panelZu); }
    });
    panelZu.addEventListener("click", function () { dialogZu(); });
  }
  badge.addEventListener("click", function () {
    if (info.classList.contains("offen")) { dialogZu(); } else { dialogAuf(info, badge, infoZu); }
  });
  infoZu.addEventListener("click", function () { dialogZu(); });
  backdrop.addEventListener("click", function () { dialogZu(); });
  vlPause.addEventListener("click", function () {
    if (Vorlesen.pausiert()) { Vorlesen.weiter(); } else { Vorlesen.pause(); }
  });
  vlStopp.addEventListener("click", function () { Vorlesen.stop(); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" || e.key === "Esc") {
      if (offenerDialog) { e.stopPropagation(); dialogZu(); return; }
      if (Vorlesen.aktiv()) { e.stopPropagation(); Vorlesen.stop(); }
    }
  }, true);
  document.addEventListener("keydown", fokusfalle, false);

  var letzteSprache = sprache();
  new MutationObserver(function () {
    var neu = sprache();
    if (neu === letzteSprache) { return; }
    letzteSprache = neu;
    Vorlesen.stop();
    Vorlesen.stimmeNeu();
    beschriften();
    anwenden();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  setTimeout(altEntfernen, 0);
  window.addEventListener("load", altEntfernen);
  window.addEventListener("pagehide", function () { Vorlesen.stop(); });
}

if (document.readyState !== "loading") { init(); }
else { document.addEventListener("DOMContentLoaded", init); }
})();
