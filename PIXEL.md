# Pixel da Meta e GA4: o que já está pronto

O código de rastreamento já está na página. Ele fica **desligado** até você preencher os IDs no `.env`:

```env
META_PIXEL_ID=000000000000000
GA4_ID=G-XXXXXXXXXX
```

Depois rode `docker compose up -d`. Não precisa refazer a imagem.

## Eventos padrão do Pixel (use estes para otimizar campanha)

| Evento | Quando dispara | Uso recomendado |
|---|---|---|
| `PageView` | Ao abrir qualquer página (`/`, `/obrigado`, `/privacidade`) | Públicos de visitantes e remarketing |
| `Lead` | Em `/obrigado`, **uma vez por envio do formulário** (não duplica no F5 nem em acesso direto) | **Evento de otimização da campanha de captação** |
| `Contact` | Clique em qualquer botão de WhatsApp (página de obrigado, rodapé, botão de erro) | Conversão secundária / público de alta intenção |

O `Lead` leva os parâmetros `area` (tamanho da área) e `fase` (fase do pomar), e um `eventID` único. Se um dia houver API de Conversões (CAPI), mande o mesmo `event_id` do payload para deduplicar.

**Atenção:** como o lead vai direto para o WhatsApp, o `Lead` conta quem preencheu e abriu o WhatsApp, e não quem de fato enviou a mensagem. Para bater números, compare os `Lead` do Pixel com as conversas recebidas que trazem a linha `_Origem: ..._` no fim da mensagem.

## Eventos personalizados (diagnóstico do funil)

Chegam no Pixel como `trackCustom` e no GA4 como eventos com o mesmo nome:

| Evento | Quando | Parâmetros |
|---|---|---|
| `form_start` | Primeira digitação no formulário | `form_location` (topo / final) |
| `form_invalid` | Tentou enviar com campo errado | `form_location`, `field` |
| `whatsapp_open` | Envio do formulário (abriu ou tentou abrir o WhatsApp) | `from`, `opened` (false = navegador bloqueou) |
| `cta_click` | Clique em botão que rola até o formulário | `cta_location` (header, dores, sticky) |
| `video_play` | Play em vídeo da seção de campo | `video` |
| `faq_open` | Abriu pergunta frequente | `question` |
| `whatsapp_click` | Clique em link de WhatsApp | `from` |
| `instagram_click` | Clique no Instagram (rodapé ou botão da seção de campo) | `location` (campo; vazio = rodapé) |

No GA4 o envio também gera `generate_lead`. Marque esse evento como **evento principal (conversão)** em Admin → Eventos.

## Configuração no Gerenciador de Eventos

1. Crie o Pixel e coloque o ID em `META_PIXEL_ID`.
2. Em **Testar eventos**, abra a página e faça um envio: devem aparecer `PageView`, `whatsapp_open`, `PageView` (em /obrigado) e `Lead`.
3. Na campanha, escolha **Leads** com o evento de conversão **Lead**.
4. Opcional: conversão personalizada por URL contendo `/obrigado` (funciona como reserva do evento `Lead`).
5. Públicos sugeridos: visitou a página e não gerou `Lead` (remarketing em 7 e 30 dias); `form_start` sem `Lead` (abandono do formulário).
