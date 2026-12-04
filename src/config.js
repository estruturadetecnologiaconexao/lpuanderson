// Configuração central. Valores vêm de window.__ENV__ (env-config.js, gerado pelo Docker)
// e caem nos padrões abaixo quando não definidos.
const env = (typeof window !== 'undefined' && window.__ENV__) || {}

const onlyDigits = (v) => String(v || '').replace(/\D/g, '')

export const config = {
  /** Opcional: cópia do lead para um webhook (n8n, Make, CRM). O lead principal vai direto para o WhatsApp. */
  leadWebhookUrl: env.LEAD_WEBHOOK_URL || '',
  /** Número que recebe os leads, só dígitos com DDI 55. */
  whatsappNumber: onlyDigits(env.WHATSAPP_NUMBER) || '5587981170050',
  metaPixelId: env.META_PIXEL_ID || '',
  ga4Id: env.GA4_ID || '',
  /** Tempo na tela de sucesso antes de ir para /obrigado. */
  redirectDelayMs: 2000,
  /** Mensagem pronta do botão "Falar agora no WhatsApp" (briefing). */
  whatsappMessage: 'Olá, Uanderson! Preenchi o formulário no site e quero conversar sobre a minha área de manga.',
}

export const whatsappLink = (text = config.whatsappMessage) =>
  `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}`
