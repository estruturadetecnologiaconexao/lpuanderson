import { useState } from 'react'
import { about, diff, faq, finalCta, footer, pains, proof, steps } from '../content.js'
import { track } from '../lib/tracking.js'
import { CheckIcon, CtaButton, InstagramIcon, Media, PlayIcon, Reveal, XIcon } from './ui.jsx'
import LeadForm from './LeadForm.jsx'

/* ───────────── 02 · Prova de campo ───────────── */
// ao tocar um vídeo, pausa os outros da página
const pauseOthers = (e) => document.querySelectorAll('video').forEach((v) => { if (v !== e.currentTarget) v.pause() })

function VideoCard({ video, index }) {
  const [playing, setPlaying] = useState(false)
  const label = video.caption || video.label
  const play = () => { if (!video.src) return; setPlaying(true); track('video_play', { video: label }) }
  return (
    <figure className="w-[78%] shrink-0 snap-center sm:w-[46%] md:w-auto">
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-mata shadow-xl ring-1 ring-white/10">
        {playing ? (
          // carrega o vídeo só ao dar play (economia de dados no 4G do campo)
          <video src={video.src} poster={video.poster || undefined} controls autoPlay playsInline preload="none"
            onPlay={pauseOthers} aria-label={label} className="h-full w-full object-cover" />
        ) : (
          <button type="button" onClick={play} disabled={!video.src}
            aria-label={video.src ? `Assistir: ${label}` : `${label} (vídeo em edição)`}
            className="group absolute inset-0 h-full w-full disabled:cursor-default">
            <Media src={video.poster} alt="" label={video.src ? '' : 'Vídeo em edição'} />
            <span className="absolute inset-0 bg-gradient-to-t from-mata/80 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-manga text-mata shadow-lg transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
              <PlayIcon className="ml-1 h-7 w-7" />
            </span>
          </button>
        )}
      </div>
      {video.caption && (
        <figcaption className="mt-3 text-[0.95rem] font-medium text-creme/85">
          <span className="mr-2 font-display font-bold text-manga">0{index + 1}</span>{video.caption}
        </figcaption>
      )}
    </figure>
  )
}

