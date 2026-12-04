// ─────────────────────────────────────────────────────────────
//  PONTO DE INTEGRAÇÃO DO LEAD
//  Modo atual: o lead vai DIRETO para o WhatsApp do Uanderson, com a mensagem
//  pronta contendo os dados do formulário.
//  Opcional: se LEAD_WEBHOOK_URL estiver preenchido, uma cópia também é enviada
//  (n8n / Make / CRM / Supabase), em segundo plano, sem atrasar a pessoa.
//  Para trocar o destino, altere só sendToBackend() ou buildWhatsappMessage().
// ─────────────────────────────────────────────────────────────
import { config, whatsappLink } from '../config.js'
import { getAttribution } from './utm.js'
import { digits } from './validation.js'

const TIMEOUT_MS = 15000
const LAST_LINK = 'us_lp_last_wa_link'

export function newEventId() {
  return (crypto.randomUUID && crypto.randomUUID()) || `lead-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

/** Dados estruturados do lead (mesmo formato para WhatsApp e webhook). */
export function buildPayload(values, { formId, eventId }) {
  const phone = digits(values.whatsapp)
  const attr = getAttribution()
  return {
    event_id: eventId,
    created_at: new Date().toISOString(),
    form_id: formId, // "topo" ou "final"
    nome: values.name.trim().replace(/\s+/g, ' '),
    whatsapp: phone,
    whatsapp_e164: `+55${phone}`,
    cidade: values.city.trim(),
    area: values.area,
    fase: values.phase,
    desafio: values.challenge || null,
    interesse_curso: Boolean(values.course),
    consentimento: Boolean(values.consent),
    // campos ocultos
    utm_source: attr.utm_source || null,
    utm_medium: attr.utm_medium || null,
    utm_campaign: attr.utm_campaign || null,
    utm_content: attr.utm_content || null,
    utm_term: attr.utm_term || null,
    fbclid: attr.fbclid || null,
    gclid: attr.gclid || null,
    origem: attr.utm_source ? `${attr.utm_source}/${attr.utm_medium || '-'}` : (attr.referrer ? 'referencia' : 'direto'),
    landing_page: attr.landing_page || window.location.href,
    referrer: attr.referrer || null,
    user_agent: navigator.userAgent,
  }
}

/** Mensagem que chega no WhatsApp do Uanderson, já qualificada. */
export function buildWhatsappMessage(p) {
  const lines = [
    config.whatsappMessage,
    '',
    `*Nome:* ${p.nome}`,
    `*Cidade/região:* ${p.cidade}`,
    `*Área com manga:* ${p.area}`,
    `*Fase do pomar:* ${p.fase}`,
  ]
  if (p.desafio) lines.push(`*Principal desafio:* ${p.desafio}`)
  if (p.interesse_curso) lines.push('*Quero ser avisado do curso sobre manga*')
  // origem discreta no fim, para saber de qual campanha veio
  const tag = [p.utm_source, p.utm_medium, p.utm_campaign].filter(Boolean).join(' / ')
  lines.push('', `_Origem: ${tag || p.origem} · formulário ${p.form_id}_`)
  return lines.join('\n')
}

async function sendToBackend(payload) {
  if (!config.leadWebhookUrl) return { ok: true, skipped: true }
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(config.leadWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
      keepalive: true,
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return { ok: true }
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Prepara o lead. Chamado de forma SÍNCRONA no clique de envio, porque o navegador
 * só deixa abrir o WhatsApp numa nova aba se for no mesmo gesto do usuário.
 * @returns {{eventId: string, payload: object, link: string}}
 */
export function prepareLead(values, { formId }) {
  const eventId = newEventId()
  const payload = buildPayload(values, { formId, eventId })
  const link = whatsappLink(buildWhatsappMessage(payload))
  try { sessionStorage.setItem(LAST_LINK, link) } catch { /* ignore */ }
  return { eventId, payload, link }
}

/** Abre o WhatsApp com a mensagem pronta. Devolve false se o navegador bloqueou. */
export function openWhatsapp(link) {
  if (new URLSearchParams(window.location.search).get('simular') === 'bloqueio') return false
  const w = window.open(link, '_blank')
  if (w) { try { w.opener = null } catch { /* ignore */ } return true }
  return false
}

/** Link da última mensagem montada (usado no botão da página /obrigado). */
export function lastWhatsappLink() {
  try { return sessionStorage.getItem(LAST_LINK) || whatsappLink() } catch { return whatsappLink() }
}

/**
 * Cópia opcional para o webhook. Tenta de novo uma vez em falha de rede.
 * Sem webhook configurado, resolve na hora.
 */
export async function handleLeadSubmit(payload) {
  if (!config.leadWebhookUrl) return { ok: true, skipped: true }
  try {
    return await sendToBackend(payload)
  } catch {
    await new Promise((r) => setTimeout(r, 800))
    return sendToBackend(payload)
  }
}
