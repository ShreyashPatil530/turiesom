'use client';
import { useState } from 'react';
import { destinations } from '@/lib/data';
import { Destination } from '@/types';
import { BookingModal } from './BookingModal';

interface DestinationsProps {
  searchQuery: string; // Receives search from parent
}

export const Destinations = ({ searchQuery }: DestinationsProps) => {
  const [filter, setFilter] = useState<string>('all');
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  // Advanced Filtering: Checks BOTH category AND search query
  const filteredDestinations = destinations.filter(dest => {
    const matchesCategory = filter === 'all' ? true : dest.category === filter;
    const matchesSearch = dest.place.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          dest.country.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="destinations" className="py-20 bg-slate-50 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Popular Destinations</h2>
          <p className="text-slate-600">Choose your next adventure</p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {['all', 'beach', 'mountain', 'city', 'historical'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full capitalize transition-all border ${
                filter === cat 
                ? 'bg-brand-500 text-white border-brand-500 shadow-lg' 
                : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* No Results State */}
        {filteredDestinations.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            <p className="text-xl">No destinations found matching your criteria.</p>
          </div>
        )}

        {/* Destination Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map(dest => (
            <div key={dest.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group flex flex-col">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={dest.image} 
                  alt={dest.place} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-brand-600 shadow-sm">
                  ⭐ {dest.rating}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{dest.country}</div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{dest.place}</h3>
                <p className="text-sm text-slate-500 mb-4 line-clamp-2">
                  Experience the beauty of {dest.place}. Rated {dest.rating}/5 by {dest.reviews} travelers.
                </p>
                
                <div className="mt-auto flex justify-between items-center pt-4 border-t border-slate-100">
                  <div>
                    <span className="text-2xl font-bold text-brand-500">${dest.price}</span>
                    <span className="text-sm text-slate-500">/ person</span>
                  </div>
                  <button 
                    onClick={() => setSelectedDestination(dest)}
                    className="bg-slate-900 text-white px-5 py-2 rounded-lg hover:bg-brand-500 transition font-medium shadow-md hover:shadow-brand-500/20"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal Condition */}
      {selectedDestination && (
        <BookingModal 
          destination={selectedDestination} 
          onClose={() => setSelectedDestination(null)} 
        />
      )}
    </section>
  );
};