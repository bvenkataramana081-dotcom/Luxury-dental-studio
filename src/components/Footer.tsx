/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#05070a] text-white border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-6">
            <div className="text-xl font-serif tracking-wider text-white flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#c5a059]" />
              AETHER <span className="font-light text-slate-300">DENTAL</span>
            </div>
            <p className="text-slate-400 font-light text-sm leading-relaxed max-w-sm">
              An international luxury dental atelier setting the absolute pinnacle for biomimetic porcelain artistry, precision implants, and holistic patient serenity.
            </p>
            <div className="text-xs text-slate-500 font-mono">
              © 2026 Aether Dental Studio LLC. All rights reserved.
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#c5a059] font-medium mb-6">Navigation</h4>
            <ul className="space-y-3 text-sm font-light text-slate-300">
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#doctors" className="hover:text-white transition-colors">Doctors</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Smile Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Disciplines */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#c5a059] font-medium mb-6">Disciplines</h4>
            <ul className="space-y-3 text-sm font-light text-slate-300">
              <li><a href="#services" className="hover:text-white transition-colors">Porcelain Veneers</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Dental Implants</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Digital Smile Design</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Full Reconstruction</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Sedation Suite</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#c5a059] font-medium mb-6">Atelier Journal</h4>
            <p className="text-xs text-slate-400 font-light mb-4">
              Receive quarterly insights on dental aesthetics, longevity, and wellness.
            </p>
            {subscribed ? (
              <div className="p-3 bg-[#c5a059]/10 border border-[#c5a059] text-[#c5a059] rounded-sm text-xs flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>Subscribed successfully.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0c1017] border border-white/10 rounded-sm px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c5a059]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 text-xs uppercase tracking-widest font-semibold text-[#0c1017] bg-[#c5a059] hover:bg-[#d4af37] transition-colors rounded-sm flex items-center justify-center gap-2"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-light">
          <div className="flex gap-6 mb-4 sm:mb-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">HIPAA Compliance</a>
          </div>
          <div>
            <span>Crafted for uncompromising elegance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
