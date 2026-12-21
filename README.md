# Carrello Unico

Web app (PWA) personale per raccogliere in un unico posto le cose che vuoi comprare da siti diversi.
Nessun acquisto, nessun pagamento. Interfaccia in italiano.

- Più liste (crea, rinomina, elimina), articoli con link, prezzo, foto, quantità e note
- Totale per lista, raggruppamento per sito, panoramica di tutte le liste
- **I dati restano solo sul dispositivo** (IndexedDB), nessun login e nessun database sul server
- Backup / ripristino in un file JSON (foto incluse) dalle Impostazioni
- Installabile sulla schermata Home, funziona offline (service worker)

## File

- `public/` — l'app statica (HTML/CSS/JS, manifest, service worker, `_headers` per Cloudflare)
- `assets-b64/` — icone (logo di Pathe) e font in base64; il server locale le decodifica in `public/` all'avvio
- `logo/logo-original.jpg` — logo originale
- `wrangler.jsonc` — configurazione Cloudflare (Worker con static assets, cartella `public`)

## Avvio locale

```
npm start      # http://localhost:3000
```

## Deploy su Cloudflare

Pubblicazione come Worker con static assets chiamato `carrello-unico`
(URL `https://carrello-unico.<sottodominio>.workers.dev`).
