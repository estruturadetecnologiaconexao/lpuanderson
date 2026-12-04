#!/bin/sh
# Gera /env-config.js a partir das variáveis de ambiente na subida do container.
set -e
esc() { printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g'; }
cat > /usr/share/nginx/html/env-config.js <<JS
window.__ENV__ = {
  LEAD_WEBHOOK_URL: "$(esc "$LEAD_WEBHOOK_URL")",
  WHATSAPP_NUMBER: "$(esc "$WHATSAPP_NUMBER")",
  META_PIXEL_ID: "$(esc "$META_PIXEL_ID")",
  GA4_ID: "$(esc "$GA4_ID")"
}
JS
if [ -n "$LEAD_WEBHOOK_URL" ]; then echo "env-config.js gerado (webhook configurado)"; else echo "env-config.js gerado (MODO DEMO: sem webhook)"; fi
