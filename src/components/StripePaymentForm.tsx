import React, { useState } from 'react';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { ShieldCheck, Lock } from 'lucide-react';

interface StripePaymentFormProps {
  total: number;
  onBack: () => void;
  onSuccess: () => void;
}

export default function StripePaymentForm({ total, onBack, onSuccess }: StripePaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsSubmitting(true);
    setError(null);

    const { error: submitError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
      confirmParams: {
        return_url: window.location.origin,
      },
    });

    if (submitError) {
      setError(submitError.message || 'Payment failed. Please try again.');
      setIsSubmitting(false);
      return;
    }

    if (paymentIntent && paymentIntent.status === 'succeeded') {
      onSuccess();
    } else {
      // Some payment methods finish asynchronously / via redirect.
      setError('Payment is processing. You will receive a confirmation shortly.');
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-left">
      <div className="space-y-1">
        <h3 className="font-display font-bold text-lg text-neutral-100 flex items-center gap-2">
          <Lock className="w-5 h-5 text-neutral-400" /> Payment &amp; Security
        </h3>
        <p className="text-xs text-neutral-450">
          Card details are encrypted and processed securely by Stripe. We never see or store your card number.
        </p>
      </div>

      {/* Stripe-hosted, PCI-compliant payment fields */}
      <div className="bg-neutral-950 rounded-2xl p-4 border border-neutral-850">
        <PaymentElement options={{ layout: 'tabs' }} />
      </div>

      {error && (
        <p className="text-[11px] text-red-400 bg-red-950/30 border border-red-900/50 rounded-lg p-2.5">
          {error}
        </p>
      )}

      <div className="pt-1 flex gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="py-3 px-6 rounded-full border border-neutral-800 hover:bg-neutral-850 text-neutral-300 hover:text-white font-semibold text-xs uppercase tracking-wider cursor-pointer transition-colors disabled:opacity-50"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={!stripe || isSubmitting}
          className="flex-1 py-3 rounded-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-neutral-800 disabled:text-neutral-500 text-black font-semibold text-xs tracking-wider uppercase cursor-pointer shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-1.5"
        >
          {isSubmitting ? 'Processing…' : <>Pay ${total.toFixed(2)}</>}
        </button>
      </div>

      <div className="flex justify-center items-center gap-1 text-[10px] font-mono text-neutral-500">
        <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
        <span>Secured by Stripe • PCI-DSS Compliant</span>
      </div>
    </form>
  );
}
