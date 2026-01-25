
import React from 'react';
import { SITE_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 text-white py-24 md:py-32 px-8 border-t-[16px] border-bi-yellow">
      <div className="max-w-[1400px] mx-auto flex flex-col items-center text-center gap-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full max-w-6xl">
          <div className="bg-white/5 p-12 rounded-[48px] border-4 border-bi-yellow/30 flex flex-col items-center justify-center gap-6">
            <h4 className="text-bi-yellow text-xl font-black uppercase tracking-[0.4em] mb-2">RING OSS</h4>
            <div className="flex flex-col gap-6">
              <a href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`} className="text-4xl md:text-6xl font-black hover:text-bi-yellow transition-colors tracking-tighter whitespace-nowrap">
                {SITE_INFO.phone}
              </a>
              <a href={`tel:${SITE_INFO.phone2.replace(/\s+/g, '')}`} className="text-4xl md:text-6xl font-black hover:text-bi-yellow transition-colors tracking-tighter whitespace-nowrap">
                {SITE_INFO.phone2}
              </a>
            </div>
          </div>
          
          <div className="bg-white/5 p-12 rounded-[48px] border-4 border-bi-yellow/30 text-center flex flex-col justify-center">
            <h4 className="text-bi-yellow text-xl font-black uppercase tracking-[0.4em] mb-8">BESÖK OSS</h4>
            <p className="text-3xl md:text-4xl font-black mb-6 uppercase tracking-tight">
              {SITE_INFO.address}
            </p>
            <p className="text-xl md:text-2xl text-stone-400 font-bold leading-relaxed">
              Östra industriområdet, Svedala. <br/>
              {SITE_INFO.openingNote}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
