'use client';
import { useState } from 'react';
import { Destination } from '@/types';

interface BookingModalProps {
  destination: Destination;
  onClose: () => void;
}

export const BookingModal = ({ destination, onClose }: BookingModalProps) => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-2xl">&times;</button>

        {status === 'success' ? (
          <div className="text-center py-10">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-500 text-4xl">
              ✓
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Booking Confirmed!</h3>
            <p className="text-slate-600">We have sent a confirmation email. Get ready for your trip to {destination.place}!</p>
            <button onClick={onClose} className="mt-6 w-full bg-brand-500 text-white py-3 rounded-lg font-semibold hover:bg-brand-600">
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-slate-800 mb-1">Book Trip</h2>
            <p className="text-brand-500 font-medium mb-6">{destination.place}, {destination.country}</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input required type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input required type="email" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Travel Date</label>
                <input required type="date" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <span className="font-bold text-lg">${destination.price}</span>
                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="bg-slate-900 text-white px-8 py-2 rounded-lg hover:bg-brand-500 transition disabled:opacity-70"
                >
                  {status === 'submitting' ? 'Processing...' : 'Confirm'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};