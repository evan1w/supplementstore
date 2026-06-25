// Cloudflare Worker (Workers + Static Assets model).
// - Serves the built Vite site from ./dist (configured in wrangler.toml [assets]).
// - Handles POST /api/create-payment-intent for Stripe.
// Static assets are served automatically before this Worker runs; the fetch
// handler below is only invoked for paths with no matching asset (e.g. /api/*).

import Stripe from 'stripe';
import { computeAmountCents } from './lib/pricing.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Expose the publishable key (safe for the browser) so the frontend doesn't
    // need it baked in at build time.
    if (url.pathname === '/api/config') {
      return Response.json({
        publishableKey:
          env.VITE_STRIPE_PUBLISHABLE_KEY || env.STRIPE_PUBLISHABLE_KEY || '',
      });
    }

    if (url.pathname === '/api/create-payment-intent') {
      if (request.method !== 'POST') {
        return new Response('Method Not Allowed', { status: 405 });
      }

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
        const { items, promoCode, shipping, orderId } = await request.json();
        const amount = computeAmountCents(items, promoCode);

        // Trim + cap each field so we never forward oversized/garbage data to Stripe.
        const s = (v) => (typeof v === 'string' ? v.trim().slice(0, 200) : '');

        // Only build a Stripe shipping object if we have at least a name + line1.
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

        return Response.json({ clientSecret: paymentIntent.client_secret, amount });
      } catch (err) {
        return Response.json({ error: err.message }, { status: 400 });
      }
    }

    // Anything else: let the static asset handler serve it (index.html, etc.).
    return env.ASSETS.fetch(request);
  },
};
