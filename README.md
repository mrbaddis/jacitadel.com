# Jamaica CITADEL Insurance Brokers — React Site

A React recreation of [cidel.byllkreate.com](https://cidel.byllkreate.com/).

## Features

- Hero carousel with auto-play
- Services, branches, and team sections
- Tabbed team directory with mobile dropdown
- Contact form (configurable API endpoint)
- Floating quote CTA and chat widget
- Responsive layout matching the original design

## Development

```bash
npm install
cp .env.example .env   # add VITE_TURNSTILE_SITE_KEY
npm run dev
```

## Contact Form (Mailgun + Cloudflare Turnstile)

The contact form sends email via Mailgun and is protected by Cloudflare Turnstile.

**Frontend** — set in `.env`:
```
VITE_TURNSTILE_SITE_KEY=your-site-key
```

**Backend** — run the API in a second terminal:

```bash
cd contact-api
cp .env.example .env   # add Mailgun + TURNSTILE_SECRET_KEY
npm install
npm start
```

With the API running on port 3456, the Vite dev server proxies `/api/contact` automatically.

For production, deploy `contact-api/` and set `VITE_CONTACT_API` to your deployed endpoint (e.g. `https://yoursite.com/api/contact`).

## Build

```bash
npm run build
npm run preview
```
