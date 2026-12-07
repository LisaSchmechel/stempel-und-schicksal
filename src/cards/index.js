import cardsData from '../data/cards.json'
import { cardFaceSVG, cardBackSVG, categoryLabel } from './shared.js'

import { motif as motif0 } from './motifs/0-die-neue.js'
import { motif as motif1 } from './motifs/1-der-tueftler.js'
import { motif as motif2 } from './motifs/2-der-alte-hase.js'
import { motif as motif3 } from './motifs/3-die-mutter-aller-formulare.js'
import { motif as motif4 } from './motifs/4-der-dienstweg.js'
import { motif as motif5 } from './motifs/5-der-bewahrer.js'
import { motif as motif6 } from './motifs/6-die-mitzeichnenden.js'
import { motif as motif7 } from './motifs/7-die-umlaufmappe.js'
import { motif as motif8 } from './motifs/8-die-buergerin.js'
import { motif as motif9 } from './motifs/9-die-einzelkaempferin.js'
import { motif as motif10 } from './motifs/10-die-frist.js'
import { motif as motif11 } from './motifs/11-das-ermessen.js'
import { motif as motif12 } from './motifs/12-die-wiedervorlage.js'
import { motif as motif13 } from './motifs/13-das-abschaffen.js'
import { motif as motif14 } from './motifs/14-die-abstimmungsschleife.js'
import { motif as motif15 } from './motifs/15-das-altsystem.js'
import { motif as motif16 } from './motifs/16-die-pruefung.js'
import { motif as motif17 } from './motifs/17-der-stempel.js'
import { motif as motif18 } from './motifs/18-die-zustaendigkeit.js'
import { motif as motif19 } from './motifs/19-der-bescheid.js'
import { motif as motif20 } from './motifs/20-der-widerspruch.js'
import { motif as motif21 } from './motifs/21-die-veraktung.js'

const MOTIFS = [
  motif0, motif1, motif2, motif3, motif4, motif5, motif6, motif7, motif8, motif9, motif10,
  motif11, motif12, motif13, motif14, motif15, motif16, motif17, motif18, motif19, motif20, motif21,
]

export const CARDS = cardsData.map((card) => ({
  ...card,
  ariaLabel: `${card.newName}, einst ${card.oldName}: Kartenmotiv der Kategorie ${categoryLabel(card.category).toLowerCase()}.`,
}))

export function renderCardFace(card) {
  return cardFaceSVG({
    id: card.id,
    numeral: card.numeral,
    category: card.category,
    newName: card.newName,
    az: card.az,
    motifInner: MOTIFS[card.id],
    ariaLabel: card.ariaLabel,
  })
}

export function renderCardBack() {
  return cardBackSVG()
}

export { categoryLabel }
