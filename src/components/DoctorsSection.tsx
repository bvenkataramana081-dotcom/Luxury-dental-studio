/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DOCTORS } from '../data/dentalData';
import { Award, GraduationCap } from 'lucide-react';

interface DoctorsSectionProps {
  onOpenBooking: () => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="doctors" className="py-24 bg-[#0c1017] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs uppercase tracking-[0.25em] text-[#c5a059] mb-3 font-medium">
            World-Class Specialists
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-light mb-6">
            Meet Our <span className="italic text-[#c5a059]">Master Clinicians</span>.
          </h2>
          <p className="text-slate-300 font-light">
            Globally trained and recognized authorities in prosthodontics, microsurgery, and aesthetic facial rehabilitation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              className="bg-[#080b10] border border-white/10 rounded-sm overflow-hidden flex flex-col md:flex-row group transition-all duration-300 hover:border-[#c5a059]/50 shadow-xl"
            >
              <div className="md:w-1/2 relative overflow-hidden">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 min-h-[360px]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080b10] via-transparent to-transparent md:hidden" />
              </div>

              <div className="md:w-1/2 p-8 flex flex-col justify-between">
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#c5a059] font-medium mb-1">
                    {doc.title}
                  </div>
                  <h3 className="text-2xl font-serif font-light text-white mb-3">{doc.name}</h3>

                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
                    <GraduationCap className="w-4 h-4 text-[#c5a059] shrink-0" />
                    <span>{doc.credentials}</span>
                  </div>

                  <p className="text-slate-300 font-light text-sm leading-relaxed mb-6">
                    {doc.bio}
                  </p>

                  <div className="space-y-2 mb-8">
                    <div className="text-xs uppercase tracking-wider text-slate-400 font-medium">Specialties:</div>
                    <div className="flex flex-wrap gap-2">
                      {doc.specialties.map((spec, i) => (
                        <span
                          key={i}
                          className="text-xs px-2.5 py-1 bg-white/5 border border-white/10 rounded text-slate-300"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={onOpenBooking}
                  className="w-full py-3 text-xs uppercase tracking-widest font-semibold text-[#0c1017] bg-[#c5a059] hover:bg-[#d4af37] transition-colors rounded-sm text-center shadow-md"
                >
                  Book with {doc.name.split(',')[0].replace('Dr. ', '')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
