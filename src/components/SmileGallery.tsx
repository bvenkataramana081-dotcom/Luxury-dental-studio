/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SMILE_TRANSFORMATIONS } from '../data/dentalData';
import { Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';

export const SmileGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showAfter, setShowAfter] = useState<boolean>(true);

  const categories = ['All', 'Veneers', 'Implants', 'Full Mouth'];

  const filtered = activeCategory === 'All'
    ? SMILE_TRANSFORMATIONS
    : SMILE_TRANSFORMATIONS.filter((t) => t.category === activeCategory);

  const currentItem = filtered[currentIndex % filtered.length] || SMILE_TRANSFORMATIONS[0];

  return (
    <section id="gallery" className="py-24 bg-[#0c1017] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] text-[#c5a059] mb-3 font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Transformational Artistry</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-light mb-6">
            The Smile <span className="italic text-[#c5a059]">Gallery</span>.
          </h2>
          <p className="text-slate-300 font-light">
            Witness real transformations crafted by Dr. Vance and Dr. Sterling. Toggle between initial presentation and final masterpiece.
          </p>
        </div>

        {/* Category Tabs (Interactive Filter Controls) */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setCurrentIndex(0);
              }}
              className={`px-5 py-2.5 text-xs uppercase tracking-widest font-medium rounded-sm transition-all ${
                activeCategory === cat
                  ? 'bg-[#c5a059] text-[#0c1017] shadow-lg'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Before/After Showcase */}
        <div className="max-w-4xl mx-auto bg-[#080b10] border border-white/10 rounded-sm overflow-hidden shadow-2xl">
          <div className="relative h-[350px] sm:h-[480px] w-full overflow-hidden">
            <img
              src={showAfter ? currentItem.afterImage : currentItem.beforeImage}
              alt={currentItem.title}
              className="w-full h-full object-cover transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080b10] via-transparent to-black/30" />

            {/* Before / After Toggle Badge */}
            <div className="absolute top-6 left-6 z-10 flex items-center bg-[#0c1017]/90 backdrop-blur-md p-1 border border-white/20 rounded-sm shadow-xl">
              <button
                onClick={() => setShowAfter(false)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors ${
                  !showAfter ? 'bg-white text-slate-900 shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                Before
              </button>
              <button
                onClick={() => setShowAfter(true)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors ${
                  showAfter ? 'bg-[#c5a059] text-[#0c1017] shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                After
              </button>
            </div>

            {/* Title Overlay on Image */}
            <div className="absolute bottom-6 left-6 right-6 z-10">
              <span className="text-xs uppercase tracking-widest text-[#c5a059] font-medium mb-1 block">
                {currentItem.category} Transformation
              </span>
              <h3 className="text-2xl font-serif font-light text-white mb-2">{currentItem.title}</h3>
              <p className="text-xs text-slate-300 uppercase tracking-wider">Patient: {currentItem.patientName}</p>
            </div>
          </div>

          <div className="p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/10">
            <p className="text-sm font-light italic text-slate-300 max-w-xl">
              "{currentItem.quote}"
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setCurrentIndex((prev) => (prev === 0 ? filtered.length - 1 : prev - 1))}
                className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm text-white transition-colors"
                title="Previous Case"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="text-xs text-slate-400 font-mono">
                {currentIndex + 1} / {filtered.length}
              </span>
              <button
                onClick={() => setCurrentIndex((prev) => (prev + 1) % filtered.length)}
                className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm text-white transition-colors"
                title="Next Case"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
