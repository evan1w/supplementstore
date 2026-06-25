import React, { useState } from 'react';
import { X, Star, ShieldCheck, Zap, Check, ShoppingBag, Truck, RotateCcw } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailsModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  isInCart: boolean;
}

export default function ProductDetailsModal({ product, onClose, onAddToCart, isInCart }: ProductDetailsModalProps) {
  const [quantity, setQuantity] = useState(1);

  const colorMap = {
    cyan: {
      text: 'text-cyan-400',
      accent: 'bg-cyan-500',
      hover: 'hover:bg-cyan-400',
      glow: 'bg-cyan-500',
      chip: 'bg-cyan-950/40 text-cyan-300 border-cyan-900/60'
    },
    violet: {
      text: 'text-violet-400',
      accent: 'bg-violet-500',
      hover: 'hover:bg-violet-400',
      glow: 'bg-violet-500',
      chip: 'bg-violet-950/40 text-violet-300 border-violet-900/60'
    },
    blue: {
      text: 'text-blue-400',
      accent: 'bg-blue-500',
      hover: 'hover:bg-blue-400',
      glow: 'bg-blue-500',
      chip: 'bg-blue-950/40 text-blue-300 border-blue-900/60'
    }
  }[product.accentColor as 'cyan' | 'violet' | 'blue'];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6 bg-neutral-950/80 backdrop-blur-xs animate-fade-in">
      {/* Sheet / Card */}
      <div className="relative bg-neutral-900 w-full sm:max-w-md max-h-[94vh] sm:max-h-[90vh] rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl border border-neutral-800 flex flex-col">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-neutral-950/60 hover:bg-neutral-950 text-neutral-200 backdrop-blur-md border border-neutral-700/50 transition-all cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1">
          {/* Hero image */}
          <div className="relative h-64 sm:h-72 w-full bg-neutral-950 overflow-hidden flex items-center justify-center">
            <div className={`absolute w-48 h-48 rounded-full filter blur-3xl opacity-40 mix-blend-screen ${colorMap.glow}`}></div>
            <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/20 via-transparent to-neutral-900"></div>
            {/* Category badge */}
            <span className={`absolute top-4 left-4 text-[10px] font-mono font-bold tracking-widest uppercase py-1 px-2.5 rounded-full border ${colorMap.chip}`}>
              {product.category}
            </span>
          </div>

          {/* Body */}
          <div className="px-5 sm:px-6 pb-4 -mt-6 relative z-10 space-y-5 text-left">
            {/* Title + rating */}
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight leading-tight">
                {product.name}
              </h2>
              <p className={`text-xs font-mono tracking-wide mt-1 ${colorMap.text}`}>{product.tagline}</p>
              <div className="flex items-center gap-1.5 mt-2.5">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 fill-current ${i < Math.floor(product.rating) ? 'text-amber-400' : 'text-neutral-700'}`} />
                  ))}
                </div>
                <span className="text-xs font-bold text-neutral-200 font-mono">{product.rating}</span>
                <span className="text-xs text-neutral-500 font-mono">({product.reviewCount.toLocaleString()} reviews)</span>
              </div>
            </div>

            {/* Buzzword highlight chips */}
            <div className="flex flex-wrap gap-2">
              {product.highlights.map((h, i) => (
                <span key={i} className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide py-1.5 px-3 rounded-full border ${colorMap.chip}`}>
                  <Zap className="w-3 h-3" /> {h}
                </span>
              ))}
            </div>

            {/* Product description */}
            <p className="text-sm leading-relaxed text-neutral-400">{product.description}</p>

            {/* One-line punchy benefits */}
            <ul className="space-y-2">
              {product.benefits.slice(0, 3).map((b, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-300">
                  <Check className={`w-4 h-4 shrink-0 mt-0.5 ${colorMap.text}`} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {/* Quick stat strip */}
            <div className="grid grid-cols-3 gap-2 bg-neutral-950 rounded-2xl border border-neutral-800 p-3">
              <div className="text-center">
                <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-wider">Dose</span>
                <span className="block text-sm font-display font-bold text-white mt-0.5">{product.dosageValue}</span>
              </div>
              <div className="text-center border-x border-neutral-800">
                <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-wider">Servings</span>
                <span className="block text-sm font-display font-bold text-white mt-0.5">{product.servingsPerContainer}</span>
              </div>
              <div className="text-center">
                <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-wider">Per Serve</span>
                <span className="block text-sm font-display font-bold text-white mt-0.5 truncate px-1">{product.servingSize}</span>
              </div>
            </div>

            {/* Trust row */}
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-1">
              <span className="flex items-center gap-1.5"><Truck className="w-3.5 h-3.5" /> Free over $50</span>
              <span className="flex items-center gap-1.5"><RotateCcw className="w-3.5 h-3.5" /> 30-day returns</span>
            </div>

            {/* Product details */}
            {(product.certifications?.length || product.shelfLife) && (
              <div className="bg-neutral-950 rounded-2xl border border-neutral-800 p-4 space-y-2.5">
                <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-wider">Product Details</span>
                {product.certifications && product.certifications.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {product.certifications.map((c, i) => (
                      <span key={i} className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide py-1 px-2.5 rounded-full border ${colorMap.chip}`}>
                        <ShieldCheck className="w-3 h-3" /> {c}
                      </span>
                    ))}
                  </div>
                )}
                <dl className="text-xs space-y-1">
                  {product.shelfLife && (
                    <div className="flex items-center justify-between">
                      <dt className="text-neutral-500 font-mono">Shelf life</dt>
                      <dd className="text-neutral-200 font-medium">{product.shelfLife}</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
          </div>
        </div>

        {/* Sticky purchase bar */}
        <div className="border-t border-neutral-800 bg-neutral-950/95 backdrop-blur p-4 flex items-center gap-3">
          {/* Quantity */}
          <div className="flex items-center border border-neutral-800 bg-neutral-900 rounded-full p-1 shrink-0">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 flex items-center justify-center rounded-full text-neutral-300 hover:bg-neutral-800 font-bold transition-colors cursor-pointer"
            >
              −
            </button>
            <span className="w-7 text-center text-sm font-bold font-mono text-white">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 flex items-center justify-center rounded-full text-neutral-300 hover:bg-neutral-800 font-bold transition-colors cursor-pointer"
            >
              +
            </button>
          </div>

          {/* Add to cart — the one clear action */}
          <button
            id="modal-add-to-cart-btn"
            onClick={() => onAddToCart(product, quantity)}
            className={`flex-1 py-3.5 rounded-full font-bold text-sm tracking-wide uppercase cursor-pointer transition-all duration-200 flex items-center justify-center gap-2 text-black shadow-lg ${colorMap.accent} ${colorMap.hover}`}
          >
            <ShoppingBag className="w-4 h-4" />
            {isInCart ? 'Add Another' : 'Add to Cart'}
            <span className="opacity-80">· ${(product.price * quantity).toFixed(2)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
