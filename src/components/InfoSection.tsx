import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function InfoSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: 'How does KSM-66 differ from generic Ashwagandha root?',
      a: 'KSM-66® is the premier, gold-standard clinical-grade ashwagandha extract. It is a full-spectrum root extract with the highest concentration of all major active compounds (withanolides >5%) on the market today. It is produced using a unique, green chemistry process without harsh synthetic solvents, ensuring maximum bio-availability and efficacy.'
    },
    {
      q: 'Can I stack Creatine, Ashwagandha, and Protein Powder together?',
      a: 'Yes, they complement each other perfectly! Creatine monohydrate fuels raw explosive ATP cellular power; Ashwagandha controls bedtime cortisol, stress levels, and nervous system recovery; Elite Whey Isolate provides the rapid-absorb amino acid building blocks for muscle protein synthesis. Stacking them supports a comprehensive, high-performance physical and mental routine.'
    },
    {
      q: 'What is your refund policy if a product does not suit me?',
      a: 'We offer an absolute 30-day 100% Satisfaction Guarantee. If you are not fully pleased with the mixability, taste, or performance of any supplement, contact our support team for a full refund. No complicated questions asked.'
    }
  ];

  return (
    <section className="space-y-20 py-16">
      {/* Clean Ingredient Manifesto Section */}
      <div id="science-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest block">Clean Ingredient Manifesto</span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-neutral-100 uppercase tracking-tight">What We Exclude is as Crucial as What We Include</h2>
          <p className="text-sm text-neutral-400">We set raw performance parameters. Here is our list of non-negotiable manufacturing policies:</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-800/80 text-left space-y-4">
            <div className="w-10 h-10 rounded-full bg-red-950/40 border border-red-900/30 text-red-400 flex items-center justify-center font-bold font-mono shadow-2xs">
              01
            </div>
            <h3 className="font-display font-bold text-base text-neutral-100">No Proprietary Blends</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              We list the exact dosages of every active ingredient. Proprietary blends are used in the industry to hide cheap fillers and under-dose active components. Here, everything is 100% transparent.
            </p>
          </div>

          <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-800/80 text-left space-y-4">
            <div className="w-10 h-10 rounded-full bg-indigo-950/40 border border-indigo-900/30 text-indigo-400 flex items-center justify-center font-bold font-mono shadow-2xs">
              02
            </div>
            <h3 className="font-display font-bold text-base text-neutral-100">Cold-Processed Filtration</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Our Protein Isolate undergoes cold-temperature cross-flow microfiltration. This avoids excessive heat that denatures delicate proteins, preserving natural immunoglobulins and growth co-factors.
            </p>
          </div>

          <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-800/80 text-left space-y-4">
            <div className="w-10 h-10 rounded-full bg-cyan-950/40 border border-cyan-900/30 text-cyan-400 flex items-center justify-center font-bold font-mono shadow-2xs">
              03
            </div>
            <h3 className="font-display font-bold text-base text-neutral-100">Fully Plant-Derived V-Caps</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              We encapsulate our adaptogens in organic hypromellose vegetarian capsules rather than bovine-derived pork gelatin, ensuring accessibility for all dietary and lifestyle choices.
            </p>
          </div>
        </div>
      </div>

      {/* FAQs Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-left">
        <div className="text-center space-y-3 mb-8">
          <div className="flex items-center justify-center gap-1.5 text-neutral-400 font-mono text-xs font-bold uppercase tracking-widest">
            <HelpCircle className="w-4 h-4 text-cyan-400" /> Frequently Asked Questions
          </div>
          <h2 className="font-display font-black text-2xl text-neutral-100 uppercase tracking-tight">Supplements Intelligence FAQ</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="bg-neutral-900/30 border border-neutral-800/80 rounded-2xl overflow-hidden transition-all duration-200 shadow-2xs">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full py-4 px-5 flex justify-between items-center text-left hover:bg-neutral-850/30 transition-colors cursor-pointer"
                >
                  <span className="text-xs font-bold text-neutral-200 leading-relaxed">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-neutral-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-neutral-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="p-5 bg-neutral-950 border-t border-neutral-850/80 animate-slide-in">
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
