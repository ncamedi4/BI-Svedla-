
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

        {/* Corporate Information Section */}
        <div className="mt-12 pt-16 border-t border-white/10 w-full flex flex-col items-center gap-8">
          <div className="space-y-2">
            <h5 className="text-stone-400 text-sm font-black uppercase tracking-[0.3em]">Företagsinformation</h5>
            <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-x-6 gap-y-2 text-stone-500 font-bold uppercase text-xs md:text-sm tracking-widest">
              <span>Org.nr: 556362-8923</span>
              <span className="hidden md:inline text-white/10">•</span>
              <span>Svedala Skåne, Sverige</span>
              <span className="hidden md:inline text-white/10">•</span>
              <span>Innehar F-skattsedel</span>
            </div>
          </div>

          <div className="flex flex-col gap-4 items-center">
            <p className="text-stone-600 text-[11px] md:text-xs font-black uppercase tracking-[0.2em]">
              &copy; 2026 Bi & Biodlingstillbehör i Svedala . Alla rättigheter förbehållna.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => alert('Vår integritetspolicy uppdateras. Kontakta oss för information om hur vi hanterar dina personuppgifter.')}
                className="text-stone-600 hover:text-bi-yellow text-[10px] font-black uppercase tracking-widest underline underline-offset-4 decoration-stone-800 transition-colors"
              >
                Integritetspolicy (GDPR)
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
