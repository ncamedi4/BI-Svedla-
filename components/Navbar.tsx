
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close menu when location changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className="bg-white border-b border-stone-100 sticky top-0 z-50 transition-shadow duration-300">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-20 md:h-28 flex items-center justify-between">
        {/* Logo - Now visible on both mobile and desktop */}
        <Link to="/" className="flex items-center group">
          <span className="font-black text-2xl md:text-4xl tracking-tighter text-stone-950 uppercase group-hover:text-bi-yellow transition-colors duration-300">
            BI SVEDALA
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-4">
          {!isHome && (
            <Link
              to="/"
              className="px-8 py-3 text-sm font-black rounded-full border-2 border-stone-100 transition-all text-stone-600 hover:bg-bi-yellow hover:border-stone-900 hover:text-stone-950"
            >
              TILL STARTSIDAN
            </Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Stäng meny" : "Öppna meny"}
          className="lg:hidden p-3 text-stone-950 bg-bi-yellow rounded-xl active:scale-95 transition-all duration-300 z-[60]"
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center gap-1.5 relative">
            <span className={`block w-full h-1 bg-stone-950 rounded-full transition-all duration-300 origin-center ${isOpen ? 'rotate-45 absolute' : ''}`} />
            <span className={`block w-full h-1 bg-stone-950 rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-full h-1 bg-stone-950 rounded-full transition-all duration-300 origin-center ${isOpen ? '-rotate-45 absolute' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`lg:hidden fixed inset-0 bg-stone-950/40 backdrop-blur-sm z-50 transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Menu Content (Slide-in) */}
      <div 
        className={`lg:hidden fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-stone-950 z-[55] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.32,0,0.67,0)] overflow-hidden flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="h-20 flex items-center px-8 border-b border-white/10 shrink-0">
          <span className="text-white font-black text-xl tracking-[0.2em] uppercase">Meny</span>
        </div>

        <div className="flex-grow overflow-y-auto p-8 pt-6">
          <div className="space-y-12">
            {/* Action Section */}
            {!isHome && (
              <div className="space-y-6">
                <p className="text-stone-400 text-2xl font-black uppercase tracking-[0.2em] ml-2">Snabbval</p>
                <Link
                  to="/"
                  className="block px-6 py-5 text-lg font-black rounded-2xl bg-bi-yellow text-stone-950 text-center uppercase tracking-tight active:scale-[0.98] transition-transform shadow-lg"
                >
                  Startsidan
                </Link>
              </div>
            )}

            {/* Sortiment Hierarchy */}
            <div className="space-y-6">
              <div className="flex items-center justify-between ml-2">
                <p className="text-stone-400 text-2xl font-black uppercase tracking-[0.2em]">Sortiment</p>
                <div className="h-[2px] flex-grow bg-white/20 ml-6 rounded-full"></div>
              </div>
              
              <div className="flex flex-col gap-2.5">
                {CATEGORIES.map((link, index) => {
                  const isActive = location.pathname === link.href;
                  return (
                    <Link
                      key={link.id}
                      to={link.href}
                      className={`relative group px-6 py-5 rounded-2xl text-left uppercase tracking-tight transition-all duration-300 flex items-center gap-4 ${
                        isActive
                          ? 'bg-white text-stone-950 shadow-xl scale-[1.02]'
                          : 'bg-white/5 text-stone-300 active:bg-white/10 hover:bg-white/10'
                      }`}
                    >
                      <span className={`text-[11px] font-black w-6 shrink-0 ${isActive ? 'text-bi-yellow' : 'text-stone-500'}`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-lg font-black flex-grow">
                        {link.title}
                      </span>
                      {isActive && (
                        <div className="w-2.5 h-2.5 bg-bi-yellow rounded-full shadow-[0_0_12px_rgba(255,206,0,1)]" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Contact Quick Info */}
            <div className="pt-4 border-t border-white/10">
              <div className="bg-white/5 p-6 rounded-2xl space-y-4">
                <p className="text-xs font-black text-stone-400 uppercase tracking-[0.3em]">Kontakt</p>
                <div className="space-y-2">
                  <a href="tel:0708955030" className="block text-white font-bold text-xl hover:text-bi-yellow transition-colors">0708-95 50 30</a>
                  <p className="text-stone-400 text-sm">Smedgatan 1, Svedala</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 border-t border-white/10 shrink-0 text-center">
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
