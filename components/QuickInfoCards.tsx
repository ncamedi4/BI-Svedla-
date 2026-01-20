
import React from 'react';
import { SITE_INFO } from '../constants';

const QuickInfoCards: React.FC = () => {
  const cards = [
    {
      title: 'ADRESS',
      value: SITE_INFO.address,
      icon: (
        <svg className="w-12 h-12 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
      ),
      sub: 'Östra industriområdet i Svedala.'
    },
    {
      title: 'RING FÖRST',
      value: SITE_INFO.phone,
      icon: (
        <svg className="w-12 h-12 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
      ),
      sub: 'Bäst att ringa kl. 8–10 på förmiddagen.'
    },
    {
      title: 'BETALNING',
      value: 'SWISH / KONTANT',
      icon: (
        <svg className="w-12 h-12 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
      ),
      sub: 'Vi tar även emot vax för inbyte.'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {cards.map((card, idx) => (
        <div key={idx} className="bg-white p-10 rounded-3xl border-4 border-stone-200 shadow-xl flex flex-col items-center text-center gap-6">
          <div className="bg-bi-yellow p-6 rounded-full border-4 border-stone-900/10">
            {card.icon}
          </div>
          <div>
            <h4 className="text-xl font-black text-stone-400 uppercase tracking-[0.2em]">{card.title}</h4>
            <p className="text-3xl font-black text-stone-900 mt-4 leading-tight">{card.value}</p>
            <p className="text-xl text-stone-600 mt-6 font-bold leading-relaxed">{card.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickInfoCards;
