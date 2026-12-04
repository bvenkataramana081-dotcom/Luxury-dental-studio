/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SERVICES, Service } from '../data/dentalData';
import { ServiceDetailModal } from './ServiceDetailModal';
import { ArrowRight, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  onBookService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onBookService }) => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="py-24 bg-[#080b10] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#c5a059] mb-3 font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Bespoke Dental Disciplines</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-light">
              Mastercrafted <span className="italic text-[#c5a059]">Treatments</span>.
            </h2>
          </div>
          <p className="text-slate-300 font-light max-w-md text-sm leading-relaxed">
            From single-visit porcelain veneers to full-mouth rehabilitation, our procedures combine uncompromising aesthetics with long-term biological health.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((serv) => (
            <div
              key={serv.id}
              onClick={() => setSelectedService(serv)}
              className="group bg-[#0c1017] border border-white/10 rounded-sm overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-300 hover:border-[#c5a059]/60 hover:shadow-2xl hover:-translate-y-1"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={serv.image}
                  alt={serv.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1017] via-transparent to-transparent" />
                <div className="absolute top-4 left-4 text-xs font-serif text-[#c5a059] bg-[#0c1017]/80 px-2.5 py-1 border border-white/10">
                  {serv.number}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-xl font-serif font-light text-white mb-3 group-hover:text-[#c5a059] transition-colors">
                    {serv.title}
                  </h3>
                  <p className="text-sm text-slate-300 font-light leading-relaxed mb-6">
                    {serv.shortDesc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs tracking-widest uppercase font-medium text-[#c5a059]">
                  <span>Explore Procedure</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={onBookService}
      />
    </section>
  );
};
