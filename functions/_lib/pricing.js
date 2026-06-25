// Authoritative, runtime-agnostic pricing. Imported by BOTH the Cloudflare
// Pages Function (functions/api/create-payment-intent.js) and the local Express
// server (server.js), so the amount charged can never drift between them.
//
// IMPORTANT: keep these values in sync with src/data.ts.

export const PRICES = {
  'creatine-01': 34.99,
  'ashwa-02': 24.99,
  'protein-03': 49.99,
};

export const PROMOS = {
  PURE20: 0.2,
  BUILD20: 0.2,
};

export const FREE_SHIPPING_THRESHOLD = 50;
export const SHIPPING_COST = 5.99;

/**
 * Recompute the order total from trusted prices so a tampered browser cannot
 * change what it is charged. Returns the amount in cents (Stripe's smallest unit).
 */
export function computeAmountCents(items, promoCode) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Cart is empty.');
  }

  let subtotal = 0;
  for (const item of items) {
    const price = PRICES[item?.id];
    const qty = Number(item?.quantity);
    if (price === undefined) throw new Error(`Unknown product: ${item?.id}`);
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
      throw new Error(`Invalid quantity for ${item?.id}`);
    }
    subtotal += price * qty;
  }

  const discountRate = PROMOS[String(promoCode || '').toUpperCase()] || 0;
  const discount = subtotal * discountRate;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal - discount + shipping;

  // Round to cents to avoid floating point drift.
  return Math.round(total * 100);
}
