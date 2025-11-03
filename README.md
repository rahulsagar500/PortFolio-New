# Rahul's Portfolio (React + Vite + Tailwind)

A world‑class, fast, and accessible portfolio starter with Discord contact integration and a clean, modern design.

## Quick start

```bash
# 1) Install deps
npm i

# 2) Start dev server
npm run dev
```

This template already includes Tailwind and a serverless function for Discord messages.

## Tailwind setup (already configured)

- `tailwind.config.cjs` content paths cover `index.html` and `src/**/*`.
- `src/index.css` includes `@tailwind base; components; utilities;`.
- Design tokens and small helpers live in `tailwind.config.cjs` and CSS utilities.

## Contact form via Discord (secure)

1. In Discord, create a webhook (Server Settings → Integrations → Webhooks) and copy the URL.
2. **Vercel deploy recommended**. Push this repo, import in Vercel, and set environment variable:
   - `DISCORD_WEBHOOK_URL = https://discord.com/api/webhooks/...`
3. The client posts to `/api/contact` which relays the message to your Discord channel.

> Email uses a `mailto:` fallback so visitors can reach you instantly without extra setup.

## Deploy to Vercel

- Click "New Project" → Import your Git repo.
- Framework preset: **Other** (Vite). Build command: `npm run build`. Output: `dist`.
- Add env var `DISCORD_WEBHOOK_URL`.
- Place your resume as `public/resume.pdf` (already included).

## Folder structure

```
.
├─ api/
│  └─ contact.js          # Vercel function: Discord relay
├─ public/
│  └─ resume.pdf          # Your resume (linked from the site)
├─ src/
│  ├─ App.jsx             # Main UI (sections/components)
│  ├─ index.css           # Tailwind
│  └─ main.jsx            # Entry
├─ index.html
├─ package.json
├─ postcss.config.cjs
├─ tailwind.config.cjs
└─ vite.config.js
```

## Personalizing

- Edit `DATA` in `src/App.jsx` (name, links, skills, experience, projects).
- Add project screenshots to `/public` and link them.
- Swap colors/fonts by tweaking Tailwind classes.

---

© 2025 Rahul Sagar Pabba
