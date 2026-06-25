import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ShieldCheck, ArrowRight, Truck, Tag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen?: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  promoCode: string;
  promoDiscount: number;
  onApplyPromo: (code: string) => boolean;
  onRemovePromo: () => void;
}

export default function CartDrawer({
  isOpen = true,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  promoCode,
  promoDiscount,
  onApplyPromo,
  onRemovePromo
}: CartDrawerProps) {
  if (!isOpen) return null;

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState(false);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const isFreeShipping = subtotal >= 50;
  const shippingCost = subtotal > 0 && !isFreeShipping ? 5.99 : 0;
  
  const discountAmount = subtotal * promoDiscount;
  const total = subtotal - discountAmount + shippingCost;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const success = onApplyPromo(couponInput.trim().toUpperCase());
    if (success) {
      setCouponInput('');
      setCouponError(false);
    } else {
      setCouponError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-neutral-950/80 backdrop-blur-xs transition-opacity duration-300" onClick={onClose}></div>

      {/* Drawer Container */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-neutral-900 border-l border-neutral-800 shadow-2xl flex flex-col h-full animate-slide-in">
          {/* Header */}
          <div className="px-6 py-5 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/60">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-neutral-900 rounded-lg border border-neutral-800">
                <ShoppingBag className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white uppercase tracking-wider font-display">Your Basket</h2>
                <span className="text-[10px] text-neutral-500 font-mono tracking-widest">{totalItems} {totalItems === 1 ? 'Item' : 'Items'}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Shipping Goal Indicator */}
          <div className="bg-neutral-950 px-6 py-3 border-b border-neutral-900 flex items-center gap-2.5 text-xs text-neutral-400 font-mono">
            <Truck className="w-4 h-4 text-cyan-400 shrink-0" />
            {isFreeShipping ? (
              <span className="text-cyan-400 font-bold">You qualify for free shipping!</span>
            ) : (
              <span>
                Add <strong className="text-white">${(50 - subtotal).toFixed(2)}</strong> more for free shipping
              </span>
            )}
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 rounded-full bg-neutral-950 flex items-center justify-center text-neutral-600 border border-neutral-800">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-neutral-300 uppercase tracking-wider">Basket is empty</h3>
                  <p className="text-xs text-neutral-500 max-w-xs leading-relaxed">
                    Select micronized formulations from our catalog to achieve optimal health outcomes.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="mt-2 py-2 px-6 rounded-full bg-cyan-500 hover:bg-cyan-600 text-black text-xs font-medium tracking-wide transition-all cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex gap-4 p-4 rounded-2xl bg-neutral-950/50 border border-neutral-850 hover:bg-neutral-950 transition-all">
                    {/* Miniature Product Square */}
                    <div className="w-16 h-16 rounded-xl bg-neutral-950 border border-neutral-850 shrink-0 relative overflow-hidden">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </div>

                    {/* Info details */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between text-left">
                      <div>
                        <h4 className="text-xs font-bold text-neutral-100 truncate pr-4">{item.product.name}</h4>
                        <span className="text-[10px] text-neutral-550 font-mono block mt-0.5">${item.product.price} each</span>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity switcher */}
                        <div className="flex items-center border border-neutral-850 bg-neutral-900 rounded-lg p-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                            className="w-5 h-5 flex items-center justify-center rounded text-neutral-400 hover:bg-neutral-800 font-bold transition-colors cursor-pointer text-xs"
                          >
                            -
                          </button>
                          <span className="w-5 text-center text-[11px] font-bold font-mono text-neutral-200">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="w-5 h-5 flex items-center justify-center rounded text-neutral-400 hover:bg-neutral-800 font-bold transition-colors cursor-pointer text-xs"
                          >
                            +
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1 text-neutral-500 hover:text-red-400 hover:bg-red-950/20 rounded transition-colors cursor-pointer"
                          title="Remove product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Promo Code Input */}
                <div className="pt-4 border-t border-neutral-850">
                  {promoCode ? (
                    <div className="flex items-center justify-between p-3 rounded-xl bg-cyan-950/20 border border-cyan-900/40 text-xs">
                      <div className="flex items-center gap-2 text-cyan-400 font-mono">
                        <Tag className="w-4 h-4" />
                        <span>COUPON <strong>{promoCode}</strong> APPLIED (20% Off)</span>
                      </div>
                      <button
                        onClick={onRemovePromo}
                        className="text-[10px] font-mono text-neutral-500 hover:text-neutral-300 uppercase cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="PROMO CODE (e.g. PURE20)"
                          value={couponInput}
                          onChange={(e) => {
                            setCouponInput(e.target.value);
                            setCouponError(false);
                          }}
                          className="flex-1 py-2 px-3 border border-neutral-800 bg-neutral-950 text-xs rounded-xl font-mono text-neutral-200 focus:outline-hidden focus:ring-1 focus:ring-cyan-500 placeholder:text-neutral-600 uppercase"
                        />
                        <button
                          type="submit"
                          className="py-2 px-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-mono text-[10px] uppercase font-bold tracking-wider cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                      {couponError && (
                        <p className="text-[10px] text-red-450 font-mono text-left">Invalid coupon. Try using <strong>PURE20</strong></p>
                      )}
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-neutral-800 bg-neutral-950 space-y-4">
              <div className="space-y-2 font-mono text-xs">
                <div className="flex justify-between text-neutral-400">
                  <span>Subtotal</span>
                  <span className="text-neutral-200">${subtotal.toFixed(2)}</span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-cyan-400">
                    <span>Discount (20%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-400">
                  <span>Shipping</span>
                  <span className="text-neutral-200">
                    {shippingCost === 0 ? <span className="text-cyan-400 font-bold">FREE</span> : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="h-[1px] bg-neutral-850 my-1"></div>
                <div className="flex justify-between text-sm font-bold font-display">
                  <span className="text-neutral-350">TOTAL</span>
                  <span className="text-white text-lg font-black">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout trigger */}
              <button
                id="checkout-drawer-btn"
                onClick={onCheckout}
                className="w-full py-3.5 px-4 rounded-full bg-cyan-500 hover:bg-cyan-600 text-black font-medium text-xs tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5 justify-center text-[10px] text-neutral-550 font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                SSL Encrypted Payment Safe Connection
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
