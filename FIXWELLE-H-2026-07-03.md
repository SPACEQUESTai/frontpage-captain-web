# Fix-Welle H — Homepage frontpagecaptain.com · 03.07.2026 (abends)

Basis: AUDIT-EXTERN-HOMEPAGE.md (6,0/10) + FIX-BACKLOG-EXTERN.md Front 1. Kein Push — Arbeitskopie, Push macht der Lead über die Bridge.

## Geänderte / neue Dateien
| Datei | Änderung |
|---|---|
| `index.html` | Proof-Slides neu (H-B1/B2), Mobil-Video-Diät (H-B3), Hero-Mobil-Layout (H-M1), Proof mobil full-width (H-M3), txtFilm-Maskenhärtung (H-M4), H2-Zentrierung + Leerraum (H-M5), pr1tag-Label 5 Sprachen |
| `vorschau.html` | `<title>` + 4 Sprach-Dict-Titles: „moderner" → „wird Kino/becomes cinema/…" (H-M6); Referenz-Thumbs auf neue proof-*.webp |
| `assets/a11y.css` | FAB mobil 42px + Safe-Area, `footer` mobil +84px Bottom-Freiraum auf allen Seiten (H-M2) |
| alle 11 Seiten-HTML | Cache-Bump `a11y.css?v=20260703h1` |
| `assets/monitor/proof-blanke.webp` **NEU** | 2560×1312, 108 KB — frischer 2x-Shot |
| `assets/monitor/proof-gigacaptain.webp` **NEU** | 2560×1312, 132 KB |
| `assets/monitor/proof-weddingcaptain.webp` **NEU** | 2560×1312, 75 KB |
| `assets/monitor/sektion1-mobil.mp4` **NEU** | 720p crf29 faststart, **3,45 MB** (statt 18,2 MB) |
| `assets/hero/auge-loop-720p.h264.mp4` **NEU** | 720p crf27 faststart, **3,73 MB** (statt 14–19 MB 1080p) |

## Fixes im Detail

### H-B1 + H-B2 — Proof-Slides (BLOCKER) ✅
- Neue Screenshots per Playwright: 1280 CSS-px @ deviceScaleFactor 2 = **2560×1312**, exakt in Screen-Ratio des Monitors (1,951:1) → kein Crop, kein Upscale mehr (alt: 1100×374).
- **GiGaCaptain** von `https://gigacaptain.com/` (live, ohne ENTWURF-Banner — verifiziert), **Wedding Captain** von `https://www.weddingcaptain.com/` (live, sauber; Geo-Toast ausgeblendet). Flaggen-Emojis rendern korrekt (Noto Color Emoji installiert) — keine Tofu-Kästchen mehr.
- **Grundschule Blanke**: nicht öffentlich erreichbar (blanke-schule.de down) → Render des lokalen Pilot-Stands (`_ARCHIV/studio/_gold-preview/blanke/cinematic.html`), Captain-Band/Skip-Link ausgeblendet. Label ehrlich umgestellt: `pr1tag` in allen 5 Sprachen auf **„Schule · Pilot-Projekt"** (kein Live-Anspruch). GiGa/Wedding behalten „Live" — zu Recht.
- Dateiname = Projekt → Zuordnung kann nicht mehr kippen. Slide-`src` mit `?v=h1`.
- Bonus: dieselben sauberen Shots ersetzen die alten ENTWURF-Thumbs auch in `vorschau.html`.

### H-B3 — Mobile-Video-Diät (BLOCKER) ✅
- Hero (`#heroEye`): `innerWidth<=900` → `auge-loop-720p.h264.mp4` (3,73 MB).
- Sektion 2 (`#sekBg`): mobil → `sektion1-mobil.mp4` (3,45 MB) statt 18,2 MB.
- Stadt-Loops (`#stepsVid`, `#proofCity`): mobil **poster-only** (stadt-poster.webp bleibt stehen, kein Video-Load).
- `#transvid` (auge-zuflug, 3,5 MB): `preload="none"`, lädt erst beim CTA-Klick (`v.load()` ergänzt) — spart auch Desktop 3,5 MB Erstlast.
- **Mobil initial: ~3,7 MB Video; mit Scroll bis Sektion 2: ~7,2 MB — Ziel <8 MB erfüllt** (vorher ~50 MB).

