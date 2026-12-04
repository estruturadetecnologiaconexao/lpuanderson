import { useEffect, useRef, useState } from 'react'
import { useScrolled } from '../hooks/useReveal.js'
import { scrollToForm, scrollToId } from '../lib/scroll.js'
import { track } from '../lib/tracking.js'
import { XIcon } from './ui.jsx'

const NAV = [
  { id: 'campo', label: 'No campo' },
  { id: 'quem-sou', label: 'Quem sou' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'duvidas', label: 'Dúvidas' },
]

export default function Header() {
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const panelRef = useRef(null)
  const solid = scrolled || open

  // trava o fundo e fecha com Esc quando o menu está aberto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus() } }
    window.addEventListener('keydown', onKey)
    panelRef.current?.querySelector('a,button')?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id) => { setOpen(false); setTimeout(() => scrollToId(id), open ? 220 : 0) }
  const cta = () => { setOpen(false); track('cta_click', { cta_location: 'header' }); setTimeout(() => scrollToForm(), open ? 220 : 0) }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'bg-creme/80 shadow-[0_1px_0_rgba(31,42,28,.08)] backdrop-blur-xl backdrop-saturate-150' : 'bg-transparent'
      }`}
    >
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-manga focus:px-4 focus:py-2 focus:font-semibold focus:text-mata">
        Pular para o conteúdo
      </a>
      <div className={`container-page flex items-center justify-between px-5 transition-all duration-300 sm:px-8 ${solid ? 'h-16' : 'h-20 md:h-24'}`}>
        <a href="/" aria-label="Uanderson Souza, início" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="relative block h-9 w-[150px] md:h-10 md:w-[168px]">
          <img src="/brand/logo-h-negativo.webp" alt="Uanderson Souza · Engenheiro agrônomo · Manga" width="560" height="150"
            className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-300 ${solid ? 'opacity-0' : 'opacity-100'}`} />
          <img src="/brand/logo-h-verde.webp" alt="" aria-hidden="true" width="560" height="150"
            className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-300 ${solid ? 'opacity-100' : 'opacity-0'}`} />
        </a>

        <nav aria-label="Seções da página" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <button key={n.id} type="button" onClick={() => go(n.id)}
              className={`rounded-lg px-3.5 py-2 text-[0.95rem] font-medium transition-colors ${solid ? 'text-mata/75 hover:bg-mata/5 hover:text-mata' : 'text-creme/85 hover:bg-white/10 hover:text-creme'}`}>
              {n.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={cta}
            className={`btn-primary hidden !min-h-[44px] !rounded-lg !px-4 !text-[0.95rem] sm:inline-flex ${solid ? '' : '!shadow-none'}`}>
            Quero conversar
          </button>
          <button
            ref={btnRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className={`grid h-11 w-11 place-items-center rounded-lg transition-colors lg:hidden ${solid ? 'text-mata hover:bg-mata/5' : 'text-creme hover:bg-white/10'}`}
          >
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span className={`absolute left-0 h-0.5 w-6 rounded bg-current transition-all duration-300 ${open ? 'top-[7px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-[7px] h-0.5 w-6 rounded bg-current transition-opacity duration-200 ${open ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`absolute left-0 h-0.5 w-6 rounded bg-current transition-all duration-300 ${open ? 'top-[7px] -rotate-45' : 'top-[14px]'}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        ref={panelRef}
        hidden={!open}
        className="border-t border-mata/10 bg-creme/95 px-5 pb-8 pt-3 backdrop-blur-xl lg:hidden"
        style={{ height: 'calc(100dvh - 4rem)' }}
      >
        <nav aria-label="Menu" className="flex flex-col">
          {NAV.map((n, i) => (
            <button key={n.id} type="button" onClick={() => go(n.id)}
              className="hero-in border-b border-mata/10 py-4 text-left font-display text-2xl font-bold text-mata"
              style={{ '--d': `${i * 40}ms` }}>
              {n.label}
            </button>
          ))}
        </nav>
        <button type="button" onClick={cta} className="btn-primary btn-shimmer mt-8 w-full">Quero conversar sobre a minha área</button>
        <button type="button" onClick={() => setOpen(false)} className="sr-only focus:not-sr-only"><XIcon className="h-5 w-5" /> Fechar</button>
      </div>
    </header>
  )
}
