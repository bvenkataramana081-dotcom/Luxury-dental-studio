/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#080b10] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Image Collage / Atelier View */}
          <div className="relative">
            <div className="relative z-10 rounded-sm overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="/src/assets/images/clinic_interior_1796321687979.jpg"
                alt="Aether Dental Atelier Lounge"
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Floating Accent Box */}
            <div className="absolute -bottom-8 -right-8 z-20 hidden sm:block bg-[#0c1017] p-8 border border-white/10 max-w-xs shadow-2xl">
              <div className="text-[#c5a059] font-serif text-3xl mb-2">“</div>
              <p className="text-sm text-slate-300 font-light italic mb-4">
                We believe visiting the dentist should feel like entering a sanctuary of wellness, not a clinical appointment.
              </p>
              <div className="text-xs tracking-widest uppercase text-[#c5a059] font-semibold">— Dr. Elena Vance</div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#c5a059] mb-4 font-medium">
              <Sparkles className="w-4 h-4" />
              <span>The Atelier Philosophy</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-light leading-tight mb-8">
              Redefining the Standard of <span className="italic text-[#c5a059]">Modern Dental Artistry</span>.
            </h2>
            <p className="text-slate-300 font-light leading-relaxed mb-8">
              At Aether Dental Studio, we discarded the sterile, rushed environment of traditional dentistry. Every square foot of our studio has been designed with acoustic dampening, custom aromatherapy, and panoramic views to ensure complete relaxation.
            </p>

            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-[#c5a059]/10 text-[#c5a059] mt-1">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium text-white">Biomimetic Craftsmanship</h4>
                  <p className="text-sm text-slate-400 font-light">Restorations that mimic the natural flex, strength, and light reflection of native enamel.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-[#c5a059]/10 text-[#c5a059] mt-1">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium text-white">Zero Radiation & Digital Scanning</h4>
                  <p className="text-sm text-slate-400 font-light">Ultra-low dose CBCT imaging and painless intraoral digital scanners replace messy putty impressions.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-[#c5a059]/10 text-[#c5a059] mt-1">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium text-white">Uncompromising Privacy & Time</h4>
                  <p className="text-sm text-slate-400 font-light">Single-patient scheduling ensures zero waiting room overlap and dedicated undivided attention from your specialist.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
