import React from 'react';
import { SITE_INFO } from '../constants';

const StickyMobileCTA: React.FC = () => {
  return (
    <div className="sm:hidden fixed bottom-6 left-6 right-6 z-50">
      <div className="bg-white/95 backdrop-blur-md p-2 rounded-[24px] flex gap-2 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/20">
        <a 
          href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`}
          className="flex-1 bg-bi-yellow text-stone-950 font-black py-4 rounded-xl flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-transform border-2 border-stone-900 shadow-sm clickable-min-height"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          <span className="text-[10px] uppercase font-black tracking-tight">Ring Tommy</span>
        </a>
        <a 
          href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE_INFO.address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-stone-950 text-white font-black py-4 rounded-xl flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-transform border-2 border-stone-800 shadow-sm clickable-min-height"
        >
          <svg className="w-5 h-5 text-bi-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          <span className="text-[10px] uppercase font-black tracking-tight">Hitta hit</span>
        </a>
      </div>
    </div>
  );
};

export default StickyMobileCTA;