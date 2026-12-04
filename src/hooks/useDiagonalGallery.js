import { useEffect } from 'react'
import { registerDiagonal } from '../lib/diagonal.js'

/**
 * Aplica o movimento diagonal nas fotos da galeria de campo (seção 02) sem mexer no markup:
 * cada foto desliza dentro da própria moldura, em diagonais alternadas.
 * O <li> (moldura) já tem overflow-hidden; a imagem ganha scale para nunca mostrar borda.
 */
export function useDiagonalGallery(selector = '#campo ul[aria-label="Fotos de campo"] > li') {
  useEffect(() => {
    const frames = [...document.querySelectorAll(selector)]
    const offs = frames.map((li, i) => {
      const media = li.firstElementChild
      if (!media) return () => {}
      media.style.willChange = 'transform'
      media.style.transition = 'none' // o lerp já suaviza; transição CSS causaria atraso
      const dir = i % 2 === 0 ? 1 : -1
      return registerDiagonal(media, { x: 22 * dir, y: -22 * dir, scale: 1.16, container: li, mobileFactor: 0.6 })
    })
    return () => offs.forEach((off) => off())
  }, [selector])
}
