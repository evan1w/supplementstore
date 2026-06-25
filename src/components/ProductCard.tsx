import React from 'react';
import { Star, ArrowRight, ShieldCheck, Plus, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  isInCart: boolean;
  key?: string | number;
}

export default function ProductCard({ product, onAddToCart, onViewDetails, isInCart }: ProductCardProps) {
  // Map accent colors with vibrant dark mode configurations
  const colorMap = {
    cyan: {
      bg: 'bg-cyan-950/20',
      text: 'text-cyan-400',
      border: 'border-cyan-900/50',
      accent: 'bg-cyan-500',
      hover: 'hover:bg-cyan-600',
      ring: 'focus:ring-cyan-800',
      gradient: 'from-cyan-950/40 to-teal-950/40',
      glow: 'shadow-cyan-500/20',
      badgeBg: 'bg-cyan-950/40 text-cyan-300 border-cyan-900/60'
    },
    violet: {
      bg: 'bg-violet-950/20',
      text: 'text-violet-400',
      border: 'border-violet-900/50',
      accent: 'bg-violet-500',
      hover: 'hover:bg-violet-600',
      ring: 'focus:ring-violet-800',
      gradient: 'from-violet-950/40 to-purple-950/40',
      glow: 'shadow-violet-500/20',
      badgeBg: 'bg-violet-950/40 text-violet-300 border-violet-900/60'
    },
    blue: {
      bg: 'bg-blue-950/20',
      text: 'text-blue-400',
      border: 'border-blue-900/50',
      accent: 'bg-blue-500',
      hover: 'hover:bg-blue-600',
      ring: 'focus:ring-blue-800',
      gradient: 'from-blue-950/40 to-sky-950/40',
      glow: 'shadow-blue-500/20',
      badgeBg: 'bg-blue-950/40 text-blue-300 border-blue-900/60'
    }
  }[product.accentColor as 'cyan' | 'violet' | 'blue'];

  // Custom vector renderings of the product container for premium dark mode
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const _renderProductMockup = () => {
    switch (product.id) {
      case 'creatine-01':
        return (
          <div className="relative w-28 h-36 flex flex-col items-center justify-end select-none filter drop-shadow-2xl transform group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-300">
            {/* Lid */}
            <div className="w-24 h-5 bg-neutral-900 rounded-t-lg border-b border-neutral-750 flex items-center justify-center">
              <div className="w-full h-1 bg-neutral-800 rounded-t-md"></div>
            </div>
            {/* Jar Body */}
            <div className="w-[102px] h-28 bg-neutral-950 rounded-b-xl relative flex flex-col items-center p-2 justify-between border-x border-b border-neutral-800">
              <div className="absolute inset-0 bg-linear-to-tr from-neutral-900/50 via-transparent to-white/5 rounded-b-xl"></div>
              {/* Premium Label */}
              <div className="w-full h-16 bg-neutral-900 border border-neutral-800 rounded-md p-1.5 flex flex-col justify-between shadow-xs relative z-10">
                <div className="flex justify-between items-start">
                  <span className="text-[7px] font-bold uppercase tracking-wider text-neutral-350">100% PURE</span>
                  <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-xs"></div>
                </div>
                <div className="text-left leading-none -mt-1">
                  <span className="text-[10px] font-display font-black text-white block uppercase tracking-tight">CREATINE</span>
                  <span className="text-[6px] text-neutral-450 font-mono tracking-widest block uppercase">MICRONIZED</span>
                </div>
                <div className="flex justify-between items-end border-t border-neutral-800 pt-1">
                  <span className="text-[5px] font-mono text-neutral-550">DOSAGE: 5000MG</span>
                  <span className="text-[5px] font-bold text-neutral-300">60 SERVINGS</span>
                </div>
              </div>
              <div className="text-[6px] font-mono text-neutral-400 tracking-wider flex items-center gap-0.5">
                <ShieldCheck className="w-1.5 h-1.5 text-cyan-400" /> RAW STRENGTH
              </div>
            </div>
          </div>
        );
      case 'ashwa-02':
        return (
          <div className="relative w-24 h-36 flex flex-col items-center justify-end select-none filter drop-shadow-2xl transform group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-300">
            {/* Cap */}
            <div className="w-14 h-6 bg-neutral-800 rounded-t-md border-b border-neutral-700 flex flex-col justify-between py-0.5">
              <div className="w-full h-0.5 bg-neutral-700"></div>
              <div className="w-full h-0.5 bg-neutral-700"></div>
            </div>
            {/* Bottle Shoulder */}
            <div className="w-20 h-4 bg-amber-950/90 rounded-t-lg border-t border-amber-900/30"></div>
            {/* Bottle Body */}
            <div className="w-22 h-22 bg-amber-950 rounded-b-lg relative flex flex-col items-center p-1.5 justify-between border border-amber-900/50 shadow-inner">
              <div className="absolute inset-0 bg-linear-to-tr from-amber-900/10 via-transparent to-white/5 rounded-b-lg"></div>
              {/* Premium Label */}
              <div className="w-full h-15 bg-neutral-900 rounded-md p-1.5 flex flex-col justify-between shadow-xs relative z-10 border border-neutral-800">
                <div className="flex justify-between items-start">
                  <span className="text-[6px] font-bold uppercase tracking-wider text-indigo-400">CLINICAL STRENGTH</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                </div>
                <div className="text-left leading-none -mt-1">
                  <span className="text-[9px] font-display font-black text-white block uppercase tracking-tight">ASHWAGANDHA</span>
                  <span className="text-[5px] text-neutral-450 font-mono tracking-widest block uppercase">KSM-66® EXTRACT</span>
                </div>
                <div className="flex justify-between items-end border-t border-neutral-800 pt-0.5">
                  <span className="text-[5px] font-mono text-neutral-550">600MG CAPSULES</span>
                  <span className="text-[5px] font-bold text-neutral-350">60 V-CAPS</span>
                </div>
              </div>
              <div className="text-[5px] font-mono text-amber-350 tracking-wider flex items-center gap-0.5">
                <ShieldCheck className="w-1.5 h-1.5 text-indigo-400" /> CORTISOL CONTROL
              </div>
            </div>
          </div>
        );
      case 'protein-03':
        return (
          <div className="relative w-28 h-36 flex flex-col items-center justify-end select-none filter drop-shadow-2xl transform group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-300">
            {/* Gusset Top */}
            <div className="w-20 h-1 bg-neutral-800 rounded-sm"></div>
            <div className="w-24 h-2 bg-neutral-800 rounded-t-sm flex items-center justify-between px-2">
              <div className="w-1 h-1 rounded-full bg-neutral-600"></div>
              <div className="w-1 h-1 rounded-full bg-neutral-600"></div>
            </div>
            {/* Bag Body */}
            <div className="w-26 h-30 bg-neutral-900 rounded-b-2xl relative flex flex-col items-center p-2 justify-between border border-neutral-800 shadow-xs">
              <div className="absolute inset-0 bg-linear-to-tr from-neutral-850/40 via-transparent to-white/5 rounded-b-2xl"></div>
              {/* Premium Label */}
              <div className="w-full h-18 bg-neutral-950 text-white rounded-lg p-1.5 flex flex-col justify-between shadow-md relative z-10 border border-neutral-900">
                <div className="flex justify-between items-start">
                  <span className="text-[6px] font-bold uppercase tracking-wider text-amber-400">GRASS-FED ISOLATE</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                </div>
                <div className="text-left leading-none -mt-1">
                  <span className="text-[10px] font-display font-black text-white block uppercase tracking-tight">WHEY PROTEIN</span>
                  <span className="text-[5px] text-neutral-400 font-mono tracking-widest block uppercase">ULTRA-PURE ISOLATE</span>
                </div>
                <div className="flex justify-between items-end border-t border-neutral-900 pt-0.5">
                  <span className="text-[5px] font-mono text-amber-400">25G PROTEIN</span>
                  <span className="text-[5px] font-bold text-neutral-300">30 SERVINGS</span>
                </div>
              </div>
              <div className="text-[5px] font-mono text-neutral-400 tracking-wider flex items-center gap-0.5">
                <ShieldCheck className="w-1.5 h-1.5 text-amber-400" /> AMINO PROFILE
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <article
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-neutral-900/40 border border-neutral-800/80 rounded-3xl overflow-hidden hover:shadow-2xl hover:border-neutral-700/80 transition-all duration-300"
    >
      {/* Category and Discount Badge */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 items-start">
        <span className={`text-[10px] font-mono font-bold tracking-widest uppercase py-1 px-2.5 rounded-full border shadow-2xs ${colorMap.badgeBg}`}>
          {product.category}
        </span>
        {product.originalPrice && (
          <span className="text-[10px] bg-red-950/40 text-red-300 border border-red-900/60 font-mono font-bold py-1 px-2 rounded-full uppercase tracking-wider">
            Save ${Math.round(product.originalPrice - product.price)}
          </span>
        )}
      </div>

      {/* Visual Header Stage — tap to open overview */}
      <div
        onClick={() => onViewDetails(product)}
        className="relative h-72 w-full bg-neutral-950 overflow-hidden flex items-center justify-center border-b border-neutral-900/80 cursor-pointer"
      >
        {/* Accent glow bloom behind product */}
        <div className={`absolute w-44 h-44 rounded-full filter blur-3xl opacity-40 mix-blend-screen bg-radial ${colorMap.accent}`}></div>

        {/* Real product photography */}
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700 ease-out"
        />

        {/* Top-down gradient to fuse photo into the dark card */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/30 via-transparent to-neutral-900/60"></div>
      </div>

      {/* Info Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          {/* Rating */}
          <div className="flex items-center gap-1.5">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 fill-current ${
                    i < Math.floor(product.rating) ? 'text-amber-400' : 'text-neutral-800'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-bold text-neutral-200 font-mono">{product.rating}</span>
            <span className="text-xs text-neutral-500 font-mono">({product.reviewCount} verified)</span>
          </div>

          {/* Title — tap to open overview */}
          <div className="text-left cursor-pointer" onClick={() => onViewDetails(product)}>
            <h3 className="font-display font-bold text-xl text-neutral-100 group-hover:text-white transition-colors">
              {product.name}
            </h3>
            <p className="text-xs text-neutral-400 mt-0.5 line-clamp-1">
              {product.tagline}
            </p>
          </div>

          {/* Buzzword highlight chips */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-800/80">
            {product.highlights.slice(0, 3).map((h, idx) => (
              <span
                key={idx}
                className={`text-[10px] font-bold uppercase tracking-wide py-1 px-2 rounded-md border ${colorMap.badgeBg}`}
              >
                {h}
              </span>
            ))}
          </div>
        </div>

        {/* Price + full-width Add to Cart */}
        <div className="mt-6 pt-4 border-t border-neutral-850 space-y-3">
          <div className="flex items-end justify-between">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-display font-bold text-neutral-100">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-xs font-mono text-neutral-500 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>
            <button
              onClick={() => onViewDetails(product)}
              className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1"
            >
              Overview <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            id={`add-to-cart-${product.id}`}
            onClick={() => onAddToCart(product)}
            className={`w-full py-3 rounded-full font-bold text-xs tracking-wider uppercase cursor-pointer transition-all duration-200 flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg ${
              isInCart
                ? 'bg-neutral-100 text-black hover:bg-white'
                : `${colorMap.accent} text-black ${colorMap.hover}`
            }`}
          >
            {isInCart ? (
              <>
                <Check className="w-4 h-4" /> Added to Cart
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
