/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { MapPin, Phone, Clock, Navigation, Sparkles, AlertCircle } from 'lucide-react';

export const LocationMap: React.FC = () => {
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);

    // Global gm_authFailure handler for Demo Key defense
    (window as any).gm_authFailure = () => {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    };

    const origError = console.error;
    console.error = (...args: unknown[]) => {
      origError.apply(console, args);
      const msg = args.map((a) => String(a)).join(' ');
      if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
    };

    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuota);
      console.error = origError;
    };
  }, []);

  const studioPosition = { lat: 40.7614, lng: -73.9716 }; // 450 Park Ave, NY

  return (
    <section id="location" className="py-24 bg-[#0c1017] text-white relative">
      {/* Case A Demo Key Quota Notice Banner */}
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-20 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] text-[#c5a059] mb-3 font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Global Flagship Atelier</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-light mb-6">
            Visit Our <span className="italic text-[#c5a059]">Park Avenue Sanctuary</span>.
          </h2>
          <p className="text-slate-300 font-light">
            Conveniently situated in Midtown Manhattan with private underground valet parking and direct elevator access to our VIP recovery penthouse.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Info Card */}
          <div className="bg-[#080b10] border border-white/10 p-8 rounded-sm flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#c5a059] font-medium block mb-1">
                  Flagship Location
                </span>
                <h3 className="text-2xl font-serif font-light text-white">New York Atelier</h3>
              </div>

              <div className="space-y-4 text-sm text-slate-300 font-light">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">Address</strong>
                    450 Park Avenue, Penthouse Suite 1400<br />New York, NY 10022
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">Direct Concierge</strong>
                    +1 (212) 555-0199
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">Hours</strong>
                    Mon – Fri: 8:00 AM – 6:00 PM<br />Sat: By Special Appointment
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10">
              <a
                href="https://maps.google.com/?q=450+Park+Ave+New+York+NY"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 text-xs uppercase tracking-widest font-semibold text-[#0c1017] bg-[#c5a059] hover:bg-[#d4af37] transition-colors rounded-sm flex items-center justify-center gap-2 shadow-xl"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Map Container */}
          <div className="lg:col-span-2 h-[450px] lg:h-auto rounded-sm overflow-hidden border border-white/10 shadow-2xl relative min-h-[400px]">
            {apiKey ? (
              <APIProvider apiKey={apiKey}>
                <Map
                  defaultCenter={studioPosition}
                  defaultZoom={15}
                  mapId="DEMO_MAP_ID"
                  internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
                  style={{ width: '100%', height: '100%' }}
                >
                  <AdvancedMarker position={studioPosition} title="Aether Dental Studio">
                    <Pin background={'#c5a059'} borderColor={'#0c1017'} glyphColor={'#0c1017'} />
                  </AdvancedMarker>
                </Map>
              </APIProvider>
            ) : (
              <div className="w-full h-full bg-[#080b10] flex flex-col items-center justify-center p-8 text-center text-slate-400">
                <AlertCircle className="w-8 h-8 text-[#c5a059] mb-2" />
                <p>Google Maps API Key not loaded. Please verify configuration.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
