// Máscara e regras de validação do formulário de captação.

export const digits = (v) => String(v || '').replace(/\D/g, '')

/** (87) 98117-0050 ou (87) 8117-0050 enquanto digita. */
export function maskPhone(value) {
  let d = digits(value)
  if (d.startsWith('55') && d.length > 11) d = d.slice(2) // colou com DDI
  d = d.slice(0, 11)
  if (d.length === 0) return ''
  if (d.length <= 2) return `(${d}`
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

const VALID_DDD = /^(1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])$/

export const rules = {
  name: (v) => {
    const t = String(v || '').trim().replace(/\s+/g, ' ')
    if (!t) return 'Informe seu nome'
    if (t.split(' ').filter((p) => p.length >= 2).length < 2) return 'Informe nome e sobrenome'
    if (/\d/.test(t)) return 'O nome não pode ter números'
    return ''
  },
  whatsapp: (v) => {
    const d = digits(v)
    if (!d) return 'Informe seu WhatsApp com DDD'
    if (d.length < 10) return 'Informe seu WhatsApp com DDD'
    if (!VALID_DDD.test(d.slice(0, 2))) return 'DDD inválido'
    if (d.length === 11 && d[2] !== '9') return 'Confira o número: celular começa com 9'
    return ''
  },
  city: (v) => (String(v || '').trim().length >= 2 ? '' : 'Informe sua cidade ou região'),
  area: (v) => (v ? '' : 'Escolha o tamanho da área'),
  phase: (v) => (v ? '' : 'Escolha a fase do pomar'),
  challenge: () => '',
  course: () => '',
  consent: (v) => (v ? '' : 'Marque para podermos te chamar no WhatsApp'),
}

export function validateAll(values) {
  const errors = {}
  Object.keys(rules).forEach((k) => { const e = rules[k](values[k]); if (e) errors[k] = e })
  return errors
}
