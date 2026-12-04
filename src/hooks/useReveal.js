import { useEffect, useRef, useState } from 'react'

// Um único IntersectionObserver compartilhado para todos os elementos .reveal
let observer = null
const getObserver = () => {
  if (observer || typeof IntersectionObserver === 'undefined') return observer
  observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); observer.unobserve(e.target) }
    }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )
  return observer
}

export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = getObserver()
    if (!el) return
    if (!io) { el.classList.add('is-visible'); return }
    io.observe(el)
    return () => io.unobserve(el)
  }, [])
  return ref
}

/** true quando o elemento (por id) está visível na tela */
export function useInView(id, options = { threshold: 0.15 }) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = document.getElementById(id)
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), options)
    io.observe(el)
    return () => io.disconnect()
  }, [id])
  return inView
}

export function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    let raf = 0
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setScrolled(window.scrollY > offset)) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [offset])
  return scrolled
}
