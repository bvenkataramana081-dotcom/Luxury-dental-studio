/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Preloader } from './components/Preloader';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { DoctorsSection } from './components/DoctorsSection';
import { ServicesSection } from './components/ServicesSection';
import { SmileGallery } from './components/SmileGallery';
import { Testimonials } from './components/Testimonials';
import { LocationMap } from './components/LocationMap';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { UserAppointmentsModal } from './components/UserAppointmentsModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { GeminiChatWidget } from './components/GeminiChatWidget';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [initialBookingService, setInitialBookingService] = useState<string | undefined>(undefined);
  const [isAppointmentsOpen, setIsAppointmentsOpen] = useState<boolean>(false);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState<boolean>(false);

  const handleOpenBooking = (serviceTitle?: string) => {
    setInitialBookingService(serviceTitle);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0c1017] text-white selection:bg-[#c5a059] selection:text-[#0c1017] font-sans antialiased">
      {/* Luxury Preloader */}
      <Preloader />

      {/* Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Top Navbar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenWhatsApp={() => setIsWhatsAppOpen(true)}
        onOpenAppointments={() => setIsAppointmentsOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenBooking={() => handleOpenBooking()} />
        <AboutSection />
        <DoctorsSection onOpenBooking={() => handleOpenBooking()} />
        <ServicesSection onBookService={(title) => handleOpenBooking(title)} />
        <SmileGallery />
        <Testimonials />
        <LocationMap />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals & Widgets */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialService={initialBookingService}
      />

      <UserAppointmentsModal
        isOpen={isAppointmentsOpen}
        onClose={() => setIsAppointmentsOpen(false)}
      />

      <WhatsAppWidget
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
        onOpenToggle={() => setIsWhatsAppOpen(!isWhatsAppOpen)}
      />

      {/* Gemini AI Concierge Chatbot */}
      <GeminiChatWidget />
    </div>
  );
}
