/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TESTIMONIALS } from '../data/dentalData';
import { Star, Sparkles, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#080b10] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] text-[#c5a059] mb-3 font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Verified Patient Experiences</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-light mb-6">
            Words From Our <span className="italic text-[#c5a059]">Patrons</span>.
          </h2>
          <p className="text-slate-300 font-light">
            Read reflections from international leaders, artists, and executives who entrusted their smiles to Aether Atelier.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#0c1017] border border-white/10 p-8 rounded-sm flex flex-col justify-between relative shadow-xl hover:border-[#c5a059]/40 transition-all duration-300"
            >
              <div className="absolute top-6 right-6 text-white/10">
                <Quote className="w-10 h-10" />
              </div>

              <div>
                <div className="flex items-center gap-1 mb-6 text-[#c5a059]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-slate-300 font-light text-sm leading-relaxed mb-8 relative z-10">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-medium text-white text-base">{t.name}</h4>
                  <p className="text-xs text-slate-400 font-light">{t.role}</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider px-2 py-1 bg-white/5 border border-white/10 text-[#c5a059] rounded">
                    {t.treatment}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
