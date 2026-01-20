import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);

  return (
    <aside className="w-full lg:w-[280px] shrink-0">
      <div className="lg:sticky lg:top-40 space-y-6">
        {/* Mobile Toggle Button */}
        <button 
          onClick={toggleSidebar}
          className="lg:hidden w-full flex items-center justify-between px-6 py-5 bg-stone-900 text-white rounded-[24px] font-black uppercase tracking-widest text-xl mb-4 shadow-lg active:scale-95 transition-transform clickable-min-height"
        >
          <span>Produktsortiment</span>
          <svg 
            className={`w-8 h-8 transition-transform duration-300 ${!isCollapsed ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"/>
          </svg>
        </button>

        {/* Navigation Menu */}
        <div className={`lg:block ${isCollapsed ? 'hidden' : 'block animate-in fade-in slide-in-from-top-4 duration-300'}`}>
          <h2 className="hidden lg:block text-xs font-black mb-6 uppercase tracking-[0.3em] text-stone-400 border-b-2 border-stone-100 pb-3">
            Kategorier
          </h2>
          <nav className="grid grid-cols-2 lg:grid-cols-1 gap-3 md:gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={cat.href}
                onClick={() => setIsCollapsed(true)}
                className={`px-5 py-4 text-xl font-black rounded-xl border-[2px] transition-all duration-300 text-center uppercase tracking-tighter flex items-center justify-center leading-tight shadow-sm min-h-[64px] ${
                  location.pathname === cat.href
                    ? 'bg-bi-yellow border-stone-900 text-stone-900 shadow-md scale-[1.02]'
                    : 'bg-white border-stone-100 text-stone-500 hover:border-bi-yellow hover:text-stone-950 hover:bg-stone-50'
                }`}
              >
                {cat.title}
              </Link>
            ))}
          </nav>
          
          <div className="mt-10 p-8 bg-stone-950 text-white rounded-[32px] shadow-xl flex flex-col items-center text-center border-t-[8px] border-bi-yellow">
            <h3 className="text-xl font-black mb-3 text-bi-yellow uppercase tracking-tight">Hjälp?</h3>
            <p className="text-base font-bold mb-6 text-stone-400 leading-snug">Ring Tommy för rådgivning.</p>
            <a href="tel:0708955030" className="w-full bg-bi-yellow text-stone-950 py-4 rounded-xl font-black text-xl shadow-lg hover:scale-105 transition-transform border-[3px] border-white uppercase flex items-center justify-center min-h-[56px]">
              0708-95 50 30
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;