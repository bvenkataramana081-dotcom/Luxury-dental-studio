/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Service } from '../data/dentalData';
import { X, Clock, ShieldCheck, DollarSign, Check, Calendar } from 'lucide-react';

interface ServiceDetailModalProps {
  service: Service | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ service, onClose, onBookService }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#0c1017] border border-white/10 rounded-sm max-w-2xl w-full max-h-[90vh] overflow-y-auto text-white shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-white/5 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Image */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1017] via-[#0c1017]/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="text-xs uppercase tracking-widest text-[#c5a059] font-medium mb-1 block">
              Service {service.number}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-light text-white">{service.title}</h2>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          <p className="text-slate-300 font-light text-base leading-relaxed">
            {service.fullDesc}
          </p>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-[#080b10] border border-white/10 rounded-sm">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded bg-white/5 text-[#c5a059]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400 uppercase">Duration</div>
                <div className="text-sm font-medium text-white">{service.duration}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded bg-white/5 text-[#c5a059]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400 uppercase">Recovery</div>
                <div className="text-sm font-medium text-white">{service.recovery}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded bg-white/5 text-[#c5a059]">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400 uppercase">Investment</div>
                <div className="text-sm font-medium text-white">{service.priceRange}</div>
              </div>
            </div>
          </div>

          {/* Features List */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-widest text-[#c5a059] mb-4">
              What's Included
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-white/5 p-3 rounded border border-white/5">
                  <Check className="w-4 h-4 text-[#c5a059] shrink-0" />
                  <span className="text-sm text-slate-300 font-light">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400">
              * Personalized treatment plan confirmed after 3D consultation.
            </div>
            <button
              onClick={() => {
                onClose();
                onBookService(service.title);
              }}
              className="w-full sm:w-auto px-6 py-3 text-xs uppercase tracking-widest font-semibold text-[#0c1017] bg-[#c5a059] hover:bg-[#d4af37] transition-colors rounded-sm flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book This Service</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
