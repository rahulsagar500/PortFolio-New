// Vercel Serverless Function to relay messages to a Discord channel via webhook
// 1) Create a Discord webhook (Server Settings → Integrations → Webhooks)
// 2) Add the URL to your Vercel project env as DISCORD_WEBHOOK_URL
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' })
    return
  }
  try {
    const { name, email, message } = req.body || {}
    if (!name || !email || !message) {
      res.status(400).json({ error: 'Missing fields' })
      return
    }
    const webhook = process.env.DISCORD_WEBHOOK_URL
    if (!webhook) {
      res.status(500).json({ error: 'Server not configured (DISCORD_WEBHOOK_URL missing)' })
      return
    }
    const content = `**New portfolio message**\nFrom: **${name}** <${email}>\n\n${message}`
    const payload = { content }
    const r = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    if (!r.ok) {
      const text = await r.text()
      res.status(502).json({ error: 'Discord webhook failed', details: text })
      return
    }
    res.status(200).json({ ok: true })
  } catch (e) {
    res.status(500).json({ error: e.message || 'Unknown error' })
  }
}
