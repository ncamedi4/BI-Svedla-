
import React, { useState, useEffect } from 'react';

const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('bi-svedala-cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('bi-svedala-cookie-consent', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-24 sm:bottom-8 left-4 right-4 md:left-auto md:right-8 md:max-w-md z-[100] animate-in fade-in slide-in-from-bottom-8 duration-500">
      <div className="bg-stone-900/95 backdrop-blur-xl border border-white/10 p-6 rounded-[32px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] flex flex-col gap-6">
        <div className="flex items-start gap-4">
          <div className="bg-bi-yellow p-2 rounded-lg shrink-0">
            <svg className="w-5 h-5 text-stone-950" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="space-y-2">
            <h3 className="text-white font-black uppercase tracking-widest text-sm">Cookies & Integritet</h3>
            <p className="text-stone-400 text-xs md:text-sm font-bold leading-relaxed">
              Vi använder cookies för att förbättra din upplevelse. Genom att fortsätta godkänner du vår hantering av data enligt GDPR.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleAccept}
            className="flex-1 bg-bi-yellow text-stone-950 font-black py-3 rounded-xl text-xs uppercase tracking-widest transition-transform active:scale-95 shadow-lg"
          >
            Acceptera
          </button>
          <button
            onClick={() => alert('Biodlingstillbehör i Svedala (FRISAB) sparar inga personuppgifter via denna katalog annat än vad som krävs för sidans grundläggande funktion.')}
            className="px-4 py-3 text-stone-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest"
          >
            Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
