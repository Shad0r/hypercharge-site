// Hypercharge — lead capture → Telegram alert.
// Vercel serverless function. The site POSTs qualified leads here; we forward to Telegram.
// No email is involved or exposed anywhere.
//
// SET TWO ENV VARS in Vercel (Project → Settings → Environment Variables):
//   TELEGRAM_BOT_TOKEN  — from @BotFather when you create a bot
//   TELEGRAM_CHAT_ID    — your chat/channel id (message @userinfobot to get yours)
// Hermes can run the same bot, or read the chat — this is the "ping me on Telegram" hook.

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  try {
    const d = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const esc = (s) => String(s == null ? '' : s).replace(/[<&>]/g, c => ({ '<': '&lt;', '&': '&amp;', '>': '&gt;' }[c]));

    const text =
      `⚡ <b>New Hypercharge lead</b>\n\n` +
      `<b>Name:</b> ${esc(d.name)}\n` +
      `<b>Email:</b> ${esc(d.email)}\n` +
      `<b>Business:</b> ${esc(d.industry)}\n` +
      `<b>Team:</b> ${esc(d.team)}\n` +
      `<b>Budget:</b> ${esc(d.budget)}\n` +
      `<b>Biggest time-sink:</b> ${esc(d.painpoint)}\n` +
      `<b>From page:</b> ${esc(d.source)}`;

    if (!token || !chatId) {
      console.warn('Lead received but TELEGRAM env vars are not set:', text);
      return res.status(200).json({ ok: true, delivered: false });
    }

    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true })
    });

    if (!tg.ok) {
      const body = await tg.text();
      console.error('Telegram send failed:', body);
      return res.status(200).json({ ok: true, delivered: false });
    }
    return res.status(200).json({ ok: true, delivered: true });
  } catch (e) {
    console.error('Lead handler error:', e);
    return res.status(200).json({ ok: true, delivered: false });
  }
}
