import React from 'react';
import { ShoppingBag, ShieldCheck, Sparkles, Truck } from 'lucide-react';

interface NavbarProps {
  cartItemCount: number;
  onCartClick: () => void;
  onSectionClick: (section: 'products' | 'purity' | 'science') => void;
}

export default function Navbar({ cartItemCount, onCartClick, onSectionClick }: NavbarProps) {
  return (
    <header className="w-full z-40 sticky top-0">
      {/* Announcement Bar */}
      <div className="bg-neutral-950 text-neutral-300 text-xs py-2 px-4 overflow-hidden relative border-b border-neutral-900/60">
        <div className="flex justify-center items-center gap-6 md:gap-12 animate-fade-in text-center font-mono tracking-widest uppercase text-[10px]">
          <span className="flex items-center gap-1.5 text-neutral-400">
            <Truck className="w-3.5 h-3.5 text-cyan-400" />
            Free Shipping Over $50
          </span>
          <span className="hidden sm:flex items-center gap-1.5 text-neutral-400">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            100% Lab Tested & Certified
          </span>
          <span className="hidden md:flex items-center gap-1.5 text-neutral-400">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Pure Sourced Ingredients
          </span>
        </div>
      </div>

      {/* Main Header */}
      <div className="w-full border-b border-neutral-900/60 bg-neutral-950/80 backdrop-blur-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onSectionClick('products')}>
            <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center text-black font-display font-bold text-lg shadow-sm">
              S
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold tracking-tight text-lg text-white uppercase">
                SUPPLEMENT<span className="text-cyan-500">STORE</span>
              </span>
              <span className="font-mono text-[9px] tracking-widest text-neutral-500 uppercase -mt-1">
                Pure Essentials
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => onSectionClick('products')}
              className="text-sm font-medium text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              Shop Range
            </button>
            <button
              onClick={() => onSectionClick('purity')}
              className="text-sm font-medium text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              Purity & Testing
            </button>
            <button
              onClick={() => onSectionClick('science')}
              className="text-sm font-medium text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              Our Science
            </button>
          </nav>

          {/* Cart Trigger */}
          <div className="flex items-center gap-4">
            <button
              id="cart-trigger-btn"
              onClick={onCartClick}
              className="group relative p-2.5 rounded-full border border-neutral-800 bg-neutral-900 hover:bg-neutral-850 hover:border-neutral-700 transition-all duration-200 shadow-xs cursor-pointer flex items-center gap-1.5"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-4 h-4 text-neutral-300 group-hover:scale-105 transition-transform" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-cyan-500 text-black text-[10px] font-bold font-mono h-5 w-5 rounded-full flex items-center justify-center border border-neutral-950 animate-scale-up">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
