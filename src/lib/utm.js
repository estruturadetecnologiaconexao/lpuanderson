// Captura UTMs e cliques de anúncio na primeira visita e guarda na sessão,
// para não perder a origem se a pessoa navegar antes de enviar.
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid']
const STORE = 'us_lp_attribution'

export function captureAttribution() {
  let saved = {}
  try { saved = JSON.parse(sessionStorage.getItem(STORE) || '{}') } catch { /* storage bloqueado */ }

  const params = new URLSearchParams(window.location.search)
  const fresh = {}
  KEYS.forEach((k) => { const v = params.get(k); if (v) fresh[k] = v.slice(0, 200) })

  const data = {
    ...saved,
    ...fresh,
    landing_page: saved.landing_page || window.location.href.split('#')[0],
    referrer: saved.referrer ?? document.referrer ?? '',
  }
  try { sessionStorage.setItem(STORE, JSON.stringify(data)) } catch { /* ignore */ }
  return data
}

export function getAttribution() {
  try { return JSON.parse(sessionStorage.getItem(STORE) || '{}') } catch { return captureAttribution() }
}
