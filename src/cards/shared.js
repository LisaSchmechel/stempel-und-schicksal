// Kartenrahmen: baut aus Rahmen, Stempel, Namensband und Motiv die vollständige Kartenvorderseite.

const CATEGORY_LABELS = {
  akteur: 'AKTEUR',
  objekt: 'OBJEKT',
  prozessschritt: 'PROZESSSCHRITT',
  prinzip: 'PRINZIP',
}

export function categoryLabel(category) {
  return CATEGORY_LABELS[category] ?? category.toUpperCase()
}

export function cardFaceSVG({ id, numeral, category, newName, az, motifInner, ariaLabel }) {
  return `
<svg viewBox="0 0 300 500" class="card-svg card-face-svg" role="img" aria-label="${ariaLabel}" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="300" height="500" fill="var(--card-surface)" />
  <rect x="0" y="0" width="300" height="500" filter="url(#paper-noise)" opacity="0.5" />
  <use href="#card-frame" x="0" y="0" width="300" height="500" />

  <text x="150" y="46" text-anchor="middle" class="card-numeral">${numeral}</text>
  <line x1="56" y1="44" x2="110" y2="44" class="card-rule" />
  <line x1="190" y1="44" x2="244" y2="44" class="card-rule" />

  <rect x="34" y="62" width="232" height="286" fill="none" stroke="var(--brass)" stroke-width="0.75" />
  <g transform="translate(34 62)">
    <clipPath id="motif-clip-${id}"><rect x="0" y="0" width="232" height="286" /></clipPath>
    <g clip-path="url(#motif-clip-${id})">
      ${motifInner}
    </g>
  </g>

  <g class="card-nameband">
    <line x1="34" y1="362" x2="266" y2="362" class="card-rule" />
    <text x="150" y="392" text-anchor="middle" class="card-newname">${newName}</text>
    <line x1="34" y1="410" x2="266" y2="410" class="card-rule" />
  </g>

  <text x="266" y="466" text-anchor="end" class="card-az">${az}</text>
</svg>`
}

export function cardBackSVG() {
  return `
<svg viewBox="0 0 300 500" class="card-svg card-back-svg" role="img" aria-label="Verdeckte Karte: Rückseite mit Mondphasen, Sternen und einem runden Dienstsiegel, umschrieben mit „Stempel und Schicksal“" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="300" height="500" fill="var(--card-surface-back)" />
  <rect x="0" y="0" width="300" height="500" filter="url(#paper-noise)" opacity="0.5" />
  <use href="#card-frame" x="0" y="0" width="300" height="500" />

  <g stroke="var(--brass)" stroke-width="0.6" opacity="0.6">
    ${Array.from({ length: 5 })
      .map((_, i) => `<line x1="30" y1="${40 + i * 86}" x2="270" y2="${40 + i * 86}" />`)
      .join('')}
    ${Array.from({ length: 5 })
      .map((_, i) => `<line x1="${30 + i * 60}" y1="30" x2="${30 + i * 60}" y2="470" />`)
      .join('')}
  </g>

  <g class="card-back-stars">
    ${[
      [52, 66], [238, 80], [64, 430], [230, 420], [48, 250], [250, 260], [150, 60], [150, 440],
    ]
      .map(([x, y], i) => `<path transform="translate(${x} ${y})" d="M0 -5 L1.4 -1.4 L5 0 L1.4 1.4 L0 5 L-1.4 1.4 L-5 0 L-1.4 -1.4 Z" fill="var(--brass)" opacity="${0.5 + (i % 3) * 0.15}" />`)
      .join('')}
  </g>

  <g transform="translate(150 250)">
    <circle r="86" fill="none" stroke="var(--brass)" stroke-width="1.4" />
    <circle r="78" fill="none" stroke="var(--brass)" stroke-width="0.7" />
    <circle r="58" fill="none" stroke="var(--brass)" stroke-width="0.9" />
    <path d="M -58 0 A 58 58 0 0 1 58 0" fill="none" stroke="var(--brass)" stroke-width="0.6" opacity="0.7" />

    <g fill="var(--ink)">
      <text class="card-seal-text">
        <textPath href="#seal-circle-path" startOffset="50%" text-anchor="middle">STEMPEL UND SCHICKSAL</textPath>
      </text>
    </g>
    <path id="seal-circle-path" d="M -70 0 A 70 70 0 1 1 69.9 0" fill="none" />

    <use href="#moon-crescent" x="-22" y="-32" width="18" height="18" />
    <use href="#moon-half" x="-6" y="-38" width="20" height="20" />
    <use href="#moon-full" x="16" y="-34" width="18" height="18" opacity="0.95" />
    <use href="#moon-gibbous" x="-8" y="16" width="18" height="18" />
    <use href="#moon-new" x="14" y="20" width="16" height="16" />
  </g>
</svg>`
}
