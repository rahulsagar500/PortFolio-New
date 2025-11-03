# Deploying to Vercel + Discord Webhook

This project is ready to deploy on Vercel and includes a serverless function that relays contact form submissions to a Discord channel via a webhook.

## 1) Discord webhook

1. In Discord, go to Server Settings → Integrations → Webhooks → New Webhook.
2. Choose the channel and copy the webhook URL.
3. Do NOT place the URL in client code or commit it to the repo.

## 2) Local development with API

Use Vercel CLI so the serverless function runs locally alongside the Vite app.

```bash
npm i -g vercel
vercel login
vercel link            # run in the repo folder once

# Env var for local dev
cp .env.example .env.local
# open .env.local and paste your URL:
# DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/...

vercel dev             # http://localhost:3000
```

Submit the contact form; it will POST to `/api/contact` and relay to Discord.

## 3) Deploy to Vercel

1. Push code to GitHub/GitLab/Bitbucket.
2. In Vercel: New Project → Import your repo.
3. Framework preset: Other (Vite). Build: `npm run build`. Output: `dist`.
4. Project → Settings → Environment Variables:
   - `DISCORD_WEBHOOK_URL = https://discord.com/api/webhooks/...`
5. Deploy. After deployment, the contact form will post to your serverless function.

## 4) Gmail compose default

The “Email Me” button opens Gmail compose in a new tab by default, addressed to the email stored in `DATA.email` in `src/App.jsx`.

## 5) Security notes

- Treat the webhook URL as a secret. If it was exposed publicly, rotate it in Discord.
- Keep the URL only in environment variables (`.env.local` for `vercel dev`, Vercel Project Settings in production).
- The webhook accepts plain text up to ~2000 characters. Extremely long messages may need truncation.

