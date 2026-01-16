'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/app/components/ui/Button';

interface HeroProps {
  onSearchChange: (query: string) => void;
}

export const Hero = ({ onSearchChange }: HeroProps) => {
  const [text, setText] = useState('');
  const phrases = ["Find the best Beaches...", "Climb the highest Mountains...", "Explore Historical Cities..."];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Typing Animation Logic
  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentPhrase.substring(0, text.length + 1));
        if (text === currentPhrase) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setText(currentPhrase.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, phraseIndex]);

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Stylistic Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80')" }}
      >
        <div className="absolute inset-0 bg-slate-900/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto w-full">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg leading-tight">
          {text}
          <span className="animate-pulse text-brand-500">|</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-slate-200 font-light drop-shadow-md">
          Discover the world's most breathtaking locations.
        </p>
        
        {/* Connected Search Input */}
        <div className="mt-8 bg-white p-2 rounded-full flex max-w-lg mx-auto shadow-2xl">
          <input 
            type="text" 
            placeholder="Search destinations (e.g. Paris, Bali)..." 
            className="w-full px-6 py-3 rounded-full text-slate-800 outline-none"
            onChange={(e) => onSearchChange(e.target.value)} 
          />
          <button className="bg-brand-500 text-white px-6 py-3 rounded-full font-bold hover:bg-brand-600 transition shadow-md">
            Search
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Button>Explore Now</Button>
          <Button variant="outline" className="text-white border-white hover:bg-white hover:text-slate-900">Watch Video</Button>
        </div>
      </div>
    </section>
  );
};