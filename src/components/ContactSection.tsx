/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Sparkles } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#080b10] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Contact Info */}
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#c5a059] mb-4 font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Inquiries & Location</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-light mb-6">
              Connect With Our <span className="italic text-[#c5a059]">Concierge</span>.
            </h2>
            <p className="text-slate-300 font-light leading-relaxed mb-10">
              We welcome patient inquiries from across the globe. Our client care team is available to coordinate travel itineraries, hotel partnerships, and bespoke consultations.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#0c1017] border border-white/10 rounded text-[#c5a059]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-white text-base">Studio Address</h4>
                  <p className="text-sm text-slate-400 font-light">450 Park Avenue, Penthouse Suite 1400, New York, NY 10022</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#0c1017] border border-white/10 rounded text-[#c5a059]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-white text-base">Direct Line</h4>
                  <p className="text-sm text-slate-400 font-light">+1 (212) 555-0199 / +1 (800) 932-3843</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#0c1017] border border-white/10 rounded text-[#c5a059]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-white text-base">Electronic Mail</h4>
                  <p className="text-sm text-slate-400 font-light">concierge@aetherdentalstudio.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#0c1017] border border-white/10 rounded text-[#c5a059]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-white text-base">Atelier Hours</h4>
                  <p className="text-sm text-slate-400 font-light">Monday – Friday: 8:00 AM – 6:00 PM (By Appointment Only)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-[#0c1017] border border-white/10 p-8 sm:p-10 rounded-sm shadow-2xl">
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 bg-[#c5a059]/10 border border-[#c5a059] rounded-full flex items-center justify-center mx-auto text-[#c5a059]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif text-white">Message Received</h3>
                <p className="text-sm text-slate-300 font-light max-w-sm mx-auto">
                  Thank you, {formName}. Our concierge director has received your message and will respond via email within 2 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormName('');
                    setFormEmail('');
                    setFormMessage('');
                  }}
                  className="mt-4 px-6 py-2.5 text-xs uppercase tracking-widest bg-[#c5a059] text-[#0c1017] font-semibold rounded-sm"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-serif font-light text-white mb-2">Send an Inquiry</h3>
                <p className="text-xs text-slate-400 mb-6">All communications are strictly confidential.</p>

                <div>
                  <label className="text-xs uppercase tracking-widest text-slate-400 font-medium block mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Lord / Lady / Mr. / Ms. ..."
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full bg-[#080b10] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-slate-400 font-medium block mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="yourname@domain.com"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full bg-[#080b10] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-slate-400 font-medium block mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your inquiry..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full bg-[#080b10] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 text-xs uppercase tracking-[0.2em] font-semibold text-[#0c1017] bg-[#c5a059] hover:bg-[#d4af37] transition-colors rounded-sm shadow-xl flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
