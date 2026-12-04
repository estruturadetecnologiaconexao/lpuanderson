import { useEffect } from 'react'
import { thankYou } from '../content.js'
import { lastWhatsappLink } from '../lib/leads.js'
import { fireLeadConversion, track } from '../lib/tracking.js'
import { Link } from '../lib/router.jsx'
import { WhatsIcon } from '../components/ui.jsx'

export default function ThankYou() {
  useEffect(() => {
    document.title = 'Obrigado · Uanderson Souza'
    fireLeadConversion() // dispara Lead uma única vez por envio
  }, [])

  return (
    <main id="conteudo" className="relative isolate grid min-h-[100dvh] place-items-center overflow-hidden bg-mata px-5 py-16 text-creme">
      <div className="media-pending absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className="w-full max-w-lg text-center">
        <img src="/brand/logo-h-negativo.webp" alt="Uanderson Souza" width="560" height="150" className="mx-auto h-11 w-auto" />
        <div className="mx-auto mt-12 grid h-20 w-20 animate-pop-in place-items-center rounded-full bg-manga text-mata shadow-xl">
          <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" strokeDasharray="24" strokeDashoffset="24" className="animate-check-draw" />
          </svg>
        </div>
        <h1 className="mt-8 text-4xl font-extrabold sm:text-5xl">{thankYou.title}</h1>
        <p className="mt-4 text-lg text-creme/85 sm:text-xl">{thankYou.text}</p>
        <a
          href={lastWhatsappLink()}
          target="_blank"
          rel="noopener"
          onClick={() => track('whatsapp_click', { from: 'obrigado' })}
          className="group btn-primary btn-shimmer mt-10 w-full sm:w-auto"
        >
          <WhatsIcon className="h-6 w-6" /> {thankYou.button}
        </a>
        <p className="mt-4 text-sm text-creme/60">{thankYou.hint}</p>
        <p className="mt-8">
          <Link to="/" className="text-sm text-creme/60 underline underline-offset-4 hover:text-creme">Voltar para a página</Link>
        </p>
      </div>
    </main>
  )
}
