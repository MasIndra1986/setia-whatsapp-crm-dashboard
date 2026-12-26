# Setia Digital WhatsApp CRM Dashboard Sample

Static portfolio sample for a WhatsApp CRM operating dashboard for small businesses and agencies.

## Disclosure

Demo portfolio sample. All names, orders, and metrics are fictional examples. No real customer data, no live WhatsApp connection, no external requests, no API keys, and no payment flow.

## What it shows

- Order queue with customer, service, status, value, and due date
- Pilot status: new, in progress, waiting client, delivered
- WhatsApp funnel from landing visits to paid pilots
- Follow-up list with priority and due timing
- Metrics: open orders, pipeline value, delivered value, visit-to-paid-pilot conversion
- Production path note: connect WhatsApp, forms, spreadsheets, or a database only after client approval and data rules

## Run locally

Open `public/index.html` directly in a browser, or serve it:

```bash
npm run serve
```

Then open the local address printed by Python, usually `http://localhost:4173`.

## Test

```bash
npm test
```

Tests validate sample data, metric calculation, invalid status rejection, funnel ordering, and that the dashboard HTML contains no external URL, script, or stylesheet request.

## Host

This is one static HTML file. It can be hosted on GitHub Pages, Netlify, Cloudflare Pages, or any static host by publishing the `public/` folder. No build step and no environment variables are required.

## Files

- `public/index.html` - one-file dashboard with inline CSS, JavaScript, and fictional sample data
- `data.json` - structured fictional sample data used by tests
- `src/crm.js` - validation and metric logic
- `test/crm.test.js` - Node test suite
- `package.json` - test and local serve scripts
---
Built AI-assisted, then reviewed and tested by Indra Setiawan, Setia Digital, Banyuwangi, Indonesia. Portfolio sample with fictional data only, not client work. 5 of 5 tests passed.
