/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Award, Clock, ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#0c1017] text-white overflow-hidden pt-24 pb-16">
      {/* Background Image with Dark Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_dental_studio_1796321685431.jpg"
          alt="Aether Dental Studio Interior"
          className="w-full h-full object-cover object-center opacity-40 scale-105 animate-pulse duration-[10000ms]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1017] via-[#0c1017]/70 to-[#0c1017]/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full py-16 lg:py-24">
        <div className="max-w-3xl">
          {/* Editorial Kicker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#c5a059] mb-6 font-medium"
          >
            <Sparkles className="w-4 h-4" />
            <span>Haute Dentistry & Facial Harmony</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-light leading-[1.1] tracking-tight text-white mb-6"
            style={{ textWrap: 'balance' }}
          >
            Where Science Meets <span className="italic font-serif text-[#c5a059]">Timeless</span> Artistry.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg lg:text-xl text-slate-300 font-light leading-relaxed mb-10 max-w-2xl"
          >
            Bespoke aesthetic dentistry, precision implants, and digital smile design delivered in an atmosphere of refined serenity and uncompromising privacy.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              onClick={onOpenBooking}
              className="px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold text-[#0c1017] bg-[#c5a059] hover:bg-[#d4af37] transition-all duration-200 rounded-sm shadow-xl flex items-center justify-center gap-3 group"
            >
              <span>Schedule Consultation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#services"
              className="px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium text-white bg-white/5 hover:bg-white/10 border border-white/20 transition-all duration-200 rounded-sm text-center backdrop-blur-sm"
            >
              Explore Services
            </a>
          </motion.div>
        </div>

        {/* Quick Stats Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-white/10"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/5 rounded border border-white/10 text-[#c5a059]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl lg:text-2xl font-serif text-white tabular-nums">100%</div>
              <div className="text-xs text-slate-400 tracking-wider uppercase">Digital Workflow</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/5 rounded border border-white/10 text-[#c5a059]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl lg:text-2xl font-serif text-white tabular-nums">25+ Yrs</div>
              <div className="text-xs text-slate-400 tracking-wider uppercase">Combined Expertise</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/5 rounded border border-white/10 text-[#c5a059]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl lg:text-2xl font-serif text-white tabular-nums">Zero-Anxiety</div>
              <div className="text-xs text-slate-400 tracking-wider uppercase">Sedation Suite</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/5 rounded border border-white/10 text-[#c5a059]">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl lg:text-2xl font-serif text-white tabular-nums">5-Star</div>
              <div className="text-xs text-slate-400 tracking-wider uppercase">Concierge Care</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
