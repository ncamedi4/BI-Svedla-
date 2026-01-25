
import React from 'react';
import { SITE_INFO } from '../constants';

const Topbar: React.FC = () => {
  return (
    <div className="bg-bi-yellow text-stone-900 py-3 md:py-4 px-4 md:px-6 border-b-4 border-stone-900/10">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-center items-center">
        <a href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 md:gap-4 text-[13px] sm:text-lg md:text-4xl font-black hover:scale-105 transition-transform tracking-tight md:tracking-tighter text-center">
          <svg className="w-5 h-5 md:w-10 md:h-10 shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
          </svg>
          <span className="uppercase whitespace-nowrap">Klicka för att ringa:</span> {SITE_INFO.phone}
        </a>
      </div>
    </div>
  );
};

export default Topbar;
