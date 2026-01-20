import React from 'react';
import { SITE_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-white py-24 px-8 border-t-[12px] border-bi-yellow">
      <div className="max-w-[1400px] mx-auto flex flex-col items-center text-center gap-16">
        <div>
          <h3 className="text-4xl md:text-5xl font-black text-bi-yellow mb-8 tracking-tighter uppercase">BI & BIODLINGSTILLBEHÖR</h3>
          <p className="text-2xl font-bold leading-relaxed text-stone-400 max-w-4xl">
            Din lokala expert i Svedala. Vi finns här för att hjälpa dig med allt rörande din biodling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-5xl">
          <div className="bg-white/5 p-10 rounded-[40px] border-2 border-bi-yellow/20 flex flex-col items-center justify-center">
            <h4 className="text-bi-yellow text-lg font-black uppercase tracking-[0.3em] mb-6">RING OSS</h4>
            <a href={`tel:${SITE_INFO.phone}`} className="text-4xl md:text-5xl font-black hover:text-bi-yellow transition-colors tracking-tighter">
              {SITE_INFO.phone}
            </a>
          </div>
          
          <div className="bg-white/5 p-10 rounded-[40px] border-2 border-bi-yellow/20 text-center md:text-left">
            <h4 className="text-bi-yellow text-lg font-black uppercase tracking-[0.3em] mb-6 text-center md:text-left">BESÖK OSS</h4>
            <p className="text-3xl font-black mb-4 uppercase tracking-tight">
              {SITE_INFO.address}
            </p>
            <p className="text-xl text-stone-400 font-bold leading-relaxed">
              Östra industriområdet, Svedala. <br/>
              {SITE_INFO.openingNote}
            </p>
          </div>
        </div>
        
        <div className="pt-16 border-t-2 border-white/5 w-full text-stone-600 text-xl font-black uppercase tracking-widest">
          © {new Date().getFullYear()} BI SVEDALA
        </div>
      </div>
    </footer>
  );
};

export default Footer;