export function Proof() {
  return (
    <section id="campo" aria-labelledby="campo-title" className="section bg-mata text-creme">
      <div className="container-page">
        <Reveal as="h2" id="campo-title" className="max-w-3xl text-[2rem] font-extrabold sm:text-5xl">{proof.title}</Reveal>

        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
          role="list" aria-label="Vídeos de campo">
          {proof.videos.map((v, i) => (
            <Reveal key={v.src} delay={i * 90} className="contents md:block" role="listitem"><VideoCard video={v} index={i} /></Reveal>
          ))}
        </div>
        <p className="mt-2 text-center text-sm text-creme/50 md:hidden" aria-hidden="true">Deslize para o lado →</p>

        <Reveal className="mt-12 flex flex-col items-start gap-5 rounded-3xl bg-white/5 p-7 ring-1 ring-white/10 sm:p-9 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl font-display text-2xl font-bold leading-snug">{proof.instagram.text}</p>
          <a href={footer.instagram.url} target="_blank" rel="noopener"
            onClick={() => track('instagram_click', { location: 'campo' })}
            className="group btn-primary w-full shrink-0 md:w-auto">
            <InstagramIcon className="h-5 w-5" />
            {proof.instagram.button}
            <span className="sr-only"> {footer.instagram.handle} (abre em nova aba)</span>
          </a>
        </Reveal>

        {proof.testimonials.length > 0 && (
          <div className="mt-16">
            <h3 className="text-2xl font-bold">Quem eu acompanho</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {proof.testimonials.map((t, i) => (
                <VideoCard key={t.name} index={i} video={{ src: t.video, poster: t.poster, caption: `${t.name} · ${t.place}` }} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ───────────── 03 · Quem é Uanderson ───────────── */
export function About() {
  return (
    <section id="quem-sou" aria-labelledby="quem-title" className="section">
      <div className="container-page grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <Reveal className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
            <Media src={about.image.src} alt={about.image.alt} imgClassName="object-top" />
          </div>
          <div className="absolute -bottom-5 -right-3 hidden rounded-2xl bg-manga px-5 py-3 font-display text-lg font-extrabold text-mata shadow-xl sm:block">
            Da roça ao diploma
          </div>
        </Reveal>
        <div>
          <Reveal as="h2" id="quem-title" className="text-[2rem] font-extrabold text-mata sm:text-5xl">{about.title}</Reveal>
          <Reveal as="p" delay={100} className="mt-6 text-lg leading-relaxed text-mata/80">{about.text}</Reveal>
          <Reveal as="blockquote" delay={160} className="mt-8 border-l-4 border-manga pl-5 font-display text-2xl font-bold leading-snug text-pomar">
            {about.quote}
          </Reveal>
        </div>
      </div>

      {/* linha do tempo */}
      <ol className="container-page relative mt-16 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-20 md:grid-cols-4" aria-label="Linha do tempo">
        <span className="absolute left-0 right-0 top-[11px] hidden h-0.5 bg-gradient-to-r from-pomar/20 via-pomar to-manga md:block" aria-hidden="true" />
        {about.timeline.map((t, i) => (
          <Reveal as="li" key={t.year} delay={i * 110} className="relative">
            <span className="relative z-10 block h-6 w-6 rounded-full border-4 border-creme bg-pomar shadow ring-2 ring-pomar/30" aria-hidden="true" />
            <p className="mt-3 font-display text-3xl font-extrabold text-pomar">{t.year}</p>
            <p className="mt-1 text-[0.98rem] text-mata/75">{t.label}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

/* ───────────── 04 · As dores do produtor ───────────── */
export function Pains() {
  return (
    <section id="dores" aria-labelledby="dores-title" className="section bg-white/60">
      <div className="container-page">
        <Reveal as="h2" id="dores-title" className="text-[2rem] font-extrabold text-mata sm:text-5xl">{pains.title}</Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {pains.items.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 100}
              className="group rounded-2xl bg-creme p-5 ring-1 ring-mata/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
              <h3 className="text-xl font-bold text-mata">{p.title}</h3>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-mata/75">{p.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex flex-col items-start gap-6 rounded-3xl bg-pomar p-7 text-creme sm:p-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl font-display text-2xl font-bold leading-snug sm:text-[1.7rem]">{pains.closing}</p>
          <CtaButton location="dores" className="w-full shrink-0 md:w-auto">{pains.button}</CtaButton>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────── 05 · Como funciona ───────────── */
export function Steps() {
  return (
    <section id="como-funciona" aria-labelledby="como-title" className="section bg-[#F1ECDF]">
      <div className="container-page">
        <Reveal as="h2" id="como-title" className="text-[2rem] font-extrabold text-mata sm:text-5xl">{steps.title}</Reveal>
        <ol className="mt-12 grid gap-5 md:grid-cols-4 md:gap-6">
          {steps.items.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="relative rounded-2xl bg-creme p-6 ring-1 ring-mata/10">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-pomar font-display text-xl font-extrabold text-creme" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-5 text-xl font-bold text-mata"><span className="sr-only">Passo {i + 1}: </span>{s.title}</h3>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-mata/75">{s.text}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal as="p" className="mt-8 text-center text-lg font-medium text-pomar">{steps.note}</Reveal>
      </div>
    </section>
  )
}

/* ───────────── 06 · O diferencial ───────────── */
export function Differential() {
  return (
    <section id="diferencial" aria-labelledby="dif-title" className="section bg-mata text-creme">
      <div className="container-page">
        <Reveal as="h2" id="dif-title" className="max-w-3xl text-[2rem] font-extrabold sm:text-5xl">{diff.title}</Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr_0.9fr]">
          <Reveal className="rounded-2xl bg-white/[0.04] p-7 ring-1 ring-white/10">
            <h3 className="text-lg font-semibold text-creme/55">{diff.common.label}</h3>
            <ul className="mt-5 space-y-4">
              {diff.common.items.map((t) => (
                <li key={t} className="flex gap-3 text-creme/55"><XIcon className="mt-1 h-5 w-5 shrink-0 text-creme/35" />{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="rounded-2xl bg-manga p-7 text-mata shadow-[0_20px_60px_-20px_rgba(244,169,31,.6)]">
            <h3 className="text-lg font-extrabold">{diff.mine.label}</h3>
            <ul className="mt-5 space-y-4 font-medium">
              {diff.mine.items.map((t) => (
                <li key={t} className="flex gap-3"><CheckIcon className="mt-1 h-5 w-5 shrink-0" />{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={200} className="min-h-[260px] overflow-hidden rounded-2xl">
            <Media src={diff.image.src} alt={diff.image.alt} />
          </Reveal>
        </div>
        <Reveal as="p" className="mt-12 max-w-3xl font-display text-2xl font-bold leading-snug text-manga sm:text-3xl">{diff.closing}</Reveal>
      </div>
    </section>
  )
}

/* ───────────── 07 · Perguntas frequentes ───────────── */
export function Faq() {
  const [open, setOpen] = useState(0) // abre uma por vez; a primeira começa aberta
  return (
    <section id="duvidas" aria-labelledby="faq-title" className="section">
      <div className="container-page max-w-3xl">
        <Reveal as="h2" id="faq-title" className="text-[2rem] font-extrabold text-mata sm:text-5xl">Perguntas frequentes</Reveal>
        <div className="mt-10 divide-y divide-mata/10 border-y border-mata/10">
          {faq.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal key={item.q} delay={i * 50}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => { setOpen(isOpen ? -1 : i); if (!isOpen) track('faq_open', { question: item.q }) }}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-bold text-mata transition-colors hover:text-pomar sm:text-xl"
                  >
                    {item.q}
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-manga text-mata' : 'bg-mata/5 text-pomar'}`} aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="acc-panel" data-open={isOpen} inert={isOpen ? undefined : ''}>
                  <div><p className="pb-6 pr-12 text-[1.02rem] leading-relaxed text-mata/75">{item.a}</p></div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ───────────── 08 · Chamada final ───────────── */
export function FinalCta() {
  return (
    <section id="contato" aria-labelledby="final-title" className="relative isolate overflow-hidden bg-mata px-5 py-20 text-creme sm:px-8 md:py-28">
      <div className="absolute inset-0 -z-10">
        <Media src={finalCta.image.src} alt={finalCta.image.alt} label=" " />
        <div className="absolute inset-0 bg-gradient-to-b from-mata/80 via-mata/70 to-mata/90" />
      </div>
      <div className="mx-auto max-w-xl text-center">
        <Reveal as="h2" id="final-title" className="text-[2.3rem] font-extrabold sm:text-6xl">{finalCta.title}</Reveal>
        <Reveal as="p" delay={100} className="mt-5 text-lg text-creme/85 sm:text-xl">{finalCta.text}</Reveal>
      </div>
      <Reveal delay={180} className="mx-auto mt-10 max-w-xl text-left">
        <LeadForm formId="final" id="formulario-final" dark />
      </Reveal>
    </section>
  )
}
