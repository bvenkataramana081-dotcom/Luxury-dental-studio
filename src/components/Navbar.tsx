/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { auth, googleProvider, signInWithPopup, signOut, onAuthStateChanged, User } from '../firebase';
import { Menu, X, Calendar, Phone, LogIn, LogOut, User as UserIcon, Clock } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenWhatsApp: () => void;
  onOpenAppointments: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onOpenWhatsApp, onOpenAppointments }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Google Sign In Error:', error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Sign Out Error:', error);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0c1017]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-xl'
            : 'bg-gradient-to-b from-[#0c1017]/80 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#"
            className="text-xl lg:text-2xl font-serif tracking-wider text-white whitespace-nowrap shrink-0 flex items-center gap-2.5"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#c5a059]" />
            AETHER <span className="font-light text-slate-300">DENTAL</span>
          </a>

          {/* Zone 2: 4-5 clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-slate-300">
            <a href="#services" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Services
            </a>
            <a href="#doctors" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Atelier & Doctors
            </a>
            <a href="#gallery" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Smile Gallery
            </a>
            <a href="#testimonials" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Reviews
            </a>
            <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 primary action & Auth / Appointments */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            {user ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={onOpenAppointments}
                  className="text-xs uppercase tracking-widest text-[#c5a059] hover:text-white transition-colors flex items-center gap-1.5 px-3 py-2 bg-white/5 border border-white/10 rounded-sm"
                  title="View My Appointments"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>My Consultations</span>
                </button>
                <div className="flex items-center gap-2 pl-2 border-l border-white/10">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || 'User'} className="w-8 h-8 rounded-full border border-[#c5a059]" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-[#c5a059] text-[#0c1017] flex items-center justify-center font-bold text-xs">
                      {user.email?.[0].toUpperCase()}
                    </div>
                  )}
                  <button
                    onClick={handleSignOut}
                    className="p-1.5 text-slate-400 hover:text-white transition-colors"
                    title="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={handleGoogleSignIn}
                className="text-xs uppercase tracking-widest text-slate-300 hover:text-white transition-colors flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-sm"
              >
                <LogIn className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Google Sign In</span>
              </button>
            )}

            <button
              onClick={onOpenWhatsApp}
              className="text-xs uppercase tracking-widest text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 px-3 py-2"
              title="Concierge WhatsApp"
            >
              <Phone className="w-3.5 h-3.5 text-[#c5a059]" />
              <span className="hidden lg:inline">Concierge</span>
            </button>
            <button
              onClick={onOpenBooking}
              className="px-5 py-2.5 text-xs uppercase tracking-widest font-semibold text-[#0c1017] bg-[#c5a059] hover:bg-[#d4af37] transition-all duration-200 rounded-sm shadow-lg whitespace-nowrap shrink-0"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2 hover:bg-white/10 rounded transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0c1017]/98 backdrop-blur-xl flex flex-col justify-center px-8 md:hidden">
          <nav className="flex flex-col gap-6 text-center text-lg font-serif text-slate-200">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#c5a059] transition-colors"
            >
              Services
            </a>
            <a
              href="#doctors"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#c5a059] transition-colors"
            >
              Atelier & Doctors
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#c5a059] transition-colors"
            >
              Smile Gallery
            </a>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#c5a059] transition-colors"
            >
              Reviews
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#c5a059] transition-colors"
            >
              Contact
            </a>
          </nav>
          <div className="mt-10 flex flex-col gap-4">
            {user ? (
              <>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAppointments();
                  }}
                  className="w-full py-3 text-sm uppercase tracking-widest text-[#c5a059] border border-[#c5a059]/40 rounded-sm text-center"
                >
                  My Consultations
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleSignOut();
                  }}
                  className="w-full py-3 text-sm uppercase tracking-widest text-slate-300 border border-white/20 rounded-sm text-center"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleGoogleSignIn();
                }}
                className="w-full py-3 text-sm uppercase tracking-widest text-white bg-white/10 rounded-sm text-center"
              >
                Google Sign In
              </button>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3.5 text-sm uppercase tracking-widest font-semibold text-[#0c1017] bg-[#c5a059] rounded-sm text-center shadow-lg"
            >
              Book Consultation
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWhatsApp();
              }}
              className="w-full py-3 text-sm uppercase tracking-widest text-slate-300 border border-white/20 rounded-sm text-center"
            >
              WhatsApp Concierge
            </button>
          </div>
        </div>
      )}
    </>
  );
};
