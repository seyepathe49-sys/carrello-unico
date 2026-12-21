# Carrello Unico

Web app (PWA) personale per raccogliere in un unico posto le cose che vuoi comprare da siti diversi.
Nessun acquisto, nessun pagamento. Interfaccia in italiano.

- Più liste (crea, rinomina, elimina), articoli con link, prezzo, foto, quantità e note
- Totale per lista, raggruppamento per sito, panoramica di tutte le liste
- **I dati restano solo sul dispositivo** (IndexedDB `carrello-unico`), nessun login e nessun database sul server
- Backup / ripristino in un file JSON v2 (foto incluse) dalle Impostazioni
- Installabile sulla schermata Home, funziona offline (service worker)
- Interfaccia Liquid Glass (controlli in vetro, contenuti su superfici neutre), tema chiaro e scuro

## File

- `src/` — app React 19 + TypeScript + Vite + Tailwind CSS v4
- `src/components/liquid-glass/` — kit Liquid Glass copiato verbatim dal commit di riferimento
- `public/` — manifest, service worker, icone, `_headers`
- `assets-b64/` — icone (logo di Pathe) e font in base64
- `logo/logo-original.jpg.b64` — logo originale
- `wrangler.jsonc` — Cloudflare Worker con static assets dalla cartella `dist`

## Avvio locale

```
npm install
npm run dev
```

Build di produzione:

```
npm run build
npm run preview
```

## Deploy su Cloudflare

Pubblicazione come Worker con static assets chiamato `carrello-unico`.
Prima della pubblicazione esegui `npm run build` così `dist/` contiene l'app.
