import React from 'react';
import Hero from '../components/Hero';
import Sidebar from '../components/Sidebar';
import RightRail from '../components/RightRail';
import SiteSearch from '../components/SiteSearch';
import { SITE_INFO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col bg-stone-50 min-h-screen overflow-x-hidden">
      <Hero 
        title="Bi & Biodlingstillbehör i Svedala"
        image="https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2Fheader.png?alt=media&token=aea113be-7c8e-4b0b-abf6-c3046e0eefa2"
      />

      <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row gap-10 xl:gap-14">
          
          {/* Left Column (Navigation) */}
          <div className="order-2 lg:order-1 lg:w-[280px] shrink-0">
            <Sidebar />
          </div>
          
          {/* Main Content Column */}
          <main className="order-1 lg:order-2 flex-grow min-w-0 space-y-16 md:space-y-20">
            
            {/* Header Content */}
            <section className="text-center lg:text-left space-y-6">
              <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black text-stone-950 uppercase tracking-tighter leading-[0.9] text-wrap-balance">
                Välkommen till butiken
              </h1>
              <div className="text-2xl sm:text-3xl font-black text-stone-600 uppercase tracking-tight space-y-2">
                <p>{SITE_INFO.address}</p>
                <p className="text-stone-400 text-lg sm:text-xl italic lowercase font-bold">Mitt emot den höga mobilmasten.</p>
              </div>
            </section>

            {/* Sökmodul */}
            <section className="bg-white p-6 sm:p-10 rounded-[40px] shadow-xl border-4 border-stone-50">
              <SiteSearch />
            </section>

            {/* Öppet & Telefon */}
            <section className="bg-white p-10 md:p-16 rounded-[48px] border-[8px] border-bi-yellow shadow-2xl text-center space-y-8 md:space-y-12">
              <h2 className="text-xl font-black text-stone-400 uppercase tracking-[0.4em]">Öppettider</h2>
              <p className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black text-stone-950 leading-[1.0] uppercase tracking-tighter text-wrap-balance">
                Vi har öppet alla dagar <br className="hidden sm:block"/> enligt överenskommelse
              </p>
              <div className="pt-4">
                <a 
                  href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`} 
                  className="text-2xl sm:text-3xl md:text-4xl font-black text-bi-yellow bg-stone-950 px-8 sm:px-12 py-6 md:py-8 rounded-[28px] inline-flex items-center gap-4 sm:gap-6 border-[4px] md:border-[6px] border-white shadow-xl hover:scale-105 transition-transform active:scale-95 min-h-[80px]"
                >
                  <span className="text-white/30 text-xl sm:text-2xl hidden md:inline">Tommy</span>
                  {SITE_INFO.phone}
                </a>
              </div>
            </section>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              <div className="bg-red-50 p-8 rounded-[32px] border-2 border-red-100 text-center flex items-center justify-center shadow-md">
                <p className="text-xl md:text-2xl font-black text-red-950 uppercase leading-snug">
                  Ring säkrast kl. 8–10 samma dag.
                </p>
              </div>
              <div className="bg-stone-100 p-8 rounded-[32px] border-2 border-stone-200 text-center flex items-center justify-center shadow-md">
                <p className="text-xl md:text-2xl font-black text-stone-900 uppercase leading-snug">
                  Hämtning i Limhamn möjlig.
                </p>
              </div>
            </div>

            {/* Butiksbild */}
            <section className="space-y-8">
              <div className="overflow-hidden rounded-[40px] border-[8px] md:border-[12px] border-white shadow-2xl group">
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2Fbutik_stor.png?alt=media&token=fbbd1bcf-8bb7-400a-b8e7-21f675ef2c35" 
                  alt="Butiken" 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-1000"
                />
              </div>
            </section>

          </main>

          {/* Right Column (Utility/Ads) */}
          <div className="order-3 lg:w-[300px] xl:w-[320px] shrink-0">
            <RightRail />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;