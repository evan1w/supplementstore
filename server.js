import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import Stripe from 'stripe';
import { computeAmountCents } from './lib/pricing.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load .env.local first (where the Stripe keys live), then .env as a fallback.
// dotenv does not override already-set vars, so .env.local wins.
dotenv.config({ path: path.join(__dirname, '.env.local') });
dotenv.config({ path: path.join(__dirname, '.env') });
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3001;

// --- Stripe ---------------------------------------------------------------
const secretKey = process.env.STRIPE_SECRET_KEY;
if (!secretKey) {
  console.warn(
    '\n[stripe] STRIPE_SECRET_KEY is not set. Add it to .env.local before taking payments.\n'
  );
}
const stripe = secretKey ? new Stripe(secretKey) : null;

// Pricing logic is shared with the Cloudflare Pages Function via
// functions/_lib/pricing.js so the two can never disagree on the amount.

// --- API -------------------------------------------------------------------
// Publishable key for the browser (fetched at runtime, no build-time var).
app.get('/api/config', (_req, res) => {
  res.json({
    publishableKey:
      process.env.VITE_STRIPE_PUBLISHABLE_KEY || process.env.STRIPE_PUBLISHABLE_KEY || '',
  });
});

app.post('/api/create-payment-intent', async (req, res) => {
  if (!stripe) {
    return res.status(503).json({ error: 'Payments are not configured on the server.' });
  }
  try {
    const { items, promoCode, shipping, orderId } = req.body || {};
    const amount = computeAmountCents(items, promoCode);

    // Trim + cap each field so we never forward oversized/garbage data to Stripe.
    const s = (v) => (typeof v === 'string' ? v.trim().slice(0, 200) : '');

    const shippingParam =
      shipping && s(shipping.fullName) && s(shipping.address)
        ? {
            name: s(shipping.fullName),
            address: {
              line1: s(shipping.address),
              city: s(shipping.city),
              state: s(shipping.state),
              postal_code: s(shipping.zipCode),
              country: 'US',
            },
          }
        : undefined;

    const email = shipping && s(shipping.email);

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      automatic_payment_methods: { enabled: true },
      ...(shippingParam ? { shipping: shippingParam } : {}),
      // Stripe emails a receipt to this address on success (live mode).
      ...(email ? { receipt_email: email } : {}),
      metadata: {
        orderId: s(orderId),
        customerName: shippingParam ? shippingParam.name : '',
        customerEmail: email || '',
        promoCode: promoCode || '',
        itemCount: String(items.reduce((n, i) => n + Number(i.quantity), 0)),
      },
    });

    res.json({ clientSecret: paymentIntent.client_secret, amount });
  } catch (err) {
    console.error('[stripe] create-payment-intent failed:', err.message);
    res.status(400).json({ error: err.message });
  }
});

// --- Serve the built frontend in production --------------------------------
const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => res.sendFile(path.join(distDir, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
});
