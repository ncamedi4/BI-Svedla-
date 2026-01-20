import React, { useState } from 'react';
import { SITE_INFO } from '../constants';

const RightRail: React.FC = () => {
  const [isDealerExpanded, setIsDealerExpanded] = useState(false);

  return (
    <aside className="w-full lg:w-[300px] xl:w-[320px] shrink-0 space-y-8">
      {/* Dealer Card */}
      <div className="bg-white p-6 rounded-[32px] border-[3px] border-stone-50 shadow-xl">
        <h4 className="text-xs font-black text-stone-400 uppercase tracking-widest mb-4 border-b-2 border-bi-yellow pb-2">
          Återförsäljare
        </h4>
        <p className="text-xl font-black text-stone-950 leading-tight mb-3 uppercase">Joel Svensson</p>
        
        <div className="relative">
          <p className={`text-stone-600 font-bold text-base leading-snug italic transition-all ${!isDealerExpanded ? 'line-clamp-3' : ''}`}>
            Deras kataloger över biredskap finns för avhämtning i vår butik. Priserna i nyaste katalogen gäller. Frakttillägg tillkommer.
          </p>
          <button 
            onClick={() => setIsDealerExpanded(!isDealerExpanded)}
            className="text-bi-yellow hover:text-stone-900 font-black text-xs uppercase tracking-tight mt-3 underline cursor-pointer inline-block bg-stone-950 px-3 py-1.5 rounded-lg active:scale-95 transition-transform"
          >
            {isDealerExpanded ? 'Visa mindre' : 'Läs mer'}
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <img 
            src="https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2Fbi1.jpg.jpeg?alt=media&token=5d209514-7a11-40d1-b729-026c38754af8" 
            alt="Bikupor" 
            className="w-full h-40 object-cover rounded-[20px] shadow-md border border-stone-100"
          />
        </div>
      </div>

      {/* Bifor Teaser */}
      <div className="bg-stone-50 p-6 rounded-[32px] border-[3px] border-white shadow-lg text-center">
        <img 
          src="https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2Fbifor.png?alt=media&token=0c56bd99-a7c4-4128-9c98-318d1dfd48cb" 
          alt="Bifor Foder" 
          className="w-24 mx-auto mb-4"
        />
        <p className="text-lg font-black text-stone-950 uppercase leading-tight">
          Beställ bifor <br/> i god tid!
        </p>
      </div>

      {/* Maps Inline Short (No API Key required) */}
      <div className="bg-white p-6 rounded-[36px] border-[4px] border-bi-yellow shadow-xl">
        <h4 className="text-xs font-black text-stone-950 uppercase mb-4 text-center tracking-widest">Hitta Hit</h4>
        <div className="aspect-square rounded-[20px] overflow-hidden border-2 border-stone-100 shadow-inner mb-4">
          <iframe 
            src="https://www.google.com/maps?q=Smedgatan+1,+233+51+Svedala&output=embed"
            className="w-full h-full border-0 grayscale-[0.2]"
            allowFullScreen
            loading="lazy"
            title="Karta till BI Svedala"
          ></iframe>
        </div>
        <div className="text-center space-y-3">
          <p className="text-sm font-bold text-stone-700 leading-tight">
            {SITE_INFO.address}
          </p>
          <a 
            href="https://maps.app.goo.gl/6kHF48Ty37UMM1aR6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full bg-stone-950 text-white text-sm font-black py-3 rounded-xl hover:bg-stone-800 active:scale-95 transition-all uppercase tracking-tighter"
          >
            Öppna i Google Maps
          </a>
        </div>
      </div>

      <div className="text-center pt-4">
        <p className="text-xs font-black text-stone-300 uppercase tracking-widest italic">© BI SVEDALA {new Date().getFullYear()}</p>
      </div>
    </aside>
  );
};

export default RightRail;