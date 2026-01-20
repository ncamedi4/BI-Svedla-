import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { SearchResult } from '../types';

const SiteSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (val.length < 2) {
      setResults([]);
      return;
    }

    const filtered = CATEGORIES.filter(c => 
      c.title.toLowerCase().includes(val.toLowerCase()) || 
      c.description.toLowerCase().includes(val.toLowerCase())
    ).map(c => ({
      title: c.title,
      excerpt: c.description,
      href: c.href
    }));

    setResults(filtered);
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <div className="relative group">
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          placeholder="Sök i sortimentet..."
          className="w-full bg-stone-50 border-[5px] border-stone-100 focus:border-bi-yellow focus:bg-white rounded-[32px] py-7 pl-16 pr-10 text-2xl text-stone-900 shadow-inner outline-none transition-all placeholder:text-stone-300 font-bold"
        />
        <svg className="absolute left-6 top-1/2 -translate-y-1/2 w-8 h-8 text-stone-400 group-focus-within:text-bi-yellow transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
      </div>

      {results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-5 bg-white border-[5px] border-bi-yellow rounded-[40px] shadow-[0_30px_60px_rgba(0,0,0,0.3)] z-40 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {results.map((res, i) => (
            <Link 
              key={i} 
              to={res.href} 
              onClick={() => { setQuery(''); setResults([]); }}
              className="block p-8 hover:bg-bi-yellow/10 transition-colors border-b-4 border-stone-50 last:border-0"
            >
              <h4 className="font-black text-3xl text-stone-950 uppercase tracking-tight mb-2">{res.title}</h4>
              <p className="text-xl text-stone-600 font-bold italic truncate">{res.excerpt}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SiteSearch;