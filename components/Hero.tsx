import React from 'react';

interface HeroProps {
  title: string;
  image: string;
}

const Hero: React.FC<HeroProps> = ({ title, image }) => {
  const scrollToContent = () => {
    const mainSection = document.querySelector('main');
    if (mainSection) {
      mainSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative h-[65vh] md:h-[calc(100vh-24rem)] min-h-[500px] max-h-[900px] w-full overflow-hidden flex items-center bg-stone-950">
      <img 
        src={image} 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover scale-105" 
      />
      
      {/* Legibility Overlay */}
      <div className="absolute inset-0 bg-black/40 z-0" />
      
      <div className="relative z-10 px-6 sm:px-12 md:px-16 w-full max-w-[1440px] mx-auto">
        <div className="max-w-[900px]">
          <h1 
            className="font-black leading-[0.95] tracking-tighter text-white uppercase mb-10 md:mb-14 drop-shadow-2xl text-wrap-balance" 
            style={{ 
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(48px, 9vw, 96px)"
            }}
          >
            {title}
          </h1>
          
          <button 
            onClick={scrollToContent}
            className="group relative bg-bi-yellow text-stone-950 px-10 md:px-14 py-6 md:py-8 rounded-full text-2xl md:text-3xl font-black shadow-2xl hover:scale-105 active:scale-95 transition-all border-[4px] md:border-[6px] border-white flex items-center gap-4 uppercase min-h-[72px]"
          >
            Se utbudet 
            <svg className="w-8 h-8 md:w-10 md:h-10 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M19 14l-7 7-7-7m14-8l-7 7-7-7"/></svg>
          </button>
        </div>
      </div>
      
      <div className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 text-white flex-col items-center opacity-60">
        <p className="text-xs font-black uppercase tracking-[0.5em] mb-2">Scrolla</p>
        <div className="w-0.5 h-12 bg-gradient-to-b from-bi-yellow to-transparent mx-auto rounded-full"></div>
      </div>
    </div>
  );
};

export default Hero;