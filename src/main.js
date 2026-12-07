import './style.css'
import { SHARED_DEFS_MARKUP } from './cards/sketchkit.js'
import { CARDS, renderCardFace, renderCardBack } from './cards/index.js'

const STORAGE_KEY = 'stempelUndSchicksal:tageskarte'
const IDLE_TIMEOUT_MS = 90_000

const params = new URLSearchParams(window.location.search)
const isExponat = params.has('exponat')

if (isExponat) document.documentElement.classList.add('exponat')

// --- Zufall ---------------------------------------------------------------

function randomIndex(max) {
  const buf = new Uint32Array(1)
  crypto.getRandomValues(buf)
  return buf[0] % max
}

function pickCardId(excludeId) {
  if (CARDS.length <= 1) return 0
  let id
  do {
    id = randomIndex(CARDS.length)
  } while (id === excludeId)
  return id
}

// --- Tageskarte-Speicher ---------------------------------------------------

function todayKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function loadStoredDailyCardId() {
  if (isExponat) return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (data && data.date === todayKey() && Number.isInteger(data.cardId) && CARDS[data.cardId]) {
      return data.cardId
    }
  } catch (err) {
    // localStorage nicht verfügbar oder Daten beschädigt – einfach frisch starten
  }
  return null
}

function saveDailyCardId(cardId) {
  if (isExponat) return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: todayKey(), cardId }))
  } catch (err) {
    // kein Speicher verfügbar – Tageskarte wird dann nicht über Reloads hinweg gemerkt
  }
}

// --- DOM-Aufbau --------------------------------------------------------------

const app = document.getElementById('app')

const sharedDefsHost = document.createElement('div')
sharedDefsHost.innerHTML = SHARED_DEFS_MARKUP
app.appendChild(sharedDefsHost.firstElementChild)

const root = document.createElement('div')
root.className = 'site'
root.innerHTML = `
  <div class="moon-row" aria-hidden="true">
    <svg viewBox="0 0 20 20"><use href="#moon-new" /></svg>
    <svg viewBox="0 0 20 20"><use href="#moon-crescent" /></svg>
    <svg viewBox="0 0 20 20"><use href="#moon-half" /></svg>
    <svg viewBox="0 0 20 20"><use href="#moon-gibbous" /></svg>
    <svg viewBox="0 0 20 20"><use href="#moon-full" /></svg>
  </div>

  <header class="site-header">
    <h1 class="site-title">Stempel und Schicksal</h1>
    <p class="site-subtitle">Das Verwaltungstarot. Zieh deine Tageskarte.</p>
  </header>

  <main class="stage" id="stage">
    <div class="card-wrap is-stack" id="card-wrap" role="button" tabindex="0"
         aria-label="Stempel und Schicksal: Tageskarte ziehen">
      <div class="card-flip" id="card-flip">
        <div class="card-face is-back" id="card-back"></div>
        <div class="card-face is-front" id="card-front"></div>
      </div>
    </div>

    <div class="reading" id="reading" hidden>
      <p class="reading-oldname" id="reading-oldname"></p>
      <p class="reading-text" id="reading-text"></p>
      <p class="reading-question" id="reading-question"></p>
      <div class="actions">
        <button type="button" class="btn btn-ghost" id="redraw-btn">Noch einmal ziehen</button>
      </div>
    </div>

    <div class="actions" id="initial-actions">
      <button type="button" class="btn btn-primary" id="draw-btn">Tageskarte ziehen</button>
    </div>
  </main>

  <p class="visually-hidden" id="announcer" aria-live="polite" role="status"></p>
`
app.appendChild(root)

const stage = document.getElementById('stage')
const cardWrap = document.getElementById('card-wrap')
const cardFlip = document.getElementById('card-flip')
const cardBackEl = document.getElementById('card-back')
const cardFrontEl = document.getElementById('card-front')
const reading = document.getElementById('reading')
const readingOldname = document.getElementById('reading-oldname')
const readingText = document.getElementById('reading-text')
const readingQuestion = document.getElementById('reading-question')
const initialActions = document.getElementById('initial-actions')
const drawBtn = document.getElementById('draw-btn')
const redrawBtn = document.getElementById('redraw-btn')
const announcer = document.getElementById('announcer')

