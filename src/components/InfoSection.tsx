import React, { useState } from 'react';
import { ShieldAlert, Award, FileText, CheckCircle2, ChevronDown, ChevronUp, Beaker, HelpCircle } from 'lucide-react';

export default function InfoSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: 'Are your supplements third-party lab tested?',
      a: 'Absolutely. Every batch of our Pure Micronized Creatine, KSM-66 Ashwagandha, and Elite Whey Isolate undergoes rigorous multi-stage third-party laboratory analysis. We check for chemical purity, accurate ingredient dosage, structural integrity, and the complete absence of heavy metals, molds, or synthetic adulterants. Certifications of Analysis (COA) are publicly searchable.'
    },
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
      {/* Purity & Certificate Section */}
      <div id="purity-section" className="bg-neutral-900/40 border border-neutral-800/80 rounded-3xl p-6 sm:p-10 lg:p-12 max-w-7xl mx-auto shadow-xs text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Certificate visual card */}
          <div className="lg:col-span-5 bg-neutral-950 text-neutral-100 p-6 rounded-2xl border border-neutral-850 shadow-xl space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full filter blur-3xl"></div>
            <div className="flex justify-between items-start border-b border-neutral-900/60 pb-4">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase block font-bold">Lab Certified</span>
                <h4 className="font-display font-bold text-lg text-white mt-1 uppercase tracking-tight">Report of Purity Analysis</h4>
              </div>
              <Award className="w-8 h-8 text-cyan-400" />
            </div>

            <div className="space-y-2.5 font-mono text-[10px] text-neutral-400">
              <div className="flex justify-between">
                <span>BATCH ID:</span>
                <span className="text-white">RAW-2026-06B</span>
              </div>
              <div className="flex justify-between">
                <span>METHOD:</span>
                <span className="text-white">HPLC / ICP-MS Screen</span>
              </div>
              <div className="flex justify-between">
                <span>HEAVY METALS:</span>
                <span className="text-cyan-400 font-bold">PASSED (&lt;0.01ppm)</span>
              </div>
              <div className="flex justify-between">
                <span>ORGANIC PURITY:</span>
                <span className="text-cyan-400 font-bold">PASSED (99.8%)</span>
              </div>
              <div className="flex justify-between">
                <span>BAN SUBSTANCES:</span>
                <span className="text-cyan-400 font-bold">PASSED (0.00% Found)</span>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-900/60 flex items-center justify-between text-[10px] font-mono">
              <span className="text-neutral-500">ISO/IEC 17025 ACCREDITED</span>
              <span className="text-white underline cursor-pointer flex items-center gap-1">
                <FileText className="w-3 h-3" /> View Full COA
              </span>
            </div>
          </div>

          {/* Text block */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest">
                <Beaker className="w-4 h-4" /> Science Backed Purity
              </div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-neutral-100 uppercase tracking-tight">
                Third-Party Tested. Zero Compromises.
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                The supplement market is crowded with proprietary blends and hidden binders. We reject this secrecy. Every single batch of our products is sent to independent ISO-certified testing facilities to verify chemical composition, potency, and absolute purity.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-neutral-200">Traceable Batches</p>
                  <p className="text-xs text-neutral-450 leading-snug mt-0.5">Simply type your batch number in our database to download the certificate of analysis.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-neutral-200">No Filler Guarantee</p>
                  <p className="text-xs text-neutral-450 leading-snug mt-0.5">We strictly prohibit maltodextrin, silicon dioxide, artificial colors, or artificial chemical preservatives.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Science & Manifesto Section */}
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
