import React, { useState, useEffect } from 'react';
import { ShoppingBag, Star, ShieldCheck, ArrowRight, Check, Award, Mail, ChevronRight, Activity, Beaker, Zap } from 'lucide-react';
import { Product, CartItem } from './types';
import { PRODUCTS } from './data';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import InfoSection from './components/InfoSection';

export default function App() {
  // Persistence state
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem('raw_nutrition_cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [activeCategory, setActiveCategory] = useState<'all' | 'performance' | 'wellness' | 'recovery'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // Promotion state
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);

  // Email state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubbed, setNewsletterSubbed] = useState(false);

  // Sync basket with LocalStorage
  useEffect(() => {
    localStorage.setItem('raw_nutrition_cart', JSON.stringify(cart));
  }, [cart]);

  // Cart Handlers
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + (quantity === 1 ? 1 : quantity) }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });

    // Simple toast feedback
    const btn = document.getElementById(`add-to-cart-${product.id}`);
    if (btn) {
      btn.classList.add('scale-95');
      setTimeout(() => btn.classList.remove('scale-95'), 150);
    }
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
    setPromoCode('');
    setPromoDiscount(0);
  };

  const handleApplyPromo = (code: string) => {
    if (code === 'PURE20' || code === 'BUILD20') {
      setPromoCode(code);
      setPromoDiscount(0.20); // 20% discount
      return true;
    }
    return false;
  };

  const handleRemovePromo = () => {
    setPromoCode('');
    setPromoDiscount(0);
  };

  // View smooth scroll helper
  const handleSectionScroll = (section: 'products' | 'purity' | 'science') => {
    let element: HTMLElement | null = null;
    if (section === 'products') {
      element = document.getElementById('catalog-grid');
    } else if (section === 'purity') {
      element = document.getElementById('purity-section');
    } else if (section === 'science') {
      element = document.getElementById('science-section');
    }

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Cart pricing parameters
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const isShippingFree = cartSubtotal >= 50;
  const shippingCost = cartSubtotal > 0 && !isShippingFree ? 5.99 : 0;
  const discountAmount = cartSubtotal * promoDiscount;
  const cartTotal = cartSubtotal - discountAmount + shippingCost;
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Filtered products list
  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 text-neutral-100">
      {/* Dynamic Header */}
      <Navbar
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
        onSectionClick={handleSectionScroll}
      />

      {/* Main Container */}
      <main className="flex-1">
        {/* Modern Immersive Hero Section */}
        <section className="relative bg-neutral-950 text-white overflow-hidden py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-neutral-900/60">
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
          
          <div className="absolute inset-0 bg-radial from-cyan-500/10 via-transparent to-transparent filter blur-3xl opacity-60"></div>
          {/* Atmospheric color smoke to echo the product photography */}
          <div className="absolute -top-1/4 left-1/4 w-[40rem] h-[40rem] rounded-full bg-cyan-600/10 filter blur-3xl"></div>
          <div className="absolute top-0 right-1/4 w-[36rem] h-[36rem] rounded-full bg-violet-600/10 filter blur-3xl"></div>

          <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
            {/* Tech tag line */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900/60 font-mono text-[10px] tracking-widest text-cyan-400 uppercase">
              <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> CLN-99.8 Purity Metric
            </div>

            {/* Display Typography */}
            <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white leading-none">
              SCIENTIFICALLY FORMULATED.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">
                RAW PERFORMANCE.
              </span>
            </h1>

            {/* Subtext description */}
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-neutral-400 leading-relaxed font-sans">
              We engineer ultra-pure, zero-filler physical performance essentials. Third-party lab verified to 99.8% purity, designed with clinically proven active dosages for absolute physical optimization.
            </p>

            {/* CTA row */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => handleSectionScroll('products')}
                className="py-3.5 px-8 rounded-full bg-cyan-500 hover:bg-cyan-600 text-black text-xs font-bold tracking-wider uppercase shadow-md cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2"
              >
                Shop Purity Range <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleSectionScroll('purity')}
                className="py-3.5 px-8 rounded-full border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-900 text-neutral-300 hover:text-white text-xs font-bold tracking-wider uppercase cursor-pointer transition-all"
              >
                Download Lab Reports
              </button>
            </div>

            {/* Micro values indicator */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-neutral-900 max-w-4xl mx-auto">
              <div className="flex items-center gap-2.5 justify-center md:justify-start">
                <ShieldCheck className="w-5 h-5 text-cyan-500 shrink-0" />
                <span className="text-xs font-mono text-neutral-300">Third-Party Tested</span>
              </div>
              <div className="flex items-center gap-2.5 justify-center md:justify-start">
                <Activity className="w-5 h-5 text-cyan-500 shrink-0" />
                <span className="text-xs font-mono text-neutral-300">Clinically Dosed</span>
              </div>
              <div className="flex items-center gap-2.5 justify-center md:justify-start">
                <Beaker className="w-5 h-5 text-cyan-500 shrink-0" />
                <span className="text-xs font-mono text-neutral-300">No Filler Formula</span>
              </div>
              <div className="flex items-center gap-2.5 justify-center md:justify-start">
                <Award className="w-5 h-5 text-cyan-500 shrink-0" />
                <span className="text-xs font-mono text-neutral-300">Grass-Fed / Vegan</span>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Showcase Block */}
        <section id="catalog-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest block">Signature Series</span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-neutral-100 uppercase tracking-tight">Active Supplements Range</h2>
              <p className="text-xs text-neutral-400 max-w-xl">
                We focus on doing three fundamental products better than anyone else on Earth. Discover the precise stats of our raw blends.
              </p>
            </div>

            {/* Pill Filters */}
            <div className="flex flex-wrap gap-1.5 bg-neutral-900 p-1 rounded-full border border-neutral-800 self-start md:self-auto shadow-2xs">
              {(['all', 'performance', 'wellness', 'recovery'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`py-2 px-4 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase cursor-pointer transition-all ${
                    activeCategory === cat
                      ? 'bg-cyan-500 text-black shadow-sm'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                  }`}
                >
                  {cat === 'all' ? 'All Range' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onViewDetails={setSelectedProduct}
                isInCart={cart.some((item) => item.product.id === product.id)}
              />
            ))}
          </div>
        </section>

        {/* Detailed Scientific Reports Block */}
        <div className="border-t border-neutral-900 bg-neutral-950">
          <InfoSection />
        </div>

        {/* Newsletter Promo Form */}
        <section className="bg-neutral-900 text-white py-16 px-4 sm:px-6 lg:px-8 border-t border-neutral-800">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="w-12 h-12 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center mx-auto text-cyan-400">
              <Mail className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight">Receive Exclusive Lab Insights</h3>
              <p className="text-xs text-neutral-400 max-w-lg mx-auto">
                Sign up to obtain first-access to batch restocks, scientific research digests, and exclusive promotions. No spam, ever.
              </p>
            </div>

            {newsletterSubbed ? (
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl max-w-md mx-auto text-xs text-cyan-400 font-mono">
                🎉 Subscription Secured! Enjoy 10% off your first batch.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) setNewsletterSubbed(true);
                }}
                className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  placeholder="ENTER EMAIL COORDINATES"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 py-3 px-4 rounded-xl border border-neutral-800 bg-neutral-950 text-xs placeholder:text-neutral-500 focus:outline-hidden focus:ring-1 focus:ring-cyan-500 text-center sm:text-left font-mono"
                />
                <button
                  type="submit"
                  className="py-3 px-6 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold text-xs tracking-wider uppercase cursor-pointer transition-colors shrink-0"
                >
                  Join Circle
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* Slide-out Cart Panel */}
      {isCartOpen && (
        <CartDrawer
          cartItems={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveCartItem}
          onCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
          promoCode={promoCode}
          promoDiscount={promoDiscount}
          onApplyPromo={handleApplyPromo}
          onRemovePromo={handleRemovePromo}
        />
      )}

      {/* Product Nutrition & Science Modal */}
      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(product, qty) => {
            handleAddToCart(product, qty);
            setSelectedProduct(null);
            setIsCartOpen(true);
          }}
          isInCart={cart.some((item) => item.product.id === selectedProduct.id)}
        />
      )}

      {/* Secure Checkout Screen */}
      {isCheckoutOpen && (
        <CheckoutModal
          cartItems={cart}
          subtotal={cartSubtotal}
          promoDiscount={promoDiscount}
          promoCode={promoCode}
          shippingCost={shippingCost}
          total={cartTotal}
          onClose={() => setIsCheckoutOpen(false)}
          onSuccess={handleClearCart}
        />
      )}

      {/* Elegant Aesthetic Footer */}
      <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-900 py-12 px-4 sm:px-6 lg:px-8 text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-cyan-500 flex items-center justify-center text-white font-display font-bold text-sm shadow-sm">
                S
              </div>
              <span className="font-display font-bold tracking-tight text-white uppercase">
                SUPPLEMENT<span className="text-cyan-500">STORE</span>
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-neutral-500">
              A meticulously designed, clinical-grade supplements ecosystem targeting absolute cellular performance, adaptive mental resilience, and post-workout muscle restoration. Engineered without fillers or compromises.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-2 space-y-3">
            <h5 className="text-[10px] font-mono font-bold text-white uppercase tracking-widest">Catalog</h5>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => { setActiveCategory('performance'); handleSectionScroll('products'); }} className="hover:text-white transition-colors cursor-pointer text-left">Creatine Monohydrate</button></li>
              <li><button onClick={() => { setActiveCategory('wellness'); handleSectionScroll('products'); }} className="hover:text-white transition-colors cursor-pointer text-left">KSM-66 Ashwagandha</button></li>
              <li><button onClick={() => { setActiveCategory('recovery'); handleSectionScroll('products'); }} className="hover:text-white transition-colors cursor-pointer text-left">Whey Protein Isolate</button></li>
            </ul>
          </div>

          {/* Science & Trust Column */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="text-[10px] font-mono font-bold text-white uppercase tracking-widest">Commitment</h5>
            <ul className="space-y-1.5 text-xs text-neutral-500 leading-normal">
              <li className="flex items-start gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                <span>Third-Party Lab Accredited (ISO/IEC)</span>
              </li>
              <li className="flex items-start gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                <span>Non-GMO & FDA Regulated Sourcing</span>
              </li>
            </ul>
          </div>

          {/* Legal / Contact details */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="text-[10px] font-mono font-bold text-white uppercase tracking-widest">Inquiries</h5>
            <p className="text-xs text-neutral-500 leading-normal">
              Have questions regarding HPLC analysis report batches or orders?<br />
              <span className="text-neutral-300 font-mono">support@supplementstore.test</span>
            </p>
          </div>
        </div>

        {/* Disclaimer row */}
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] text-neutral-600 font-mono">
          <p className="text-left">
            * These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
          </p>
          <p className="shrink-0 text-center md:text-right">
            © 2026 Supplement Store. All Rights Secured.
          </p>
        </div>
      </footer>
    </div>
  );
}
