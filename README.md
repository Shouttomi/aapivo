# aapivo — Web & ERP Studio

The aapivo marketing site, built with **Next.js 14** (App Router).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run start
```

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com) — it auto-detects Next.js, no config needed. Or run `npx vercel`.

## Project structure

```
app/
  layout.js       Root layout — fonts, <head> metadata
  page.js         The full landing page (client component)
  Background.js   Animated three.js background (client component)
  globals.css     All styles
package.json
next.config.js
```

## Notes

- Fonts (Cabinet Grotesk + Satoshi) load from Fontshare via `<link>` in `layout.js`.
- The animated background uses `three` (installed as a dependency, lazy-imported on the client).
- The Menu ERP project card embeds the live site via an `<iframe>`.
- Contact points to `+91 93764 03484` (call + WhatsApp). Update in `app/page.js`.
