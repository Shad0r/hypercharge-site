# Deploy — gethypercharge.com

Static site + one serverless function (`api/lead.js` → Telegram). ~10 minutes.

## 1. Push to GitHub
```bash
cd "Sales Website"
git init && git add . && git commit -m "Hypercharge site v1"
# create repo at github.com/new (private is fine), then:
git remote add origin git@github.com:YOUR_USER/hypercharge-site.git
git branch -M main && git push -u origin main
```

## 2. Import into Vercel
1. vercel.com → Add New → Project → import the repo.
2. Framework preset: **Other**. No build command, output dir = root. Deploy.
3. Settings → Environment Variables, add:
   - `TELEGRAM_BOT_TOKEN` — from @BotFather
   - `TELEGRAM_CHAT_ID` — message @userinfobot to get yours
4. Redeploy so the env vars take effect.

Every future `git push` auto-deploys.

## 3. Point gethypercharge.com (Cloudflare)
In Vercel: Project → Settings → Domains → add `gethypercharge.com` and `www.gethypercharge.com`.

In Cloudflare → DNS → Records:

| Type | Name | Value | Proxy |
|---|---|---|---|
| A | `@` | `76.76.21.21` | **DNS only (grey cloud)** |
| CNAME | `www` | `cname.vercel-dns.com` | **DNS only (grey cloud)** |

Grey-cloud both records — orange (proxied) breaks Vercel's SSL. If Vercel shows you a project-specific CNAME target, use that instead. SSL provisions within minutes.

## 4. Smoke test
- Open the site → click **Get started** → submit the qualifier with budget ≥ $1,500 → you should get a Telegram ping and see the booking link.
- Booking link in `qualify.js` (`BOOKING_URL_INITIAL`) is your Proton calendar — update there if you change it.
