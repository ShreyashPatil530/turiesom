'use client';
import { useState } from 'react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#');

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavClick = (href: string) => {
    setActiveLink(href);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 to-slate-800 shadow-xl border-b-2 border-brand-500">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="text-3xl font-bold text-white flex items-center gap-2 hover:text-brand-400 transition duration-300 flex-shrink-0">
          <span className="text-4xl">🌍</span> 
          <span className="hidden sm:inline">Turiesom</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-2 font-semibold text-slate-100 items-center">
          <a 
            href="#" 
            onClick={() => handleNavClick('#')}
            className={`px-4 py-2 rounded-lg transition duration-300 ${
              activeLink === '#' ? 'bg-brand-500 text-white' : 'hover:text-brand-400 hover:bg-slate-700'
            }`}
          >
            Home
          </a>
          <a 
            href="#destinations" 
            onClick={() => handleNavClick('#destinations')}
            className={`px-4 py-2 rounded-lg transition duration-300 ${
              activeLink === '#destinations' ? 'bg-brand-500 text-white' : 'hover:text-brand-400 hover:bg-slate-700'
            }`}
          >
            Destinations
          </a>
          <a 
            href="#gallery" 
            onClick={() => handleNavClick('#gallery')}
            className={`px-4 py-2 rounded-lg transition duration-300 ${
              activeLink === '#gallery' ? 'bg-brand-500 text-white' : 'hover:text-brand-400 hover:bg-slate-700'
            }`}
          >
            Gallery
          </a>
          <a 
            href="#blogs" 
            onClick={() => handleNavClick('#blogs')}
            className={`px-4 py-2 rounded-lg transition duration-300 ${
              activeLink === '#blogs' ? 'bg-brand-500 text-white' : 'hover:text-brand-400 hover:bg-slate-700'
            }`}
          >
            Blogs
          </a>
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex gap-3 flex-shrink-0">
          <button className="text-slate-100 font-semibold hover:text-brand-400 px-4 py-2 rounded-lg hover:bg-slate-700 transition duration-300">
            Login
          </button>
          <button className="bg-gradient-to-r from-brand-500 to-brand-600 text-white px-6 py-2 rounded-full text-sm font-bold hover:from-brand-600 hover:to-brand-700 transition shadow-lg hover:shadow-xl transform hover:scale-105">
            Sign Up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMenu} 
          className="md:hidden text-white text-3xl focus:outline-none hover:text-brand-400 transition flex-shrink-0"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-slate-800 border-t border-brand-500 py-4 px-6 shadow-xl animate-in fade-in slide-in-from-top-2">
          <div className="flex flex-col gap-3 font-semibold text-slate-100">
            <a 
              href="#" 
              onClick={() => handleNavClick('#')}
              className="block px-4 py-2 rounded-lg hover:text-brand-400 hover:bg-slate-700 transition duration-300"
            >
              🏠 Home
            </a>
            <a 
              href="#destinations" 
              onClick={() => handleNavClick('#destinations')}
              className="block px-4 py-2 rounded-lg hover:text-brand-400 hover:bg-slate-700 transition duration-300"
            >
              🗺️ Destinations
            </a>
            <a 
              href="#gallery" 
              onClick={() => handleNavClick('#gallery')}
              className="block px-4 py-2 rounded-lg hover:text-brand-400 hover:bg-slate-700 transition duration-300"
            >
              🖼️ Gallery
            </a>
            <a 
              href="#blogs" 
              onClick={() => handleNavClick('#blogs')}
              className="block px-4 py-2 rounded-lg hover:text-brand-400 hover:bg-slate-700 transition duration-300"
            >
              📝 Blogs
            </a>
            <hr className="border-slate-600 my-2" />
            <button className="text-left text-slate-100 hover:text-brand-400 px-4 py-2 rounded-lg hover:bg-slate-700 transition duration-300 font-semibold">
              Login
            </button>
            <button className="bg-gradient-to-r from-brand-500 to-brand-600 text-white px-5 py-2 rounded-full text-sm font-bold text-center hover:from-brand-600 hover:to-brand-700 transition">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};