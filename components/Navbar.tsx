import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="bg-white border-b-[12px] border-stone-50 sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-8 h-32 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-6">
          <div className="bg-bi-yellow p-5 rounded-[28px] border-[5px] border-stone-900 shadow-lg">
            <svg className="w-14 h-14 text-stone-900" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z" />
            </svg>
          </div>
          <span className="font-black text-5xl md:text-6xl tracking-tighter text-stone-900 uppercase">BI SVEDALA</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6">
          <Link
            to="/"
            className={`px-12 py-6 text-4xl font-black rounded-3xl border-4 transition-all ${
              location.pathname === '/' ? 'bg-bi-yellow border-bi-yellow text-stone-900 shadow-2xl scale-105' : 'text-stone-700 hover:bg-stone-50 border-transparent'
            }`}
          >
            HEM
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-6 text-stone-900 border-4 border-bi-yellow rounded-[24px] bg-bi-yellow/10 active:scale-95 transition-transform"
        >
          <span className="text-3xl font-black mr-3 uppercase">MENY</span>
          <svg className="w-14 h-14 inline-block align-middle" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}/></svg>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b-[16px] border-bi-yellow shadow-2xl z-50 p-10 space-y-6">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className={`block px-10 py-10 text-4xl font-black rounded-[36px] border-[5px] text-center uppercase tracking-tight ${
              location.pathname === '/' ? 'bg-bi-yellow border-stone-900 text-stone-900 shadow-xl' : 'bg-stone-50 border-stone-200 text-stone-800'
            }`}
          >
            HEM
          </Link>
          {CATEGORIES.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setIsOpen(false)}
              className={`block px-10 py-10 text-4xl font-black rounded-[36px] border-[5px] text-center uppercase tracking-tight ${
                location.pathname === link.href
                  ? 'bg-bi-yellow border-stone-900 text-stone-900 shadow-xl'
                  : 'bg-stone-100 border-stone-200 text-stone-800'
              }`}
            >
              {link.title}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;