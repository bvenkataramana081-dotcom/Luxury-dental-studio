/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { collection, query, where, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { X, Calendar, Clock, Trash2, Sparkles, User as UserIcon } from 'lucide-react';

interface UserAppointmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface AppointmentRecord {
  id: string;
  userId: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  serviceTitle: string;
  doctorName: string;
  date: string;
  time: string;
  notes?: string;
  status: string;
  createdAt: string;
}

export const UserAppointmentsModal: React.FC<UserAppointmentsModalProps> = ({ isOpen, onClose }) => {
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!isOpen || !auth.currentUser) {
      setAppointments([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const q = query(
      collection(db, 'appointments'),
      where('userId', '==', auth.currentUser.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: AppointmentRecord[] = [];
        snapshot.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() } as AppointmentRecord);
        });
        setAppointments(list);
        setLoading(false);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'appointments');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [isOpen]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you wish to cancel this consultation?')) return;
    try {
      await deleteDoc(doc(db, 'appointments', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `appointments/${id}`);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#0c1017] border border-white/10 rounded-sm max-w-2xl w-full max-h-[90vh] overflow-y-auto text-white shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-white/5 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#c5a059] mb-2 font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Persistent Patient Record</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-light mb-6">Your Consultations</h2>

          {!auth.currentUser ? (
            <div className="py-12 text-center text-slate-400">
              <p className="mb-4">Please sign in with Google to view your booked appointments.</p>
            </div>
          ) : loading ? (
            <div className="py-12 text-center text-slate-400">Loading appointments from secure Firestore...</div>
          ) : appointments.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <p>You have no active consultation appointments scheduled.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="bg-[#080b10] border border-white/10 p-5 rounded-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs uppercase px-2 py-0.5 bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/30 rounded">
                        {apt.status}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">ID: {apt.id}</span>
                    </div>
                    <h4 className="font-serif font-medium text-lg text-white">{apt.serviceTitle}</h4>
                    <div className="text-xs text-slate-300 flex items-center gap-4 pt-1">
                      <span className="flex items-center gap-1">
                        <UserIcon className="w-3.5 h-3.5 text-[#c5a059]" /> {apt.doctorName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#c5a059]" /> {apt.date} at {apt.time}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(apt.id)}
                    className="p-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded transition-colors"
                    title="Cancel Appointment"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
