// Rolagem suave até o formulário mais próximo + foco no primeiro campo ao terminar.

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function whenScrollEnds(cb) {
  let done = false
  const finish = () => { if (done) return; done = true; window.removeEventListener('scrollend', finish); cb() }
  if ('onscrollend' in window) window.addEventListener('scrollend', finish, { once: true })
  setTimeout(finish, 900) // fallback (Safari) e caso já esteja no lugar
}

export function scrollToForm(preferredId) {
  const forms = [...document.querySelectorAll('[data-lead-form]')]
  if (!forms.length) return
  let target = preferredId ? document.getElementById(preferredId) : null
  if (!target) {
    // o formulário mais próximo da posição atual
    target = forms.reduce((best, el) => {
      const d = Math.abs(el.getBoundingClientRect().top)
      return !best || d < best.d ? { el, d } : best
    }, null).el
  }
  const headerOffset = 88
  const top = target.getBoundingClientRect().top + window.scrollY - headerOffset
  window.scrollTo({ top, behavior: prefersReduced() ? 'auto' : 'smooth' })
  whenScrollEnds(() => {
    const first = target.querySelector('input:not([type=hidden]), select')
    first?.focus({ preventScroll: true })
  })
}

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - 72
  window.scrollTo({ top, behavior: prefersReduced() ? 'auto' : 'smooth' })
}
