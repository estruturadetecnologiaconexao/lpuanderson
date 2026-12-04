// Meta Pixel + GA4. Só carregam se os IDs estiverem configurados.
// PageView: disparado no carregamento. Em navegação interna (pushState) o Pixel e o GA4
// (medição otimizada) registram a troca de página sozinhos.
// Lead: disparado UMA vez na página /obrigado, só se houve envio real (sem duplicar no F5).
import { config } from '../config.js'

let started = false

export function initTracking() {
  if (started || typeof window === 'undefined') return
  started = true

  if (config.metaPixelId) {
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', config.metaPixelId)
    window.fbq('track', 'PageView')
  }

  if (config.ga4Id) {
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${config.ga4Id}`
    document.head.appendChild(s)
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', config.ga4Id)
  }
}

export function track(event, params = {}) {
  if (window.fbq) {
    window.fbq('trackCustom', event, params)
    // clique em qualquer link de WhatsApp também conta como evento padrão "Contact"
    if (event === 'whatsapp_click') window.fbq('track', 'Contact', params)
  }
  if (window.gtag) window.gtag('event', event, params)
  if (!config.metaPixelId && !config.ga4Id && import.meta.env.DEV) console.info('[track]', event, params)
}

const PENDING = 'us_lp_lead_pending'

/** Chamado no envio com sucesso: marca que existe uma conversão a registrar em /obrigado. */
export function markLeadPending(eventId, meta) {
  try { sessionStorage.setItem(PENDING, JSON.stringify({ eventId, ...meta })) } catch { /* ignore */ }
}

/** Chamado ao montar /obrigado. Dispara Lead uma única vez por envio. */
export function fireLeadConversion() {
  let pending = null
  try { pending = JSON.parse(sessionStorage.getItem(PENDING) || 'null') } catch { /* ignore */ }
  if (!pending) return false
  try { sessionStorage.removeItem(PENDING) } catch { /* ignore */ }

  // eventID permite deduplicar com a API de Conversões (CAPI), se o webhook também enviar.
  if (window.fbq) window.fbq('track', 'Lead', { content_name: 'consultoria_manga', area: pending.area, fase: pending.phase }, { eventID: pending.eventId })
  if (window.gtag) window.gtag('event', 'generate_lead', { form_location: pending.formId, area: pending.area, fase: pending.phase })
  if (!config.metaPixelId && !config.ga4Id && import.meta.env.DEV) console.info('[track] Lead', pending)
  return true
}
