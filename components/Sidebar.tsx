import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <aside className="w-full">
      <div className="lg:sticky lg:top-48 space-y-8">
        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="lg:hidden w-full flex items-center justify-between px-8 py-5 bg-stone-900 text-white rounded-2xl font-black uppercase tracking-widest text-lg shadow-xl"
        >
          <span>Produktsortiment</span>
          <svg 
            className={`w-6 h-6 transition-transform duration-300 ${!isCollapsed ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"/>
          </svg>
        </button>

        {/* Desktop Menu */}
        <div className={`lg:block ${isCollapsed ? 'hidden' : 'block animate-in fade-in slide-in-from-top-4'}`}>
          <h2 className="hidden lg:block text-2xl md:text-3xl font-black mb-6 uppercase tracking-[0.2em] text-stone-950 font-sans">
            Kategorier
          </h2>
          <nav className="flex flex-col gap-3">
            {CATEGORIES.map((cat) => {
              const isActive = location.pathname === cat.href;
              return (
                <Link
                  key={cat.id}
                  to={cat.href}
                  onClick={() => setIsCollapsed(true)}
                  className={`px-6 py-5 text-xl md:text-2xl font-black rounded-xl border-2 transition-all duration-200 uppercase tracking-tight flex items-center justify-between ${
                    isActive
                      ? 'bg-bi-yellow border-stone-900 text-stone-950 shadow-md translate-x-1'
                      : 'bg-white border-stone-100 text-stone-600 hover:border-bi-yellow hover:text-stone-950 hover:bg-stone-50'
                  }`}
                >
                  {cat.title}
                  {isActive && <div className="w-2 h-2 bg-stone-950 rounded-full" />}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;