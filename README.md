<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/fc186d17-7fb9-404e-8915-6f810ab94d8b

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Stripe Payments

Real card payments run through Stripe. Card details are collected with Stripe
Elements (the inputs are securely hosted by Stripe — your server never sees the
card number), and a small Express backend (`server.js`) creates the charge.

### Setup

1. Get your API keys from the [Stripe Dashboard](https://dashboard.stripe.com/apikeys).
   Use the **test** keys (`pk_test_…` / `sk_test_…`) while developing.
2. Create a `.env.local` file (it's git-ignored) with:
   ```
   STRIPE_SECRET_KEY="sk_test_..."          # server only — never expose
   VITE_STRIPE_PUBLISHABLE_KEY="pk_test_..." # safe for the browser
   ```
3. Run **both** the frontend and the payment server:
   ```
   npm run dev:full
   ```
   (or run `npm run server` and `npm run dev` in two terminals). Vite proxies
   `/api/*` to the Express server on port 3001.

### Test card

Use Stripe's test card `4242 4242 4242 4242`, any future expiry, any CVC, any ZIP.

### How it works / things to know

- **Prices are authoritative on the server.** The amount charged is recomputed
  from `lib/pricing.js` — so the browser can't change what it pays. This one file
  is shared by the local server AND the Cloudflare Worker.
  **Keep `PRICES` / `PROMOS` there in sync with `src/data.ts`.**
- **Recommended next step:** add a Stripe [webhook](https://stripe.com/docs/webhooks)
  for `payment_intent.succeeded` to fulfill orders reliably (don't rely only on
  the browser confirming success).

## Deploying to Cloudflare (with GitHub)

Deployed as a **Cloudflare Worker with static assets** (`worker.js` +
`wrangler.toml`): the Worker serves the built site from `dist/` and handles
`POST /api/create-payment-intent`. `server.js` is only for local development.

1. **Push to GitHub** (already connected to `origin`):
   ```
   git push origin main
   ```
2. **Build & deploy commands** (Cloudflare project → **Settings → Build**):
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
3. **Environment variables / secrets** (project → **Settings → Variables and Secrets**):
   - `STRIPE_SECRET_KEY` = your `sk_live_…` — add as an **encrypted Secret** (runtime).
   - `VITE_STRIPE_PUBLISHABLE_KEY` = your `pk_live_…` — must be available at
     **build time** so Vite can inline it. Add it as a build variable too.
   Redeploy after adding them.
4. **Custom domain** — project → **Settings → Domains & Routes** → **Add** →
   your Cloudflare-managed domain.

Every `git push` to `main` now auto-builds and deploys.