cardBackEl.innerHTML = renderCardBack()
cardBackEl.setAttribute('aria-hidden', 'true')

// --- Zustand -----------------------------------------------------------------

let dailyCardId = loadStoredDailyCardId()
let lastShownId = dailyCardId
let idleTimer = null
let isAnimating = false

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const FLIP_DURATION_MS = prefersReducedMotion ? 150 : 1200
const FLIP_BACK_HOLD_MS = prefersReducedMotion ? 80 : 300

function revealCard(card, { isDaily }) {
  cardFrontEl.innerHTML = renderCardFace(card)
  stage.classList.add('is-revealed')
  cardWrap.classList.remove('is-stack')
  cardWrap.removeAttribute('role')
  cardWrap.removeAttribute('tabindex')
  cardWrap.removeAttribute('aria-label')

  requestAnimationFrame(() => {
    cardFlip.classList.add('is-flipped')
  })

  reading.hidden = false
  initialActions.hidden = true
  readingOldname.textContent = `einst: ${card.oldName}`
  readingText.textContent = card.deutung
  readingQuestion.textContent = card.frage

  announcer.textContent = `${isDaily ? 'Deine Karte für heute: ' : 'Gezogen: '}${card.newName}, einst ${card.oldName}.`
}

function drawInitial() {
  const id = pickCardId(lastShownId)
  lastShownId = id
  if (dailyCardId === null) {
    dailyCardId = id
    saveDailyCardId(id)
  }
  revealCard(CARDS[id], { isDaily: id === dailyCardId })
}

// Legt die gezeigte Karte zurück auf den Stapel (Rückseite) und zieht erst danach die nächste.
function drawAgain() {
  if (isAnimating) return
  isAnimating = true
  redrawBtn.disabled = true

  reading.hidden = true
  cardFlip.classList.remove('is-flipped')
  announcer.textContent = ''

  window.setTimeout(() => {
    const id = pickCardId(lastShownId)
    lastShownId = id
    revealCard(CARDS[id], { isDaily: dailyCardId !== null && id === dailyCardId })
    isAnimating = false
    redrawBtn.disabled = false
  }, FLIP_DURATION_MS + FLIP_BACK_HOLD_MS)
}

function resetToStart() {
  cardFlip.classList.remove('is-flipped')
  stage.classList.remove('is-revealed')
  reading.hidden = true
  initialActions.hidden = false
  cardWrap.classList.add('is-stack')
  cardWrap.setAttribute('role', 'button')
  cardWrap.setAttribute('tabindex', '0')
  cardWrap.setAttribute('aria-label', 'Stempel und Schicksal: Tageskarte ziehen')
  announcer.textContent = ''
}

cardWrap.addEventListener('click', () => {
  if (cardWrap.classList.contains('is-stack')) drawInitial()
})
cardWrap.addEventListener('keydown', (event) => {
  if (!cardWrap.classList.contains('is-stack')) return
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    drawInitial()
  }
})
drawBtn.addEventListener('click', drawInitial)
redrawBtn.addEventListener('click', drawAgain)

// Tageskarte direkt aufgedeckt zeigen, wenn sie heute schon gezogen wurde.
if (dailyCardId !== null) {
  revealCard(CARDS[dailyCardId], { isDaily: true })
  cardFlip.classList.add('is-flipped')
}

// --- Exponat-Modus: Leerlauf-Reset -------------------------------------------

if (isExponat) {
  const scheduleIdleReset = () => {
    if (idleTimer) window.clearTimeout(idleTimer)
    idleTimer = window.setTimeout(resetToStart, IDLE_TIMEOUT_MS)
  }
  ;['click', 'keydown', 'pointerdown', 'touchstart'].forEach((evt) => {
    window.addEventListener(evt, scheduleIdleReset, { passive: true })
  })
  scheduleIdleReset()
}
