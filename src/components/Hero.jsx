import { hero } from '../content.js'
import { Media } from './ui.jsx'
import LeadForm from './LeadForm.jsx'

// Teste A/B simples da headline: ?h=b mostra a alternativa (o valor fica salvo na sessão).
function pickHeadline() {
  try {
    const q = new URLSearchParams(window.location.search).get('h')
    if (q) sessionStorage.setItem('us_lp_h', q)
    return (q || sessionStorage.getItem('us_lp_h')) === 'b' ? hero.headlineB : hero.headline
  } catch { return hero.headline }
}

export default function Hero() {
  const headline = pickHeadline()
  return (
    <section id="topo" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-mata text-creme">
      {/* foto em tela cheia com área escurecida para o texto */}
      <div className="absolute inset-0 -z-10">
        <Media src={hero.image.src} alt={hero.image.alt} priority imgClassName="object-[70%_20%] md:object-[85%_15%] scale-110 blur-[6px] opacity-45 saturate-[.7]" />
        <div className="absolute inset-0 bg-gradient-to-b from-mata/70 via-mata/55 to-mata md:bg-gradient-to-r md:from-mata md:via-mata/85 md:to-mata/55" />
      </div>

      <div className="container-page grid gap-10 px-5 pb-14 pt-28 sm:px-8 md:pt-36 lg:grid-cols-[1.1fr_minmax(0,30rem)] lg:items-center lg:gap-14 lg:pb-24">
        <div className="max-w-2xl">
          <p className="eyebrow hero-in text-manga">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero-in mt-5 text-[2.5rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.1rem]" style={{ '--d': '80ms' }}>
            {headline}
          </h1>
          <p className="hero-in mt-6 max-w-xl text-[1.08rem] leading-relaxed text-creme/85 sm:text-xl" style={{ '--d': '160ms' }}>
            {hero.sub}
          </p>
        </div>

        <div className="hero-in" style={{ '--d': '220ms' }}>
          <LeadForm formId="topo" id="formulario-topo" dark />
        </div>
      </div>
    </section>
  )
}
