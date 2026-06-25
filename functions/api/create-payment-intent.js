// Cloudflare Pages Function -> served at POST /api/create-payment-intent
// Runs on the Workers runtime (not Node), so Stripe is created with its
// Fetch-based HTTP client. The secret key comes from a Cloudflare environment
// variable (Pages > Settings > Environment variables), never the bundle.

import Stripe from 'stripe';
import { computeAmountCents } from '../_lib/pricing.js';

export async function onRequestPost(context) {
  const { request, env } = context;

  const secretKey = env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return Response.json(
      { error: 'Payments are not configured on the server.' },
      { status: 503 }
    );
  }

  const stripe = new Stripe(secretKey, {
    httpClient: Stripe.createFetchHttpClient(),
  });

  try {
    const { items, promoCode } = await request.json();
    const amount = computeAmountCents(items, promoCode);

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      automatic_payment_methods: { enabled: true },
      metadata: {
        promoCode: promoCode || '',
        itemCount: String(items.reduce((n, i) => n + Number(i.quantity), 0)),
      },
    });

    return Response.json({ clientSecret: paymentIntent.client_secret, amount });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
