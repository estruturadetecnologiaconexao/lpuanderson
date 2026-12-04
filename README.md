# LP Uanderson Souza · Consultoria em manejo da manga

Página de captação (React + Vite + Tailwind) servida por nginx em Docker.
> **Variante: Scroll Diagonal.** Igual à base, com duas adições:
> 1. Nova seção `src/components/DiagonalBand.jsx` entre o topo e a prova de campo: duas faixas inclinadas (−4° e 3°) que cruzam a tela em diagonais opostas conforme a rolagem.
> 2. As 6 fotos da seção 02 deslizam na diagonal dentro da própria moldura (`src/hooks/useDiagonalGallery.js`).
>
> Motor em `src/lib/diagonal.js`: um único `requestAnimationFrame` com lerp, só `translate3d`/`rotate`/`scale`, amplitude a 40% abaixo de 768px, desligado com "reduzir movimento". Container com `overflow: clip`, sem rolagem lateral. Porta padrão: **8081**.

Rotas: `/` (landing), `/obrigado` (conversão) e `/privacidade`.

## Subir com Docker

```bash
cp .env.example .env        # preencha webhook, WhatsApp, Pixel e GA4
docker compose up -d --build
# http://localhost:8081
```

As variáveis são lidas **na subida do container** (viram `/env-config.js`): para trocar o webhook ou o Pixel basta `docker compose up -d`, sem rebuild.

| Variável | Para que serve |
|---|---|
| `LEAD_WEBHOOK_URL` | Opcional. Cópia do lead em JSON para n8n/Make/CRM. O lead principal vai direto para o WhatsApp. |
| `WHATSAPP_NUMBER` | Número que **recebe os leads** (padrão `5587981170050`). DDI + DDD + número, só dígitos. |
| `META_PIXEL_ID` | Pixel da Meta. Vazio = não carrega. Eventos em [PIXEL.md](PIXEL.md). |
| `GA4_ID` | Google Analytics 4 (`G-XXXX`). Vazio = não carrega. |

Atrás de um proxy (Traefik, Nginx Proxy Manager, EasyPanel, Coolify) aponte o domínio para a porta 80 do container. Healthcheck em `/healthz`.

## Desenvolvimento

```bash
npm install
npm run dev        # http://localhost:5173 (usa public/env-config.js)
npm run build      # gera dist/
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Toda a copy, fotos e vídeos | `src/content.js` (`src: null` mostra um espaço reservado até o material chegar) |
| Arquivos de mídia | `public/media/` (WebP para fotos, MP4 H.264 para vídeos) |
| Mensagem do WhatsApp e envio opcional ao webhook | `src/lib/leads.js` → `buildWhatsappMessage()` / `sendToBackend()` |
| Regras de validação e máscara | `src/lib/validation.js` |
| Pixel, GA4 e eventos | `src/lib/tracking.js` |
| Cores e fontes | `tailwind.config.js` |

## Como o lead chega

Ao enviar o formulário, o WhatsApp do Uanderson abre (no mesmo clique, para o navegador não bloquear) com a mensagem pronta:

```
Olá, Uanderson! Preenchi o formulário no site e quero conversar sobre a minha área de manga.

*Nome:* João Batista
*Cidade/região:* Petrolina
*Área com manga:* 5 a 20 ha
*Fase do pomar:* Indução floral
*Principal desafio:* Indução e florada
*Quero ser avisado do curso sobre manga*

_Origem: meta / cpc / dez · formulário topo_
```

A pessoa vê "Tudo certo!" e vai para `/obrigado`, que tem o botão "Enviar no WhatsApp" com a mesma mensagem (caso ela tenha fechado a conversa). Se o navegador bloquear a nova aba, o formulário mostra o botão "Abrir o WhatsApp" sem perder os dados.

Se `LEAD_WEBHOOK_URL` for preenchido, o mesmo lead também é enviado em JSON (`event_id`, nome, whatsapp, cidade, area, fase, desafio, interesse_curso, consentimento, UTMs, origem, landing_page) em segundo plano. O webhook precisa responder 2xx e liberar CORS do domínio.

## Rastreamento

Pronto e desligado até preencher os IDs. Lista completa de eventos e como configurar campanha em **[PIXEL.md](PIXEL.md)**.

## Testes rápidos

- `/?simular=bloqueio`: simula o navegador bloqueando a abertura do WhatsApp (mostra o estado de erro com botão manual).
- `/?h=b`: headline alternativa do teste A/B ("Flor ou folha?..."). Fica salva na sessão. Para medir, crie as URLs de anúncio com e sem `h=b` e compare por `utm_content`.

## Checklist de entrega (briefing)

- [ ] Layout aprovado no desktop e no celular
- [ ] Formulário testado de ponta a ponta (mensagem chegando no WhatsApp 87 98117-0050, `/obrigado`)
- [ ] Pixel e GA4 conferidos com um envio de teste (Meta Events Manager → Testar eventos; GA4 → DebugView)
- [ ] Vídeos e fotos comprimidos e colocados em `public/media`
- [ ] Texto final da política de privacidade em `src/pages/Privacy.jsx` (hoje é rascunho)
- [ ] Imagem de compartilhamento final em `public/og.jpg` (1200×630; a atual é provisória)
- [ ] Link da página na bio do Instagram