### H-M1 — Mobile Hero-Kollision ✅
`@media(max-width:900px)`: `.hero .wrap{padding-bottom:130px}`, Trust-Ticks vertikal gestapelt (eigene Ebene z-index 3), Scrollcue auf bottom:14px; Guardian ≤560px: 26svh, opacity .55, tiefer/rechts. Screenshot-verifiziert 390×844: keine Überlappung Ticks×Cue mehr; Guardian berührt keine Textzeile.

### H-M2 — A11y-FAB ✅
Mobil 42px + `env(safe-area-inset-bottom)`; global (a11y.css, alle Seiten): `footer` mobil +84px padding-bottom. Vermessen: Impressum-Link endet 29px ÜBER der FAB-Oberkante (vorher überdeckt).

### H-M3 — Beweis-Monitor mobil ✅
≤700px: Monitor-Deko-Rahmen aus, Slideshow **full-width** (390×200 statt 172×88), Ratio der neuen Shots, kompakte Caption, Dots 12px oben, Pfeile 38px.

### H-M4 — Neon-Headline Textur-Rechteck ✅ (Code-Fix, live nachprüfen)
Root-Cause-Kandidat: #txtFilm-Video sichtbar, wenn die Canvas-Text-Maske nicht greift. Doppelter Riegel: (1) CSS `#txtFilm video:not([style*="mask"]){visibility:hidden}` — ohne gesetzte Maske nie sichtbar; (2) JS verifiziert nach dem Setzen die **computed** mask-image, bei `none` → `filmKill()` (sauberer Rückbau auf Cyan-Gradient). Lokal nicht renderbar (Headless ohne H264-Decoder) → doppelt code-reviewt, Syntax geprüft. **Nach Deploy einmal live gegenprüfen (d01/d11-Blick).**

### H-M5 — Beweis-H2 + Leerraum ✅ / teilweise
- H2 exakt auf Achse: `margin:.35em auto` — vermessen: centerOffset **0px** (vorher −240px).
- Totes Feld unter Monitor: `pm-stage margin-bottom:clamp(-160px,-9vw,-60px)` + Preis-Band padding-top 64→36. Sichtlücke ~405px → **~280px** (davon ~½ Monitor-Artwork/Glow). Weiter runter würde die Slide-Caption vom Preis-Band überdeckt — bewusst hier gestoppt, kein Redesign.

### H-M6 — /vorschau.html Title ✅ / Header-TODO
Title-Tag + DE/EN/FR/NL-Dicts auf „…wird Kino / becomes cinema / devient cinéma / wordt cinema". **TODO (nicht trivial):** Header/Nav von vorschau.html an Startseiten-Design angleichen (eigenes Markup+CSS-System, ~200 Zeilen — eigener Politur-Sprint).

## Verifikation
- Playwright lokal (file://, Desktop 1920 + Mobil 390): Screenshots + DOM-Vermessung vor/nach (localhost:8642 aus Sandbox nicht erreichbar). Belege in Session-outputs: `v-base-*` vs. `v-final-*`.
- Alle 24 Inline-Script-Blöcke über 12 HTML-Seiten: 0 Syntaxfehler (`new Function`-Check); a11y.js/fpc-ui.js/i18n.js: `node --check` OK.
- i18n: keine data-i18n-Keys geändert, nur Werte (pr1tag ×5, vorschau title ×5).
- Hinweis file://-Renderer: model-viewer-CORS-Fehler + fehlender H264-Decoder sind Sandbox-Artefakte, live nicht vorhanden (Audit: 0 Konsolenfehler).

## Offene Punkte für den Lead
1. Nach Deploy: H-M4 einmal live prüfen (Hero + Beweis-H2, 1920px).
2. TODO Header-Vereinheitlichung vorschau.html (H-M7-Rest).
3. Optional: Desktop-`sektion1.mp4` (18 MB) ebenfalls auf die 3,45-MB-Fassung stellen (Hintergrund hinter 55%-Scrim — Qualitätsverlust kaum sichtbar).
4. Audit-Minors m1–m8 unberührt (nicht Teil dieser Welle).
