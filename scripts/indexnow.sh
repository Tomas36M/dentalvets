#!/usr/bin/env bash
# Avisa a Bing (y a los buscadores que usan IndexNow: Yandex, Seznam, Naver)
# que estas URLs cambiaron. Correr después de cada despliegue a producción.
set -euo pipefail
KEY="57394f94ef1554e6bf971cbe5369668c"
curl -sS -o /dev/null -w "IndexNow: HTTP %{http_code}\n" -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" \
  -d '{
    "host": "dentalvets.com.co",
    "key": "'"$KEY"'",
    "keyLocation": "https://dentalvets.com.co/'"$KEY"'.txt",
    "urlList": [
      "https://dentalvets.com.co/",
      "https://dentalvets.com.co/servicios",
      "https://dentalvets.com.co/productos",
      "https://dentalvets.com.co/contacto",
      "https://dentalvets.com.co/llms.txt"
    ]
  }'
