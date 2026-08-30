import React from 'react';
import Hero from '../components/Hero';
import Sidebar from '../components/Sidebar';
import RightRail from '../components/RightRail';
import { SITE_INFO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col bg-[#fcfcfb] min-h-screen">
      <Hero 
        title="Biodlingstillbehör i Svedala"
        image="https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2Fheader.png?alt=media&token=aea113be-7c8e-4b0b-abf6-c3046e0eefa2"
      />

      <div className="max-w-[1440px] mx-auto w-full px-6 md:px-12 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16">
          
          {/* Navigation Column */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            <Sidebar />
          </div>
          
          {/* Main Content Column */}
          <main className="lg:col-span-6 order-1 lg:order-2 space-y-16 md:space-y-24">
            
            {/* Välkommen Header */}
            <header className="space-y-6">
              <h1 className="text-5xl md:text-7xl xl:text-8xl font-black text-stone-950 uppercase tracking-tighter leading-tight text-wrap-balance">
                Välkommen
              </h1>
              <div className="space-y-4">
                <span className="inline-block bg-bi-yellow text-stone-950 px-6 py-2 text-xl md:text-2xl font-black tracking-tight rounded-sm shadow-sm">
                  {SITE_INFO.address}
                </span>
                <p className="text-stone-950 text-2xl md:text-4xl font-black uppercase tracking-tight">
                  Mitt emot den höga mobilmasten.
                </p>
              </div>
            </header>

            {/* Öppet & Telefon Section */}
            <section className="bg-white rounded-[40px] border border-stone-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-8 md:p-16 text-center space-y-10">
              <div className="space-y-4">
                <p className="text-3xl md:text-5xl font-black text-stone-950 leading-tight uppercase tracking-tight">
                  Öppet alla dagar <br className="hidden sm:block"/> enligt överenskommelse
                </p>
              </div>
              
              <div className="flex flex-col gap-4 max-w-md mx-auto">
                <a 
                  href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`} 
                  className="group bg-stone-950 text-bi-yellow text-2xl md:text-3xl font-black py-6 rounded-2xl flex items-center justify-center gap-4 transition-all hover:bg-stone-800 active:scale-[0.98]"
                >
                  <svg className="w-8 h-8 transition-transform group-hover:rotate-12" fill="currentColor" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                  {SITE_INFO.phone}
                </a>
                <a 
                  href={`tel:${SITE_INFO.phone2.replace(/\s+/g, '')}`} 
                  className="bg-stone-100 text-stone-900 text-xl md:text-2xl font-bold py-5 rounded-2xl flex items-center justify-center transition-all hover:bg-stone-200"
                >
                  {SITE_INFO.phone2}
                </a>
              </div>
              
              <div className="bg-bi-yellow text-stone-950 p-6 rounded-2xl font-bold text-lg md:text-xl border border-stone-950 shadow-sm">
                Säkrast att ringa kl. 8–10 samma dag ni vill komma.
              </div>
            </section>

            {/* Grid med Rabatter och Kampanjer */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 1. Rabatter */}
              <div className="bg-bi-yellow p-6 rounded-[32px] border border-stone-950 shadow-sm flex flex-col items-center text-center gap-3 justify-between">
                <div className="flex flex-col items-center gap-3 w-full">
                  <div className="w-10 h-10 bg-stone-950 text-bi-yellow rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                  </div>
                  <div className="w-full space-y-2.5">
                    <h3 className="text-stone-950 text-xl md:text-2xl font-black uppercase tracking-[0.15em] font-sans">
                      Rabatter
                    </h3>
                    <div className="bg-white/70 py-2 px-3 rounded-lg border border-stone-950/10 shadow-xs">
                      <p className="text-sm md:text-base font-black text-stone-950 leading-snug font-sans">
                        Köp för minst 2 000 kr och få 8 % rabatt på våra priser.
                      </p>
                    </div>
                    <div className="pt-2.5 border-t border-stone-950/20 space-y-1">
                      <p className="text-sm md:text-base font-bold text-stone-950">
                        Gäller varor som finns i lagret i butiken.
                      </p>
                      <p className="text-xs md:text-sm font-semibold text-stone-900">
                        Gäller ej glasburkar, bifor och varor med redan nedsatt pris.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Aktuella extrapriser och kampanjer */}
              <div className="bg-bi-yellow p-6 rounded-[32px] border border-stone-950 shadow-sm flex flex-col items-center text-center gap-3 justify-between">
                <div className="flex flex-col items-center gap-3 w-full">
                  <div className="w-10 h-10 bg-stone-950 text-bi-yellow rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <div className="w-full space-y-2">
                    <h3 className="text-stone-950 text-xl md:text-2xl font-black uppercase tracking-[0.1em] font-sans">
                      Aktuella extrapriser och kampanjer
                    </h3>
                    <div className="pt-2 border-t border-stone-950/20 space-y-1.5 text-left">
                      <div className="bg-white/70 py-1.5 px-2.5 rounded-lg flex items-center justify-between gap-2 border border-stone-950/10">
                        <div className="flex flex-col">
                          <span className="text-xs md:text-sm font-black text-stone-900 uppercase tracking-wide">
                            Vid köp av minst 10 st.
                          </span>
                          <span className="text-xs md:text-sm font-bold text-stone-950">24-pack 500g glasburk m. plåtlock</span>
                        </div>
                        <span className="text-xs md:text-sm font-black text-stone-950 shrink-0">170:- <span className="text-[11px] font-bold text-stone-800">/24-pack</span></span>
                      </div>
                      <div className="bg-white/70 py-1.5 px-2.5 rounded-lg flex items-center justify-between gap-2 border border-stone-950/10">
                        <span className="text-xs md:text-sm font-bold text-stone-950">Flexi skattlåda LN premium</span>
                        <span className="text-xs md:text-sm font-black text-stone-950 shrink-0">495:-</span>
                      </div>
                      <div className="bg-white/70 py-1.5 px-2.5 rounded-lg flex items-center justify-between gap-2 border border-stone-950/10">
                        <span className="text-xs md:text-sm font-bold text-stone-950">Biodlare byxor vita</span>
                        <span className="text-xs md:text-sm font-black text-stone-950 shrink-0">75:- <span className="text-[11px] font-bold text-stone-800">/paret</span></span>
                      </div>
                    </div>
                    <p className="text-[11px] md:text-xs font-bold text-stone-900 italic pt-0.5">
                      Alla extrapriser gäller så länge lagret räcker
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid med Infobrickor */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-bi-yellow p-8 rounded-[32px] border border-stone-950 shadow-sm flex flex-col items-center text-center gap-4">
                <div className="w-12 h-12 bg-stone-950 text-bi-yellow rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                </div>
                <div>
                  <h3 className="text-stone-950 text-2xl md:text-3xl font-black uppercase tracking-[0.2em] mb-2 font-sans">Betalning</h3>
                  <p className="text-xl md:text-2xl font-black text-stone-950 uppercase leading-tight font-sans">
                    Kontanter & Swish
                  </p>
                </div>
              </div>

              <div className="bg-bi-yellow p-8 rounded-[32px] border border-stone-950 shadow-sm flex flex-col items-center text-center gap-4">
                <div className="w-12 h-12 bg-stone-950 text-bi-yellow rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <div>
                  <h3 className="text-stone-950 text-2xl md:text-3xl font-black uppercase tracking-[0.2em] mb-2 font-sans">Hämtning</h3>
                  <p className="text-xl md:text-2xl font-black text-stone-950 uppercase leading-tight font-sans">
                    Limhamn möjlig
                  </p>
                </div>
              </div>
            </div>

            {/* Butiksbild Section */}
            <section className="space-y-6">
              <div className="overflow-hidden rounded-[40px] shadow-2xl border-[12px] border-white ring-1 ring-stone-100">
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2Fbutik_stor.png?alt=media&token=fbbd1bcf-8bb7-400a-b8e7-21f675ef2c35" 
                  alt="Butiken i Svedala" 
                  className="w-full h-auto"
                />
              </div>
            </section>

          </main>

          {/* Right Rail Column */}
          <div className="lg:col-span-3 order-3">
            <RightRail />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;