import React, { useEffect, useMemo, useState } from 'react';
import { X, ShieldCheck, CheckCircle, ArrowRight, ClipboardCheck, Gift, Truck, AlertTriangle, Loader2 } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { CartItem, ShippingDetails } from '../types';
import StripePaymentForm from './StripePaymentForm';

interface CheckoutModalProps {
  cartItems: CartItem[];
  subtotal: number;
  promoDiscount: number;
  promoCode: string;
  shippingCost: number;
  total: number;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CheckoutModal({
  cartItems,
  subtotal,
  promoDiscount,
  promoCode,
  shippingCost,
  total,
  onClose,
  onSuccess,
}: CheckoutModalProps) {
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmation'>('shipping');

  const [shipping, setShipping] = useState<ShippingDetails>({
    fullName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderId] = useState(() => 'ORD-' + Math.floor(100000 + Math.random() * 900000));

  // Publishable key is fetched from the server at runtime (no build-time var).
  // undefined = still loading, null = not configured, string = ready.
  const [publishableKey, setPublishableKey] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/config')
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled) setPublishableKey(d.publishableKey || null);
      })
      .catch(() => {
        if (!cancelled) setPublishableKey(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const stripePromise = useMemo(
    () => (publishableKey ? loadStripe(publishableKey) : null),
    [publishableKey]
  );

  // Stripe PaymentIntent
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [intentError, setIntentError] = useState<string | null>(null);
  const [loadingIntent, setLoadingIntent] = useState(false);

  // Ask the backend to create a PaymentIntent once we reach the payment step.
  useEffect(() => {
    if (step !== 'payment' || clientSecret || !stripePromise) return;

    let cancelled = false;
    setLoadingIntent(true);
    setIntentError(null);

    fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: cartItems.map((i) => ({ id: i.product.id, quantity: i.quantity })),
        promoCode,
        shipping,
        orderId,
      }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Could not start payment.');
        if (!cancelled) setClientSecret(data.clientSecret);
      })
      .catch((err) => {
        if (!cancelled) setIntentError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoadingIntent(false);
      });

    return () => {
      cancelled = true;
    };
  }, [step, clientSecret, cartItems, promoCode, stripePromise]);

  const handleFillDemo = () => {
    setShipping({
      fullName: 'Jane Doe',
      email: 'jane.doe@example.com',
      address: '100 Health Science Parkway',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94107',
    });
    setErrors({});
  };

  const validateShipping = () => {
    const errs: Record<string, string> = {};
    if (!shipping.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!shipping.email.trim() || !/\S+@\S+\.\S+/.test(shipping.email)) errs.email = 'Valid Email is required';
    if (!shipping.address.trim()) errs.address = 'Street Address is required';
    if (!shipping.city.trim()) errs.city = 'City is required';
    if (!shipping.state.trim()) errs.state = 'State is required';
    if (!shipping.zipCode.trim() || shipping.zipCode.length < 5) errs.zipCode = 'Valid Zip Code is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateShipping()) {
      setStep('payment');
      setErrors({});
    }
  };

  const handlePaymentSuccess = () => {
    setStep('confirmation');
    onSuccess();
  };

  const appearance = {
    theme: 'night' as const,
    variables: {
      colorPrimary: '#06b6d4',
      colorBackground: '#0a0a0a',
      colorText: '#e5e5e5',
      borderRadius: '12px',
      fontFamily: 'Inter, sans-serif',
    },
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-xs animate-fade-in">
      <div className="relative bg-neutral-900 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[95vh] md:max-h-[85vh] border border-neutral-800">
        {step !== 'confirmation' && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-neutral-800 hover:bg-neutral-850 text-neutral-200 border border-neutral-700/50 transition-all cursor-pointer shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Left: form area */}
        <div className="w-full md:w-[60%] p-6 sm:p-8 overflow-y-auto flex flex-col justify-between border-r border-neutral-800/80">
          <div>
            {/* Progress */}
            <div className="flex items-center gap-2 mb-6 border-b border-neutral-800/80 pb-4">
              <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${step === 'shipping' ? 'text-cyan-400' : 'text-neutral-500'}`}>
                1. Shipping
              </span>
              <span className="text-neutral-700">/</span>
              <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${step === 'payment' ? 'text-cyan-400' : 'text-neutral-500'}`}>
                2. Payment
              </span>
              <span className="text-neutral-700">/</span>
              <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${step === 'confirmation' ? 'text-cyan-400' : 'text-neutral-500'}`}>
                3. Receipt
              </span>

              {step === 'shipping' && (
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className="ml-auto text-[10px] font-mono bg-amber-950/40 hover:bg-amber-900/40 border border-amber-900/60 text-amber-300 py-1 px-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  Demo Details ⚡
                </button>
              )}
            </div>

            {/* Shipping step */}
            {step === 'shipping' && (
              <form onSubmit={handleShippingSubmit} className="space-y-4 text-left">
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-lg text-neutral-100 flex items-center gap-2">
                    <Truck className="w-5 h-5 text-neutral-400" /> Shipping Destination
                  </h3>
                  <p className="text-xs text-neutral-450">Provide shipping coordinates for delivery.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={shipping.fullName}
                      onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                      className="w-full py-2.5 px-3.5 border border-neutral-800 rounded-xl text-xs bg-neutral-950 text-neutral-200 focus:outline-hidden focus:ring-1 focus:ring-cyan-500 placeholder:text-neutral-600"
                      placeholder="Jane Doe"
                    />
                    {errors.fullName && <p className="text-[10px] text-red-400 mt-1">{errors.fullName}</p>}
                  </div>

                  <div className="col-span-2">
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={shipping.email}
                      onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                      className="w-full py-2.5 px-3.5 border border-neutral-800 rounded-xl text-xs bg-neutral-950 text-neutral-200 focus:outline-hidden focus:ring-1 focus:ring-cyan-500 placeholder:text-neutral-600"
                      placeholder="jane.doe@example.com"
                    />
                    {errors.email && <p className="text-[10px] text-red-400 mt-1">{errors.email}</p>}
                  </div>

                  <div className="col-span-2">
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-1">Street Address</label>
                    <input
                      type="text"
                      value={shipping.address}
                      onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                      className="w-full py-2.5 px-3.5 border border-neutral-800 rounded-xl text-xs bg-neutral-950 text-neutral-200 focus:outline-hidden focus:ring-1 focus:ring-cyan-500 placeholder:text-neutral-600"
                      placeholder="123 Main St, Apt 4"
                    />
                    {errors.address && <p className="text-[10px] text-red-400 mt-1">{errors.address}</p>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-1">City</label>
                    <input
                      type="text"
                      value={shipping.city}
                      onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                      className="w-full py-2.5 px-3.5 border border-neutral-800 rounded-xl text-xs bg-neutral-950 text-neutral-200 focus:outline-hidden focus:ring-1 focus:ring-cyan-500 placeholder:text-neutral-600"
                      placeholder="San Francisco"
                    />
                    {errors.city && <p className="text-[10px] text-red-400 mt-1">{errors.city}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-1">State</label>
                      <input
                        type="text"
                        value={shipping.state}
                        onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                        className="w-full py-2.5 px-3.5 border border-neutral-800 rounded-xl text-xs bg-neutral-950 text-neutral-200 focus:outline-hidden focus:ring-1 focus:ring-cyan-500 placeholder:text-neutral-600"
                        placeholder="CA"
                      />
                      {errors.state && <p className="text-[10px] text-red-400 mt-1">{errors.state}</p>}
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-1">Zip Code</label>
                      <input
                        type="text"
                        value={shipping.zipCode}
                        onChange={(e) => setShipping({ ...shipping, zipCode: e.target.value })}
                        className="w-full py-2.5 px-3.5 border border-neutral-800 rounded-xl text-xs bg-neutral-950 text-neutral-200 focus:outline-hidden focus:ring-1 focus:ring-cyan-500 placeholder:text-neutral-600"
                        placeholder="94107"
                      />
                      {errors.zipCode && <p className="text-[10px] text-red-400 mt-1">{errors.zipCode}</p>}
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-cyan-500 hover:bg-cyan-600 text-black font-semibold text-xs tracking-wider uppercase cursor-pointer shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    Go to Payment Details <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* Payment step */}
            {step === 'payment' && (
              <div className="min-h-[260px]">
                {publishableKey === undefined ? (
                  <div className="flex flex-col items-center justify-center h-[260px] gap-3 text-neutral-500">
                    <Loader2 className="w-6 h-6 animate-spin text-cyan-400" />
                    <span className="text-xs font-mono">Connecting to payment…</span>
                  </div>
                ) : !stripePromise ? (
                  <div className="space-y-3 text-left">
                    <h3 className="font-display font-bold text-lg text-neutral-100 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-amber-400" /> Payments not available
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Card payments aren&apos;t set up yet. Please try again shortly, or contact support if this persists.
                    </p>
                    <button
                      onClick={() => setStep('shipping')}
                      className="py-2.5 px-5 rounded-full border border-neutral-800 hover:bg-neutral-850 text-neutral-300 text-xs uppercase tracking-wider cursor-pointer transition-colors"
                    >
                      Back
                    </button>
                  </div>
                ) : intentError ? (
                  <div className="space-y-3 text-left">
                    <h3 className="font-display font-bold text-lg text-neutral-100 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-400" /> Payment unavailable
                    </h3>
                    <p className="text-xs text-red-400">{intentError}</p>
                    <button
                      onClick={() => setStep('shipping')}
                      className="py-2.5 px-5 rounded-full border border-neutral-800 hover:bg-neutral-850 text-neutral-300 text-xs uppercase tracking-wider cursor-pointer transition-colors"
                    >
                      Back
                    </button>
                  </div>
                ) : loadingIntent || !clientSecret ? (
                  <div className="flex flex-col items-center justify-center h-[260px] gap-3 text-neutral-500">
                    <Loader2 className="w-6 h-6 animate-spin text-cyan-400" />
                    <span className="text-xs font-mono">Securing payment session…</span>
                  </div>
                ) : (
                  <Elements stripe={stripePromise} options={{ clientSecret, appearance }}>
                    <StripePaymentForm total={total} onBack={() => setStep('shipping')} onSuccess={handlePaymentSuccess} />
                  </Elements>
                )}
              </div>
            )}

            {/* Confirmation step */}
            {step === 'confirmation' && (
              <div className="py-8 text-center space-y-5 animate-scale-up">
                <div className="w-16 h-16 bg-cyan-950/40 border border-cyan-900/60 rounded-full flex items-center justify-center mx-auto shadow-sm text-cyan-400 animate-pulse">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">Order Dispatched</h3>
                  <p className="text-xs text-neutral-450">Thank you, {shipping.fullName}! Your wellness package is secured.</p>
                </div>

                <div className="bg-neutral-950 border border-neutral-850 rounded-2xl p-4 text-left max-w-md mx-auto space-y-3">
                  <div className="flex justify-between items-center text-xs font-mono pb-2 border-b border-neutral-900/60">
                    <span className="text-neutral-500">Reference Number</span>
                    <span className="text-neutral-200 font-bold">{orderId}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono pb-2 border-b border-neutral-900/60">
                    <span className="text-neutral-500">Shipment Location</span>
                    <span className="text-neutral-200 font-bold">{shipping.city}, {shipping.state}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-neutral-500">Est. Dispatch Date</span>
                    <span className="text-cyan-400 font-bold">Tomorrow morning</span>
                  </div>
                </div>

                <div className="p-4 bg-cyan-950/40 text-cyan-300 border border-cyan-900/40 rounded-2xl text-[11px] leading-relaxed max-w-md mx-auto flex gap-3 items-start text-left">
                  <ClipboardCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <p>A receipt has been dispatched to your email address: <strong>{shipping.email}</strong>. Live tracking links will become functional as soon as the package reaches the distribution hub.</p>
                </div>

                <div className="pt-4">
                  <button
                    onClick={onClose}
                    className="py-3 px-8 rounded-full bg-neutral-100 text-black hover:bg-white text-xs font-semibold uppercase tracking-wider cursor-pointer shadow-sm transition-all"
                  >
                    Return to Storefront
                  </button>
                </div>
              </div>
            )}
          </div>

          {step !== 'confirmation' && (
            <div className="pt-4 mt-6 border-t border-neutral-800/80 flex justify-center items-center gap-1 text-[10px] font-mono text-neutral-500">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>SSL Protected • Verified Merchant • Instant Refund Policy</span>
            </div>
          )}
        </div>

        {/* Right: order summary */}
        <div className="hidden md:flex w-[40%] bg-neutral-950 p-6 sm:p-8 flex-col justify-between overflow-y-auto border-l border-neutral-850/20">
          <div className="space-y-6">
            <h4 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest text-left">Order breakdown</h4>

            <div className="space-y-3 overflow-y-auto max-h-[40vh] pr-1">
              {cartItems.map((item) => (
                <div key={item.product.id} className="flex gap-3 justify-between items-center">
                  <div className="text-left min-w-0">
                    <span className="text-xs font-bold text-neutral-200 block truncate leading-none">
                      {item.product.name}
                    </span>
                    <span className="text-[9px] font-mono text-neutral-500 mt-1 block">
                      Qty: {item.quantity} • {item.product.dosageValue}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-neutral-350 shrink-0">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-neutral-850/60 pt-4 text-left">
              <div className="flex justify-between text-xs text-neutral-500">
                <span>Basket Subtotal</span>
                <span className="font-mono font-bold text-neutral-350">${subtotal.toFixed(2)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-xs text-cyan-400">
                  <span className="flex items-center gap-1">20% Coupon Code</span>
                  <span className="font-mono font-bold">-${(subtotal * promoDiscount).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs text-neutral-500">
                <span>Standard Dispatch</span>
                <span className="font-mono font-bold text-neutral-350">
                  {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-neutral-800">
                <span className="text-xs font-bold text-neutral-400 uppercase font-mono">Grand Total</span>
                <span className="text-2xl font-display font-black text-white font-mono">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="border border-neutral-800 bg-neutral-900/60 p-3.5 rounded-2xl flex items-center gap-3 mt-6 text-left shadow-2xs">
            <div className="w-8 h-8 rounded-full bg-cyan-950/40 text-cyan-400 flex items-center justify-center shadow-2xs">
              <Gift className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-neutral-200">100% Satisfaction Guarantee</p>
              <p className="text-[8px] text-neutral-500 leading-tight">Love our pure supplement formula or receive a full 100% refund inside 30 days.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
