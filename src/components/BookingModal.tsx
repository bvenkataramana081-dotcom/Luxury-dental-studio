/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SERVICES, DOCTORS } from '../data/dentalData';
import { db, auth, handleFirestoreError, OperationType, googleProvider, signInWithPopup } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { X, Calendar, Clock, User, CheckCircle2, ArrowRight, ArrowLeft, LogIn } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, initialService }) => {
  const [step, setStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<string>(initialService || SERVICES[0].title);
  const [selectedDoctor, setSelectedDoctor] = useState<string>(DOCTORS[0].name);
  const [selectedDate, setSelectedDate] = useState<string>('2026-12-10');
  const [selectedTime, setSelectedTime] = useState<string>('10:00 AM');
  const [patientName, setPatientName] = useState<string>(auth.currentUser?.displayName || '');
  const [patientEmail, setPatientEmail] = useState<string>(auth.currentUser?.email || '');
  const [patientPhone, setPatientPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [confirmed, setConfirmed] = useState<boolean>(false);
  const [appointmentId, setAppointmentId] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!isOpen) return null;

  const timeSlots = ['09:00 AM', '10:30 AM', '01:00 PM', '03:00 PM', '04:30 PM'];

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        if (!patientName) setPatientName(result.user.displayName || '');
        if (!patientEmail) setPatientEmail(result.user.email || '');
      }
    } catch (error) {
      console.error('Sign in error:', error);
    }
  };

  const handleCompleteBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) {
      setErrorMsg('Please sign in with Google to securely register your consultation.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    const aptId = 'ATH-' + Math.floor(100000 + Math.random() * 900000);
    const nowISO = new Date().toISOString();

    const appointmentPayload = {
      id: aptId,
      userId: auth.currentUser.uid,
      patientName: patientName || auth.currentUser.displayName || 'Valued Patient',
      patientEmail: patientEmail || auth.currentUser.email || 'pat@example.com',
      patientPhone: patientPhone || '+10000000000',
      serviceTitle: selectedService,
      doctorName: selectedDoctor,
      date: selectedDate,
      time: selectedTime,
      notes: notes || '',
      status: 'confirmed',
      createdAt: nowISO
    };

    try {
      await setDoc(doc(db, 'appointments', aptId), appointmentPayload);
      setAppointmentId(aptId);
      setConfirmed(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `appointments/${aptId}`);
      setErrorMsg('Failed to save appointment. Please check permissions.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setStep(1);
    setConfirmed(false);
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="bg-[#0c1017] border border-white/10 rounded-sm max-w-xl w-full max-h-[90vh] overflow-y-auto text-white shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={resetAndClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-white/5 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmed ? (
          <div className="p-8 sm:p-12 text-center space-y-6">
            <div className="w-16 h-16 bg-[#c5a059]/10 border border-[#c5a059] rounded-full flex items-center justify-center mx-auto text-[#c5a059]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#c5a059] font-medium block mb-2">
                Consultation Confirmed & Saved
              </span>
              <h2 className="text-3xl font-serif font-light text-white mb-2">We Are Expecting You</h2>
              <p className="text-sm text-slate-300 font-light max-w-md mx-auto">
                Your appointment has been securely persisted in Firestore. Our concierge team will contact you shortly.
              </p>
            </div>

            <div className="p-4 bg-[#080b10] border border-white/10 rounded-sm text-left max-w-sm mx-auto space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Reference ID:</span>
                <span className="font-mono text-[#c5a059] font-bold">{appointmentId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Service:</span>
                <span className="text-white font-medium">{selectedService}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Specialist:</span>
                <span className="text-white font-medium">{selectedDoctor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Date & Time:</span>
                <span className="text-white font-medium">{selectedDate} at {selectedTime}</span>
              </div>
            </div>

            <button
              onClick={resetAndClose}
              className="px-8 py-3.5 text-xs uppercase tracking-widest font-semibold text-[#0c1017] bg-[#c5a059] hover:bg-[#d4af37] transition-colors rounded-sm shadow-xl"
            >
              Return to Studio
            </button>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            {/* Wizard Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-[0.25em] text-[#c5a059] font-medium">
                  Step {step} of 4
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {step === 1 ? 'Select Service' : step === 2 ? 'Choose Doctor' : step === 3 ? 'Date & Time' : 'Patient Details'}
                </span>
              </div>
              <h2 className="text-2xl font-serif font-light">Request Your Consultation</h2>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 text-red-300 text-xs rounded">
                {errorMsg}
              </div>
            )}

            {!auth.currentUser && step === 4 && (
              <div className="mb-6 p-4 bg-[#080b10] border border-[#c5a059]/40 rounded-sm text-center">
                <p className="text-xs text-slate-300 mb-3">Authentication required to securely save appointment to Firestore.</p>
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="px-5 py-2.5 text-xs uppercase tracking-widest bg-[#c5a059] text-[#0c1017] font-semibold rounded-sm inline-flex items-center gap-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In with Google</span>
                </button>
              </div>
            )}

            {/* Step 1: Select Service */}
            {step === 1 && (
              <div className="space-y-4">
                <label className="text-xs uppercase tracking-widest text-slate-400 font-medium block">
                  Select Desired Discipline
                </label>
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                  {SERVICES.map((serv) => (
                    <div
                      key={serv.id}
                      onClick={() => setSelectedService(serv.title)}
                      className={`p-4 border rounded-sm cursor-pointer transition-all flex items-center justify-between ${
                        selectedService === serv.title
                          ? 'border-[#c5a059] bg-[#c5a059]/10 text-white'
                          : 'border-white/10 bg-[#080b10] text-slate-300 hover:border-white/30'
                      }`}
                    >
                      <div>
                        <div className="font-serif font-medium text-sm">{serv.title}</div>
                        <div className="text-xs text-slate-400">{serv.duration}</div>
                      </div>
                      <div className="text-xs text-[#c5a059] font-semibold">{serv.priceRange.split(' ')[0]}</div>
                    </div>
                  ))}
                </div>
                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3 text-xs uppercase tracking-widest font-semibold text-[#0c1017] bg-[#c5a059] hover:bg-[#d4af37] transition-colors rounded-sm flex items-center gap-2"
                  >
                    <span>Next: Select Doctor</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Choose Doctor */}
            {step === 2 && (
              <div className="space-y-4">
                <label className="text-xs uppercase tracking-widest text-slate-400 font-medium block">
                  Select Specialist
                </label>
                <div className="space-y-3">
                  {DOCTORS.map((doc) => (
                    <div
                      key={doc.id}
                      onClick={() => setSelectedDoctor(doc.name)}
                      className={`p-4 border rounded-sm cursor-pointer transition-all flex items-center gap-4 ${
                        selectedDoctor === doc.name
                          ? 'border-[#c5a059] bg-[#c5a059]/15 text-white'
                          : 'border-white/10 bg-[#080b10] text-slate-300 hover:border-white/30'
                      }`}
                    >
                      <img src={doc.image} alt={doc.name} className="w-12 h-12 rounded object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <div className="font-serif font-medium text-sm text-white">{doc.name}</div>
                        <div className="text-xs text-[#c5a059]">{doc.title}</div>
                      </div>
                    </div>
                  ))}
                  <div
                    onClick={() => setSelectedDoctor('First Available Specialist')}
                    className={`p-4 border rounded-sm cursor-pointer transition-all ${
                      selectedDoctor === 'First Available Specialist'
                        ? 'border-[#c5a059] bg-[#c5a059]/15 text-white'
                        : 'border-white/10 bg-[#080b10] text-slate-300 hover:border-white/30'
                    }`}
                  >
                    <div className="font-serif font-medium text-sm text-white">First Available Specialist</div>
                    <div className="text-xs text-slate-400">Optimized for earliest appointment availability</div>
                  </div>
                </div>
                <div className="pt-4 flex justify-between">
                  <button
                    onClick={() => setStep(1)}
                    className="px-5 py-3 text-xs uppercase tracking-widest text-slate-300 border border-white/20 hover:bg-white/5 rounded-sm flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="px-6 py-3 text-xs uppercase tracking-widest font-semibold text-[#0c1017] bg-[#c5a059] hover:bg-[#d4af37] transition-colors rounded-sm flex items-center gap-2"
                  >
                    <span>Next: Date & Time</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Date & Time */}
            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-widest text-slate-400 font-medium block mb-2">
                    Preferred Date
                  </label>
                  <div className="flex items-center gap-3 bg-[#080b10] border border-white/10 p-3 rounded-sm">
                    <Calendar className="w-5 h-5 text-[#c5a059]" />
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="bg-transparent text-white text-sm focus:outline-none w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-slate-400 font-medium block mb-2">
                    Available Time Slot
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 px-4 text-xs font-medium rounded-sm border transition-all ${
                          selectedTime === time
                            ? 'border-[#c5a059] bg-[#c5a059] text-[#0c1017] font-bold'
                            : 'border-white/10 bg-[#080b10] text-slate-300 hover:border-white/30'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    onClick={() => setStep(2)}
                    className="px-5 py-3 text-xs uppercase tracking-widest text-slate-300 border border-white/20 hover:bg-white/5 rounded-sm flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={() => setStep(4)}
                    className="px-6 py-3 text-xs uppercase tracking-widest font-semibold text-[#0c1017] bg-[#c5a059] hover:bg-[#d4af37] transition-colors rounded-sm flex items-center gap-2"
                  >
                    <span>Next: Patient Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Patient Details & Submit */}
            {step === 4 && (
              <form onSubmit={handleCompleteBooking} className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-widest text-slate-400 font-medium block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Sophia Montgomery"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full bg-[#080b10] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-slate-400 font-medium block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="sophia@example.com"
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      className="w-full bg-[#080b10] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-slate-400 font-medium block mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 234-5678"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      className="w-full bg-[#080b10] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-slate-400 font-medium block mb-1">
                    Specific Dental Goals / Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your dental aspirations or any concerns..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-[#080b10] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>

                <div className="pt-4 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-5 py-3 text-xs uppercase tracking-widest text-slate-300 border border-white/20 hover:bg-white/5 rounded-sm flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-8 py-3.5 text-xs uppercase tracking-widest font-semibold text-[#0c1017] bg-[#c5a059] hover:bg-[#d4af37] transition-colors rounded-sm shadow-xl flex items-center gap-2 disabled:opacity-50"
                  >
                    <span>{submitting ? 'Persisting...' : 'Confirm Consultation'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
