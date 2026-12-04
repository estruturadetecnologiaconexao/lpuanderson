import { useEffect } from 'react'
import { useRoute } from './lib/router.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import { About, Differential, Faq, FinalCta, Pains, Proof, Steps } from './components/Sections.jsx'
import { Footer, StickyCta } from './components/Chrome.jsx'
import ThankYou from './pages/ThankYou.jsx'
import Privacy from './pages/Privacy.jsx'
import DiagonalBand from './components/DiagonalBand.jsx'
import { useDiagonalGallery } from './hooks/useDiagonalGallery.js'

function Landing() {
  useEffect(() => { document.title = 'Uanderson Souza · Consultoria em manejo da manga no Vale do São Francisco' }, [])
  useDiagonalGallery() // fotos da seção 02 em diagonal
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />          {/* 01 */}
        <DiagonalBand />  {/* efeito diagonal: faixas cruzadas */}
        <Proof />         {/* 02 */}
        <About />         {/* 03 */}
        <Pains />         {/* 04 */}
        <Steps />         {/* 05 */}
        <Differential />  {/* 06 */}
        <Faq />           {/* 07 */}
        <FinalCta />      {/* 08 */}
      </main>
      <Footer />
      <StickyCta />
    </>
  )
}

export default function App() {
  const route = useRoute()
  if (route === '/obrigado') return <ThankYou />
  if (route === '/privacidade') return <Privacy />
  return <Landing key="landing" />
}
