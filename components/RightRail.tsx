
import React from 'react';
import { SITE_INFO } from '../constants';

const RightRail: React.FC = () => {
  return (
    <aside className="w-full space-y-8">
      {/* Dealer Card */}
      <div className="bg-white p-8 rounded-[32px] border border-stone-100 shadow-sm space-y-6">
        <h4 className="text-lg md:text-xl font-black text-stone-950 uppercase tracking-[0.2em] font-sans">
          Återförsäljare
        </h4>
        <div className="space-y-6">
          <p className="text-2xl md:text-4xl font-black text-stone-950 leading-tight uppercase tracking-tighter">
            Joel Svensson
          </p>
          <div className="text-stone-700 font-bold text-lg md:text-xl leading-relaxed italic transition-all space-y-3">
            <p>Katalogen finns i butiken.</p>
            <p>Priserna i nyaste katalogen gäller.</p>
            <p className="text-red-600 font-black uppercase">Vi skickar ej kataloger.</p>
            <p>Frakttillägg tillkommer.</p>
            <p>Vissa avvikelser kan förekomma.</p>
          </div>
        </div>

        <div className="pt-4">
          <img 
            src="https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2Fbi1.jpg.jpeg?alt=media&token=5d209514-7a11-40d1-b729-026c38754af8" 
            alt="Bikupor" 
            className="w-full h-40 object-cover rounded-2xl transition-all duration-700"
          />
        </div>
      </div>

      {/* Maps Card */}
      <div className="bg-white p-8 rounded-[32px] border border-stone-100 shadow-sm space-y-6">
        <h4 className="text-2xl md:text-3xl font-black text-stone-950 uppercase tracking-[0.2em] font-sans">Hitta Hit</h4>
        <div className="aspect-square rounded-2xl overflow-hidden border border-stone-100 shadow-inner">
          <iframe 
            src="https://www.google.com/maps?q=Smedgatan+1,+233+51+Svedala&output=embed"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            title="Karta"
          ></iframe>
        </div>
        <div className="space-y-4">
          <p className="text-lg font-bold text-stone-800 leading-tight">
            {SITE_INFO.address}
          </p>
          <a 
            href="https://maps.app.goo.gl/6kHF48Ty37UMM1aR6"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center w-full bg-stone-950 text-white text-sm font-black py-5 rounded-xl transition-all hover:bg-stone-800 uppercase tracking-widest"
          >
            Öppna Karta
          </a>
        </div>
      </div>
    </aside>
  );
};

export default RightRail;
