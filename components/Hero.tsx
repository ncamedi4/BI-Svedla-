
import React from 'react';

interface HeroProps {
  title: string;
  image: string;
}

const Hero: React.FC<HeroProps> = ({ title, image }) => {
  return (
    <div className="relative h-[28vh] md:h-[85vh] md:min-h-[750px] max-h-[1080px] w-full overflow-hidden flex items-end bg-stone-950 transition-all duration-700">
      <img 
        src={image} 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover object-[20%_center] md:object-[10%_center]" 
      />
      
      {/* Legibility Overlay - extra mjuk toning i botten för att lyfta texten */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/5 z-0" />
      
      <div className="relative z-10 px-6 sm:px-12 md:px-16 w-full max-w-[1440px] mx-auto pb-8 md:pb-24">
        <div className="max-w-[1100px]">
          <h1 
            className="font-black leading-[1.05] tracking-tight md:tracking-tighter text-white uppercase drop-shadow-2xl text-wrap-balance" 
            style={{ 
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(26px, 7vw, 96px)" 
            }}
          >
            {title}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Hero;
