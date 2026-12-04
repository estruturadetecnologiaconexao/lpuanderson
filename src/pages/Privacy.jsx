import { useEffect } from 'react'
import { Link } from '../lib/router.jsx'

// RASCUNHO de política de privacidade (LGPD). Substituir pelo texto validado pelo jurídico antes de publicar.
export default function Privacy() {
  useEffect(() => { document.title = 'Política de privacidade · Uanderson Souza' }, [])
  return (
    <main id="conteudo" className="min-h-[100dvh] bg-creme px-5 py-14 text-mata sm:px-8">
      <article className="mx-auto max-w-2xl">
        <Link to="/" className="text-sm font-semibold text-pomar underline underline-offset-4">← Voltar</Link>
        <h1 className="mt-8 text-4xl font-extrabold">Política de privacidade</h1>
        <div className="mt-8 space-y-5 text-[1.02rem] leading-relaxed text-mata/80 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-mata">
          <p>Esta página explica como Uanderson Souza trata os dados enviados pelo formulário deste site, de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
          <h2>Quais dados coletamos</h2>
          <p>Nome, WhatsApp, e-mail (se informado), cidade ou região, tamanho da área, fase do pomar, principal desafio e interesse no curso. Também registramos a origem da visita (parâmetros de campanha) e dados técnicos de navegação.</p>
          <h2>Para que usamos</h2>
          <p>Para entrar em contato pelo WhatsApp sobre consultoria e acompanhamento técnico, avisar sobre o curso quando você marcar esse interesse e medir o desempenho das campanhas.</p>
          <h2>Base legal</h2>
          <p>Consentimento, dado ao marcar a caixa de autorização no formulário. Você pode retirá-lo a qualquer momento.</p>
          <h2>Com quem compartilhamos</h2>
          <p>Com ferramentas que nos ajudam a operar o atendimento e medir resultados (CRM, planilhas, Meta e Google). Não vendemos seus dados.</p>
          <h2>Por quanto tempo guardamos</h2>
          <p>Enquanto houver relacionamento ou até você pedir a exclusão.</p>
          <h2>Seus direitos</h2>
          <p>Você pode pedir acesso, correção ou exclusão dos seus dados, ou retirar o consentimento, falando com a gente pelo WhatsApp informado no site.</p>
        </div>
      </article>
    </main>
  )
}
