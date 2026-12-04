import { useEffect, useRef } from 'react'
import { registerDiagonal } from '../lib/diagonal.js'

// Nova seção decorativa: duas faixas inclinadas que cruzam a tela em diagonais opostas
// conforme a rolagem. Conteúdo só reforça o que já está na página (fases do manejo e região).
const FASES = ['Poda', 'PBZ', 'Maturação de ramos', 'Indução floral', 'Florada', 'Frutificação']
const PROMESSA = ['Acompanhamento técnico de perto', 'Em cada fase do pomar', 'Vale do São Francisco']

const Mango = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="currentColor" d="M15.6 3.2c-.9-.4-2.2-.3-3 .6.6-.1 1.4 0 2 .4-.7.2-1.2.6-1.6 1.1C9 5.4 5 8.8 5 13.9 5 18 7.9 21 11.7 21c4.3 0 7.3-3.6 7.3-8.1 0-3.4-1.6-5.9-4.1-7.1.4-.5.6-1.1.7-2.6z" />
  </svg>
)

function Strip({ words, tone, motion }) {
  const track = useRef(null)
  const wrap = useRef(null)
  useEffect(() => registerDiagonal(track.current, { ...motion, centerX: true, container: wrap.current }), [])

  // repete o conteúdo para a faixa nunca mostrar ponta, mesmo com o deslocamento
  const seq = Array.from({ length: 6 }, () => words).flat()
  const solid = tone === 'solid'
  return (
    <div ref={wrap} className="relative h-[68px] sm:h-[84px] md:h-[104px]">
      <div
        ref={track}
        className={`absolute left-1/2 top-0 flex h-full w-max items-center gap-6 whitespace-nowrap px-6 will-change-transform md:gap-10 ${
          solid ? 'bg-manga text-mata shadow-[0_18px_50px_-18px_rgba(244,169,31,.6)]' : 'border-y border-creme/20 bg-mata text-creme'
        }`}
      >
        {seq.map((w, i) => (
          <span key={i} className="flex items-center gap-6 md:gap-10">
            <span className={`font-display text-[1.6rem] font-extrabold tracking-[-0.02em] sm:text-4xl md:text-[3.2rem] ${solid ? '' : 'text-creme/90'}`}>
              {w}
            </span>
            <Mango className={`h-5 w-5 shrink-0 md:h-7 md:w-7 ${solid ? 'text-pomar' : 'text-manga'}`} />
          </span>
        ))}
      </div>
    </div>
  )
}

export default function DiagonalBand() {
  return (
    // overflow-x hidden + overflow clip: o movimento nunca cria rolagem lateral
    <section aria-hidden="true" className="relative overflow-hidden bg-mata py-16 [overflow:clip] sm:py-20 md:py-28">
      <div className="flex flex-col gap-10 md:gap-14">
        {/* sobe da esquerda-baixo para a direita-cima */}
        <Strip words={FASES} tone="solid" motion={{ x: 260, y: -36, rotate: -4 }} />
        {/* cruza na diagonal oposta */}
        <Strip words={PROMESSA} tone="outline" motion={{ x: -260, y: -24, rotate: 3 }} />
      </div>
    </section>
  )
}
