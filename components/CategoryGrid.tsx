
import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const CategoryGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {CATEGORIES.map((cat) => (
        <Link 
          key={cat.id} 
          to={cat.href}
          className="group relative h-80 rounded-3xl overflow-hidden shadow-xl border-4 border-transparent hover:border-amber-500 transition-all"
        >
          <img 
            src={cat.image} 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-transparent" />
          <div className="absolute bottom-0 left-0 p-10 w-full">
            <h3 className="text-4xl font-black text-white mb-4 tracking-tight">{cat.title}</h3>
            <p className="text-xl text-stone-200 font-bold leading-snug">
              {cat.description}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-amber-400 font-black text-xl uppercase tracking-widest">
              Läs mer 
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M9 5l7 7-7 7"/></svg>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default CategoryGrid;
