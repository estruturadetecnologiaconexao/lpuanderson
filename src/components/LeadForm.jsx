import { useEffect, useId, useRef, useState } from 'react'
import { form as copy } from '../content.js'
import { config } from '../config.js'
import { maskPhone, rules, validateAll } from '../lib/validation.js'
import { handleLeadSubmit, openWhatsapp, prepareLead } from '../lib/leads.js'
import { getAttribution } from '../lib/utm.js'
import { markLeadPending, track } from '../lib/tracking.js'
import { navigate } from '../lib/router.jsx'
import { AlertIcon, CheckIcon, WhatsIcon } from './ui.jsx'

const EMPTY = { name: '', whatsapp: '', city: '', area: '', phase: '', challenge: '', course: false, consent: false }
const ORDER = ['name', 'whatsapp', 'city', 'area', 'phase', 'challenge', 'consent']

/**
 * Formulário de captação (usado no topo e na chamada final).
 * Estados: idle → loading → success (redireciona para /obrigado) | error (tenta de novo sem perder dados).
 */
export default function LeadForm({ formId, id, dark = false }) {
  const uid = useId()
  const f = (name) => `${uid}-${name}`
  const [values, setValues] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const busy = useRef(false)
  const pendingLead = useRef(null)
  const started = useRef(false)
  const successRef = useRef(null)
  const errorRef = useRef(null)
  const utm = getAttribution()

  const set = (name, raw) => {
    const value = name === 'whatsapp' ? maskPhone(raw) : raw
    setValues((v) => ({ ...v, [name]: value }))
    if (!started.current) { started.current = true; track('form_start', { form_location: formId }) }
    // validação em tempo real: depois que o campo foi tocado, ou para limpar um erro assim que corrigido
    if (touched[name] || errors[name]) setErrors((e) => ({ ...e, [name]: rules[name](value) }))
    if (status === 'error') setStatus('idle')
  }

  const blur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors((e) => ({ ...e, [name]: rules[name](values[name]) }))
  }

  function submit(e) {
    e?.preventDefault()
    if (busy.current) return // trava clique duplo
    const all = validateAll(values)
    setErrors(all)
    setTouched(Object.fromEntries(ORDER.map((k) => [k, true])))
    const firstInvalid = ORDER.find((k) => all[k])
    if (firstInvalid) {
      document.getElementById(f(firstInvalid))?.focus()
      track('form_invalid', { form_location: formId, field: firstInvalid })
      return
    }

    busy.current = true
    // tudo daqui até openWhatsapp() precisa ser síncrono (mesmo gesto do clique)
    const lead = prepareLead(values, { formId })
    pendingLead.current = lead
    const opened = openWhatsapp(lead.link)
    markLeadPending(lead.eventId, { formId, area: lead.payload.area, phase: lead.payload.fase })
    track('whatsapp_open', { from: `form_${formId}`, opened })
    handleLeadSubmit(lead.payload).catch((err) => console.error('[lead] webhook falhou', err)) // cópia opcional

    if (!opened) { setStatus('error'); busy.current = false; return } // navegador bloqueou a nova aba
    setStatus('loading')
    setTimeout(() => setStatus('success'), 450)
    setTimeout(() => navigate('/obrigado'), 450 + config.redirectDelayMs)
  }

  // usado quando o navegador bloqueou a abertura automática
  function openManually() {
    const lead = pendingLead.current
    if (!lead) return
    track('whatsapp_open', { from: `form_${formId}_manual`, opened: true })
    window.open(lead.link, '_blank')
    setStatus('success')
    setTimeout(() => navigate('/obrigado'), config.redirectDelayMs)
  }

  useEffect(() => { if (status === 'success') successRef.current?.focus() }, [status])
  useEffect(() => { if (status === 'error') errorRef.current?.focus() }, [status])

  const cardCls = dark
    ? 'bg-creme/95 backdrop-blur-md ring-1 ring-white/30'
    : 'bg-white ring-1 ring-mata/10'

  if (status === 'success') {
    return (
      <div id={id} data-lead-form className={`rounded-3xl p-7 shadow-2xl sm:p-9 ${cardCls}`}>
        <div ref={successRef} tabIndex={-1} role="status" aria-live="polite" className="flex flex-col items-center py-6 text-center outline-none">
          <div className="grid h-20 w-20 animate-pop-in place-items-center rounded-full bg-pomar text-creme shadow-lg shadow-pomar/30">
            <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" strokeDasharray="24" strokeDashoffset="24" className="animate-check-draw" />
            </svg>
          </div>
          <h3 className="mt-6 text-2xl font-extrabold text-mata">Tudo certo!</h3>
          <p className="mt-2 max-w-xs text-mata/75">Seu WhatsApp abriu com a mensagem pronta. É só tocar em enviar.</p>
          <p className="mt-5 flex items-center gap-2 text-sm font-medium text-pomar">
            <span className="spinner !h-4 !w-4" aria-hidden="true" /> Abrindo a próxima etapa…
          </p>
        </div>
      </div>
    )
  }

  const loading = status === 'loading'
  const err = (name) => touched[name] && errors[name]
  const ok = (name) => touched[name] && !errors[name] && values[name]
  const describe = (name) => (err(name) ? `${f(name)}-err` : undefined)
  const fieldCls = (name) => `field ${ok(name) ? 'field-valid' : ''}`

  const ErrorMsg = ({ name }) =>
    err(name) ? (
      <p id={`${f(name)}-err`} className="field-error" role="alert">
        <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" /> {errors[name]}
      </p>
    ) : null

  return (
    <div id={id} data-lead-form className={`rounded-3xl p-6 shadow-2xl sm:p-8 ${cardCls}`}>
      <h2 className="text-[1.6rem] font-extrabold text-mata sm:text-[1.85rem]">{copy.title}</h2>
      <p className="mt-1 text-[0.95rem] text-mata/65">Leva menos de 1 minuto.</p>

      <form noValidate onSubmit={submit} className="mt-6 space-y-4" aria-busy={loading} aria-label={`Formulário de contato (${formId})`}>
        {/* campos ocultos: origem do tráfego */}
        <input type="hidden" name="utm_source" value={utm.utm_source || ''} />
        <input type="hidden" name="utm_medium" value={utm.utm_medium || ''} />
        <input type="hidden" name="utm_campaign" value={utm.utm_campaign || ''} />
        <input type="hidden" name="form_id" value={formId} />

        <fieldset disabled={loading} className="space-y-4">
          <div>
            <label htmlFor={f('name')} className="field-label">Nome completo</label>
            <input id={f('name')} name="name" className={fieldCls('name')} autoComplete="name" enterKeyHint="next"
              placeholder="Seu nome e sobrenome" value={values.name}
              onChange={(e) => set('name', e.target.value)} onBlur={() => blur('name')}
              aria-invalid={!!err('name')} aria-describedby={describe('name')} aria-required="true" />
            <ErrorMsg name="name" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={f('whatsapp')} className="field-label">WhatsApp</label>
              <input id={f('whatsapp')} name="whatsapp" type="tel" inputMode="numeric" autoComplete="tel-national"
                className={fieldCls('whatsapp')} placeholder="(87) 90000-0000" value={values.whatsapp} maxLength={15}
                onChange={(e) => set('whatsapp', e.target.value)} onBlur={() => blur('whatsapp')}
                aria-invalid={!!err('whatsapp')} aria-describedby={describe('whatsapp')} aria-required="true" />
              <ErrorMsg name="whatsapp" />
            </div>
            <div>
              <label htmlFor={f('city')} className="field-label">Cidade ou região</label>
              <input id={f('city')} name="city" className={fieldCls('city')} autoComplete="address-level2"
                placeholder="Ex.: Petrolina, Juazeiro" value={values.city}
                onChange={(e) => set('city', e.target.value)} onBlur={() => blur('city')}
                aria-invalid={!!err('city')} aria-describedby={describe('city')} aria-required="true" />
              <ErrorMsg name="city" />
            </div>
          </div>


          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={f('area')} className="field-label">Área com manga</label>
              <select id={f('area')} name="area" className={`${fieldCls('area')} ${values.area ? '' : 'text-mata/45'}`}
                value={values.area} onChange={(e) => { set('area', e.target.value); setTouched((t) => ({ ...t, area: true })); setErrors((x) => ({ ...x, area: rules.area(e.target.value) })) }}
                onBlur={() => blur('area')} aria-invalid={!!err('area')} aria-describedby={describe('area')} aria-required="true">
                <option value="" disabled>Selecione</option>
                {copy.areaOptions.map((o) => <option key={o} value={o} className="text-mata">{o}</option>)}
              </select>
              <ErrorMsg name="area" />
            </div>
            <div>
              <label htmlFor={f('phase')} className="field-label">Fase atual do pomar</label>
              <select id={f('phase')} name="phase" className={`${fieldCls('phase')} ${values.phase ? '' : 'text-mata/45'}`}
                value={values.phase} onChange={(e) => { set('phase', e.target.value); setTouched((t) => ({ ...t, phase: true })); setErrors((x) => ({ ...x, phase: rules.phase(e.target.value) })) }}
                onBlur={() => blur('phase')} aria-invalid={!!err('phase')} aria-describedby={describe('phase')} aria-required="true">
                <option value="" disabled>Selecione</option>
                {copy.phaseOptions.map((o) => <option key={o} value={o} className="text-mata">{o}</option>)}
              </select>
              <ErrorMsg name="phase" />
            </div>
          </div>

          <div>
            <label htmlFor={f('challenge')} className="field-label">Principal desafio hoje <span className="font-normal text-mata/50">(opcional)</span></label>
            <select id={f('challenge')} name="challenge" className={`field ${values.challenge ? '' : 'text-mata/45'}`}
              value={values.challenge} onChange={(e) => set('challenge', e.target.value)}>
              <option value="">Selecione</option>
              {copy.challengeOptions.map((o) => <option key={o} value={o} className="text-mata">{o}</option>)}
            </select>
          </div>

          <div className="space-y-3 pt-1">
            <Check id={f('course')} checked={values.course} onChange={(v) => set('course', v)} label={copy.courseLabel} />
            <div>
              <Check id={f('consent')} checked={values.consent}
                onChange={(v) => { set('consent', v); setTouched((t) => ({ ...t, consent: true })); setErrors((x) => ({ ...x, consent: rules.consent(v) })) }}
                invalid={!!err('consent')} describedBy={describe('consent')}
                label={<>Autorizo o contato pelo WhatsApp e concordo com a <a href="/privacidade" target="_blank" rel="noopener" className="font-semibold underline underline-offset-2 hover:text-pomar">política de privacidade</a>.</>} />
              <ErrorMsg name="consent" />
            </div>
          </div>
        </fieldset>

        {status === 'error' && (
          <div ref={errorRef} tabIndex={-1} role="alert" className="rounded-xl border border-madura/30 bg-madura/[0.07] p-4 text-[0.92rem] text-mata outline-none">
            <p className="font-semibold text-madura">O WhatsApp não abriu sozinho.</p>
            <p className="mt-1 text-mata/80">Seus dados continuam aqui. Toque no botão para abrir a conversa com a mensagem pronta.</p>
            <button type="button" onClick={openManually} className="btn-primary mt-3 w-full !min-h-[48px]">
              <WhatsIcon className="h-5 w-5" /> Abrir o WhatsApp
            </button>
          </div>
        )}

        <button type="submit" disabled={loading} className="group btn-primary btn-shimmer w-full !min-h-[56px] text-[1.08rem]">
          {loading ? (<><span className="spinner" aria-hidden="true" /> Abrindo o WhatsApp…</>) : copy.button}
        </button>
        <p className="flex items-center justify-center gap-1.5 text-center text-[0.88rem] text-mata/65">
          <WhatsIcon className="h-4 w-4 text-pomar" /> {copy.note}
        </p>
        <p className="sr-only" aria-live="polite">{loading ? 'Abrindo o WhatsApp' : ''}</p>
      </form>
    </div>
  )
}

function Check({ id, checked, onChange, label, invalid, describedBy }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-[0.9rem] leading-snug text-mata/85">
      <span className="relative mt-0.5 inline-flex shrink-0">
        <input id={id} type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)}
          aria-invalid={invalid || undefined} aria-describedby={describedBy} />
        <span className={`grid h-6 w-6 place-items-center rounded-md border-2 bg-white transition-all duration-200
          peer-checked:border-pomar peer-checked:bg-pomar peer-focus-visible:ring-4 peer-focus-visible:ring-manga/60
          ${invalid ? 'border-madura' : 'border-mata/30'}`}>
          <CheckIcon className={`h-4 w-4 text-creme transition-transform duration-200 ${checked ? 'scale-100' : 'scale-0'}`} />
        </span>
      </span>
      <span>{label}</span>
    </label>
  )
}
