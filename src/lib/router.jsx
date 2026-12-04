import { useEffect, useState } from 'react'

// Roteador mínimo: "/" landing, "/obrigado", "/privacidade".
// O nginx devolve index.html para qualquer rota, então F5 e link direto funcionam.
export function navigate(path) {
  try {
    window.history.pushState({}, '', path)
  } catch {
    // ambiente que bloqueia pushState (ex.: pré-visualização em iframe): troca só a tela
  }
  window.__route = path
  window.dispatchEvent(new Event('app:navigate'))
  window.scrollTo(0, 0)
}

const current = () => {
  const p = window.__route || window.location.pathname
  return p.replace(/\/+$/, '') || '/'
}

export function useRoute() {
  const [route, setRoute] = useState(current)
  useEffect(() => {
    const on = () => setRoute(current())
    const onPop = () => { window.__route = undefined; on() }
    window.addEventListener('app:navigate', on)
    window.addEventListener('popstate', onPop)
    return () => { window.removeEventListener('app:navigate', on); window.removeEventListener('popstate', onPop) }
  }, [])
  return route
}

export function Link({ to, children, ...rest }) {
  return (
    <a href={to} onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); navigate(to) }} {...rest}>
      {children}
    </a>
  )
}
