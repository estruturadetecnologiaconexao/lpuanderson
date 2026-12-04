import { useEffect, useState } from 'react'
import { footer } from '../content.js'
import { whatsappLink } from '../config.js'
import { scrollToForm } from '../lib/scroll.js'
import { track } from '../lib/tracking.js'
import { Link } from '../lib/router.jsx'
import { ArrowIcon, WhatsIcon } from './ui.jsx'

/**
 * Barra fixa no rodapé: aparece depois que o topo (hero) sai da tela
 * e some quando qualquer formulário está visível.
 */
export function StickyCta() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('topo')
    const forms = [...document.querySelectorAll('[data-lead-form]')]
    if (!hero || typeof IntersectionObserver === 'undefined') return
    const state = { heroVisible: true, formVisible: new Set() }
    const update = () => setShow(!state.heroVisible && state.formVisible.size === 0)

    const heroIo = new IntersectionObserver(([e]) => { state.heroVisible = e.isIntersecting; update() }, { threshold: 0.05 })
    const formIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? state.formVisible.add(e.target) : state.formVisible.delete(e.target)))
      update()
    }, { threshold: 0.08 })
    heroIo.observe(hero)
    forms.forEach((f) => formIo.observe(f))
    return () => { heroIo.disconnect(); formIo.disconnect() }
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-mata/90 px-4 pt-3 backdrop-blur-xl transition-all duration-500 ease-out md:inset-x-auto md:bottom-6 md:right-6 md:rounded-2xl md:border md:p-2 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0 md:translate-y-8'
      }`}
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      aria-hidden={!show}
    >
      <button
        type="button"
        tabIndex={show ? 0 : -1}
        onClick={() => { track('cta_click', { cta_location: 'sticky' }); scrollToForm('formulario-final') }}
        className="group btn-primary btn-shimmer w-full !px-4 text-[0.98rem] sm:text-[1.05rem] md:w-auto"
      >
        <span className="whitespace-nowrap">Quero conversar sobre a minha área</span> <ArrowIcon className="hidden h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 min-[400px]:block" />
      </button>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="bg-mata px-5 pb-28 pt-14 text-creme/75 sm:px-8 md:pb-14">
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <img src="/brand/logo-h-negativo.webp" alt="Uanderson Souza · Engenheiro agrônomo · Manga" width="560" height="150" loading="lazy" className="h-11 w-auto" />
          <p className="mt-4 max-w-sm text-[0.95rem]">{footer.region}</p>
        </div>
        <div className="flex flex-col gap-3 text-[0.95rem] md:items-end">
          <a href={footer.instagram.url} target="_blank" rel="noopener" className="hover:text-manga" onClick={() => track('instagram_click')}>
            Instagram {footer.instagram.handle}
          </a>
          <a href={whatsappLink('Olá, Uanderson! Vim pelo site.')} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-manga"
            onClick={() => track('whatsapp_click', { from: 'footer' })}>
            <WhatsIcon className="h-4 w-4" /> WhatsApp
          </a>
          <Link to="/privacidade" className="hover:text-manga">Política de privacidade</Link>
          <p className="text-sm text-creme/45">© {new Date().getFullYear()} Uanderson Souza. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
