// Gemeinsame SVG-Bausteine: Muster, Rahmen, Ornamente, wiederverwendbare Figuren/Objekte.
// Einmal in den DOM injiziert (siehe injectSharedDefs) und von allen Kartenmotiven per <use> referenziert.

export const SHARED_DEFS_ID = 'stempel-shared-svg-defs'

export const SHARED_DEFS_MARKUP = `
<svg aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">
<defs>

  <!-- Schraffurmuster -->
  <pattern id="hatch-diag" width="5" height="5" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="5" stroke="var(--ink)" stroke-width="0.6" />
  </pattern>
  <pattern id="hatch-cross" width="5" height="5" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="5" stroke="var(--ink)" stroke-width="0.6" />
    <line x1="0" y1="0" x2="5" y2="0" stroke="var(--ink)" stroke-width="0.6" />
  </pattern>
  <pattern id="hatch-fine" width="3.2" height="3.2" patternTransform="rotate(60)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="3.2" stroke="var(--ink)" stroke-width="0.45" />
  </pattern>
  <pattern id="hatch-sage" width="4" height="4" patternTransform="rotate(30)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="4" stroke="var(--muted)" stroke-width="0.5" />
  </pattern>

  <filter id="paper-noise" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n" />
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.03 0" />
  </filter>

  <!-- Eckornament (Messing-Fleuron) -->
  <symbol id="ornament-corner" viewBox="0 0 24 24">
    <g fill="none" stroke="var(--brass)" stroke-width="1" stroke-linecap="round">
      <path d="M2 2 h10 M2 2 v10" stroke-width="1.4" />
      <path d="M2 2 q9 0 9 9" />
      <path d="M6 2 q5 2 5 7" />
      <circle cx="2" cy="2" r="1.3" fill="var(--brass)" stroke="none" />
      <circle cx="13" cy="2" r="0.9" fill="var(--brass)" stroke="none" />
      <circle cx="2" cy="13" r="0.9" fill="var(--brass)" stroke="none" />
    </g>
  </symbol>

  <!-- Kartenrahmen (doppelt, mit Ecken) -->
  <symbol id="card-frame" viewBox="0 0 300 500">
    <rect x="10" y="10" width="280" height="480" fill="none" stroke="var(--brass)" stroke-width="2.5" />
    <rect x="18" y="18" width="264" height="464" fill="none" stroke="var(--brass)" stroke-width="0.9" />
    <use href="#ornament-corner" x="14" y="14" width="20" height="20" />
    <use href="#ornament-corner" x="286" y="14" width="20" height="20" transform="rotate(90 286 14)" />
    <use href="#ornament-corner" x="286" y="486" width="20" height="20" transform="rotate(180 286 486)" />
    <use href="#ornament-corner" x="14" y="486" width="20" height="20" transform="rotate(270 14 486)" />
  </symbol>

  <!-- Mondphasen -->
  <symbol id="moon-full" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="var(--brass)" opacity="0.85" /></symbol>
  <symbol id="moon-gibbous" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="var(--brass)" opacity="0.85" /><path d="M14 3 a8 8 0 0 0 0 14 a10 8 0 0 1 0 -14" fill="var(--ink)" opacity="0.55" /></symbol>
  <symbol id="moon-half" viewBox="0 0 20 20"><path d="M10 2 a8 8 0 0 1 0 16 z" fill="var(--brass)" opacity="0.85" /><path d="M10 2 a8 8 0 0 0 0 16 z" fill="none" stroke="var(--brass)" stroke-width="0.8" /></symbol>
  <symbol id="moon-crescent" viewBox="0 0 20 20"><path d="M12 2.5 a8 8 0 1 0 0 15 a6.4 7.5 0 1 1 0 -15" fill="var(--brass)" opacity="0.85" /></symbol>
  <symbol id="moon-new" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="var(--brass)" stroke-width="0.8" opacity="0.6" /></symbol>

  <!-- Figuren: schlicht, gesichtslos, Kapuzenumriss -->
  <symbol id="fig-standing" viewBox="0 0 40 80">
    <path d="M20 6 a7 7 0 1 1 -0.01 0 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" />
    <path d="M12 20 C10 34 9 50 11 72 L16 78 L20 74 L24 78 L29 72 C31 50 30 34 28 20 C26 15 14 15 12 20 Z"
      fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" stroke-linejoin="round" />
    <path d="M20 20 L20 70" stroke="var(--ink)" stroke-width="0.7" opacity="0.5" />
    <path d="M24 22 C27 34 27 48 26 70 L29 72 C31 50 30 34 28 20 Z" fill="url(#hatch-fine)" opacity="0.7" />
  </symbol>

  <symbol id="fig-standing-arm-up" viewBox="0 0 40 80">
    <path d="M20 6 a7 7 0 1 1 -0.01 0 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" />
    <path d="M13 21 C10 35 9 50 11 72 L16 78 L20 74 L24 78 L29 72 C31 50 30 36 27 22" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" stroke-linejoin="round" />
    <path d="M27 22 C29 18 32 10 31 2" fill="none" stroke="var(--ink)" stroke-width="1.1" stroke-linecap="round" />
    <path d="M13 21 C13 18 12 15 14 12" fill="none" stroke="var(--ink)" stroke-width="1.1" stroke-linecap="round" />
    <path d="M23 23 C26 34 26 48 25 70 L28 72 C30 50 29 35 27 22 Z" fill="url(#hatch-fine)" opacity="0.7" />
  </symbol>

  <symbol id="fig-seated" viewBox="0 0 48 60">
    <path d="M20 6 a7 7 0 1 1 -0.01 0 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" />
    <path d="M12 20 C10 30 10 36 12 44 L36 44 C34 32 32 24 27 20 C23 16 15 16 12 20 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" stroke-linejoin="round" />
    <path d="M12 44 L10 58 M36 44 L38 58" stroke="var(--ink)" stroke-width="1.1" stroke-linecap="round" fill="none" />
    <path d="M24 22 C28 30 29 37 28 44 L36 44 C34 32 32 24 27 20 Z" fill="url(#hatch-fine)" opacity="0.65" />
  </symbol>

  <symbol id="fig-kneeling" viewBox="0 0 48 44">
    <path d="M16 4 a6 6 0 1 1 -0.01 0 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" />
    <path d="M9 16 C7 22 7 28 10 36 L30 40 C28 28 26 20 22 16 C19 13 11 13 9 16 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" stroke-linejoin="round" />
    <path d="M19 18 C24 24 27 30 30 40" fill="url(#hatch-fine)" opacity="0.6" />
  </symbol>

  <!-- Objekte -->
  <symbol id="obj-desk" viewBox="0 0 90 30">
    <rect x="2" y="2" width="86" height="6" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" />
    <path d="M8 8 L8 28 M82 8 L82 28" stroke="var(--ink)" stroke-width="1.3" stroke-linecap="round" />
    <rect x="2" y="2" width="86" height="6" fill="url(#hatch-fine)" opacity="0.4" />
  </symbol>

  <symbol id="obj-filing-tower" viewBox="0 0 40 90">
    <rect x="1" y="1" width="38" height="88" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" />
    <line x1="1" y1="16" x2="39" y2="16" stroke="var(--ink)" stroke-width="0.8" />
    <line x1="1" y1="33" x2="39" y2="33" stroke="var(--ink)" stroke-width="0.8" />
    <line x1="1" y1="50" x2="39" y2="50" stroke="var(--ink)" stroke-width="0.8" />
    <line x1="1" y1="67" x2="39" y2="67" stroke="var(--ink)" stroke-width="0.8" />
    <rect x="1" y="50" width="38" height="17" fill="url(#hatch-fine)" opacity="0.5" />
    <rect x="1" y="67" width="38" height="22" fill="url(#hatch-cross)" opacity="0.4" />
  </symbol>

  <symbol id="obj-stairs" viewBox="0 0 100 60">
    <path d="M0 60 L0 50 L14 50 L14 40 L28 40 L28 30 L42 30 L42 20 L56 20 L56 10 L70 10 L70 0 L100 0"
      fill="none" stroke="var(--ink)" stroke-width="1.2" stroke-linecap="round" />
  </symbol>

  <symbol id="obj-stamp-tool" viewBox="0 0 30 40">
    <rect x="6" y="2" width="18" height="10" rx="1" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" />
    <path d="M12 12 L10 28 M18 12 L20 28" stroke="var(--ink)" stroke-width="1.1" />
    <ellipse cx="15" cy="32" rx="11" ry="5" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.2" />
    <ellipse cx="15" cy="32" rx="6" ry="2.6" fill="none" stroke="var(--brass)" stroke-width="1" />
  </symbol>

  <symbol id="obj-envelope" viewBox="0 0 40 28">
    <rect x="1" y="1" width="38" height="26" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" />
    <path d="M1 1 L20 16 L39 1" fill="none" stroke="var(--ink)" stroke-width="1" />
  </symbol>

  <symbol id="obj-scale" viewBox="0 0 80 70">
    <line x1="40" y1="2" x2="40" y2="50" stroke="var(--ink)" stroke-width="1.3" />
    <line x1="10" y1="14" x2="70" y2="14" stroke="var(--ink)" stroke-width="1.1" />
    <path d="M10 14 L4 30 L16 30 Z" fill="none" stroke="var(--ink)" stroke-width="0.9" stroke-linejoin="round" />
    <path d="M70 14 L64 30 L76 30 Z" fill="none" stroke="var(--ink)" stroke-width="0.9" stroke-linejoin="round" />
    <path d="M26 54 L54 54 L48 64 L32 64 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" />
  </symbol>

  <symbol id="obj-lantern" viewBox="0 0 26 40">
    <path d="M9 4 L17 4 L17 10 L9 10 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1" />
    <path d="M6 10 L20 10 L17 32 L9 32 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" />
    <circle cx="13" cy="20" r="3.4" fill="var(--brass)" opacity="0.8" />
    <line x1="13" y1="0" x2="13" y2="4" stroke="var(--ink)" stroke-width="1" />
  </symbol>

  <symbol id="obj-clock-wheel" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="46" fill="none" stroke="var(--ink)" stroke-width="1.3" />
    <circle cx="50" cy="50" r="38" fill="none" stroke="var(--brass)" stroke-width="0.8" />
    <line x1="50" y1="4" x2="50" y2="14" stroke="var(--ink)" stroke-width="1" />
    <line x1="50" y1="86" x2="50" y2="96" stroke="var(--ink)" stroke-width="1" />
    <line x1="4" y1="50" x2="14" y2="50" stroke="var(--ink)" stroke-width="1" />
    <line x1="86" y1="50" x2="96" y2="50" stroke="var(--ink)" stroke-width="1" />
    <line x1="50" y1="50" x2="50" y2="18" stroke="var(--ink)" stroke-width="1.4" stroke-linecap="round" />
    <line x1="50" y1="50" x2="74" y2="50" stroke="var(--ink)" stroke-width="1.1" stroke-linecap="round" />
  </symbol>

  <symbol id="obj-bird" viewBox="0 0 30 20">
    <path d="M2 14 C8 6 12 6 15 10 C18 6 22 6 28 14 C22 11 18 12 15 16 C12 12 8 11 2 14 Z" fill="var(--ink)" opacity="0.85" />
  </symbol>

  <symbol id="obj-canine" viewBox="0 0 50 36">
    <path d="M4 34 C2 22 6 14 12 10 L10 2 L16 8 L22 6 L24 10 C34 12 42 20 46 34 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.1" stroke-linejoin="round" />
    <path d="M28 12 C36 15 42 22 46 34 L34 34 C33 24 31 16 28 12 Z" fill="url(#hatch-fine)" opacity="0.5" />
  </symbol>

  <!-- Einfache wiederverwendbare Objekte für reduzierte Motive -->
  <symbol id="obj-folder" viewBox="0 0 100 76">
    <path d="M2 14 L2 72 L98 72 L98 20 L46 20 L40 14 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round" />
    <line x1="2" y1="26" x2="98" y2="26" stroke="var(--ink)" stroke-width="0.8" opacity="0.5" />
  </symbol>

  <symbol id="obj-letter" viewBox="0 0 100 84">
    <rect x="2" y="24" width="96" height="58" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.2" />
    <path d="M2 24 L50 56 L98 24" fill="none" stroke="var(--ink)" stroke-width="1" />
    <path d="M28 2 L72 2 L72 44 L50 34 L28 44 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round" />
    <line x1="36" y1="14" x2="64" y2="14" stroke="var(--ink)" stroke-width="0.8" opacity="0.6" />
    <line x1="36" y1="22" x2="58" y2="22" stroke="var(--ink)" stroke-width="0.8" opacity="0.6" />
  </symbol>

  <symbol id="obj-jug" viewBox="0 0 40 50">
    <path d="M12 6 L28 6 L28 14 C34 18 34 30 30 38 C27 46 13 46 10 38 C6 30 6 18 12 14 Z"
      fill="var(--parchment)" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round" />
    <path d="M12 6 L8 2 M28 6 L32 2" fill="none" stroke="var(--ink)" stroke-width="1" stroke-linecap="round" />
  </symbol>

  <!-- Motiv-Grundlagen: Boden und Himmelsfläche, in jedem Kartenmotiv als Hintergrundebene nutzbar -->
  <symbol id="motif-ground" viewBox="0 0 232 256">
    <line x1="0" y1="226" x2="232" y2="226" stroke="var(--ink)" stroke-width="1" opacity="0.55" />
    <rect x="0" y="226" width="232" height="30" fill="url(#hatch-fine)" opacity="0.3" />
  </symbol>
  <symbol id="motif-sky" viewBox="0 0 232 256">
    <rect x="0" y="0" width="232" height="140" fill="url(#hatch-sage)" opacity="0.14" />
  </symbol>

  <symbol id="obj-tree-sprout" viewBox="0 0 30 40">
    <path d="M15 40 L15 18" stroke="var(--ink)" stroke-width="1.2" stroke-linecap="round" />
    <path d="M15 22 C6 20 4 12 6 6 C12 8 16 14 15 22 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1" />
    <path d="M15 18 C24 16 26 9 24 4 C18 6 14 11 15 18 Z" fill="var(--parchment)" stroke="var(--ink)" stroke-width="1" />
  </symbol>

</defs>
</svg>
`
