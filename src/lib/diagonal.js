// ─────────────────────────────────────────────────────────────
//  Motor do Scroll Diagonal
//  Um único loop requestAnimationFrame para todos os elementos.
//  - Mede o container (sem transform) para saber o progresso do scroll
//  - Interpola (lerp) o valor atual até o alvo: movimento suave, sem engasgo
//  - Só usa transform (translate3d / rotate / scale): acelerado por GPU
//  - Amplitude reduzida abaixo de 768px; desligado com prefers-reduced-motion
// ─────────────────────────────────────────────────────────────

const items = new Set()
let rafId = 0
let dirty = true
let vh = typeof window !== 'undefined' ? window.innerHeight : 800
let mobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false
const LERP = 0.085
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function measure() {
  for (const it of items) {
    const box = (it.opts.container || it.el.parentElement).getBoundingClientRect()
    it.visible = box.bottom > -200 && box.top < vh + 200
    if (!it.visible) continue
    // 0 quando o container entra por baixo, 1 quando sai por cima → -1..1
    const p = (vh - box.top) / (vh + box.height)
    it.target = Math.max(0, Math.min(1, p)) * 2 - 1
  }
  dirty = false
}

function apply(it) {
  const o = it.opts
  const k = mobile ? (o.mobileFactor ?? 0.4) : 1
  const x = (it.cur * o.x * k).toFixed(2)
  const y = (it.cur * o.y * k).toFixed(2)
  const base = o.centerX ? 'translate3d(calc(-50% + ' + x + 'px), ' + y + 'px, 0)' : `translate3d(${x}px, ${y}px, 0)`
  it.el.style.transform = `${base}${o.rotate ? ` rotate(${o.rotate}deg)` : ''}${o.scale ? ` scale(${o.scale})` : ''}`
}

function frame() {
  rafId = 0
  if (dirty) measure()
  let moving = false
  for (const it of items) {
    if (!it.visible) continue
    const d = it.target - it.cur
    if (Math.abs(d) > 0.0004) { it.cur += d * LERP; moving = true } else it.cur = it.target
    apply(it)
  }
  if (moving) rafId = requestAnimationFrame(frame)
}

const kick = () => { dirty = true; if (!rafId) rafId = requestAnimationFrame(frame) }
const onResize = () => { vh = window.innerHeight; mobile = window.innerWidth < 768; kick() }
let listening = false

/**
 * Registra um elemento para mover na diagonal.
 * @param {HTMLElement} el
 * @param {{x:number, y:number, rotate?:number, scale?:number, centerX?:boolean, container?:HTMLElement, mobileFactor?:number}} opts
 *   x / y: deslocamento máximo em px (o sinal define a direção da diagonal)
 */
export function registerDiagonal(el, opts) {
  if (!el) return () => {}
  const it = { el, opts, cur: 0, target: 0, visible: true }
  if (reduced()) { it.opts = { ...opts, x: 0, y: 0 }; apply(it); return () => {} }
  items.add(it)
  if (!listening) {
    listening = true
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
  }
  // começa já na posição certa (sem "pulo" na primeira rolagem)
  measure(); it.cur = it.target; apply(it); kick()
  return () => { items.delete(it) }
}
