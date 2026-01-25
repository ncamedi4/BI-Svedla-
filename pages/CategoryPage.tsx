
import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import Sidebar from '../components/Sidebar';
import RightRail from '../components/RightRail';

const CategoryPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const category = CATEGORIES.find(c => c.id === id);

  if (!category) return <Navigate to="/" />;

  const isBifor = id === 'bifor';

  return (
    <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-8 md:py-20 bg-stone-50 min-h-screen">
      <div className="flex flex-col lg:flex-row gap-8 md:gap-10 xl:gap-14">
        
        {/* Left Sidebar */}
        <div className="order-2 lg:order-1 lg:w-[280px] shrink-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <main className="order-1 lg:order-2 flex-grow min-w-0 space-y-8 md:space-y-16">
          <div className="bg-white p-6 md:p-10 rounded-[28px] md:rounded-[40px] shadow-xl border-2 border-stone-50 text-center lg:text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 md:w-3 h-full bg-bi-yellow" />
            <h1 className="text-2xl md:text-5xl font-black text-stone-950 tracking-tight md:tracking-tighter uppercase leading-[1.1] md:leading-[1.0] mb-3 md:mb-4">
              {category.title}
            </h1>
            {category.intro && (
              <p className="text-lg md:text-2xl text-stone-700 font-bold leading-relaxed italic border-l-4 md:border-l-6 border-bi-yellow pl-4 md:pl-8 mt-3 md:mt-4">
                {category.intro}
              </p>
            )}
          </div>

          <div className="space-y-8 md:space-y-16">
            {category.groups?.map((group, idx) => (
              <div key={idx} className="bg-white rounded-[32px] md:rounded-[40px] overflow-hidden shadow-lg border-2 border-stone-50 flex flex-col hover:border-bi-yellow transition-colors duration-500">
                <div className="w-full bg-stone-50/30 flex items-center justify-center p-6 md:p-12 border-b-2 border-stone-50">
                  <img 
                    src={group.image} 
                    alt={group.title} 
                    className="max-w-full h-auto max-h-[300px] md:max-h-[400px] object-contain drop-shadow-xl" 
                  />
                </div>
                
                <div className="p-6 md:p-12 space-y-4 md:space-y-6">
                  <h3 className="text-2xl md:text-4xl font-black text-stone-950 uppercase tracking-tight">
                    {group.title}
                  </h3>
                  <p className="text-lg md:text-3xl font-bold text-stone-800 leading-relaxed">
                    {group.blurb}
                  </p>
                  
                  {group.cta && (
                    <div className="pt-4 md:pt-6">
                      <div className="bg-bi-yellow text-stone-950 px-6 py-4 md:px-8 md:py-5 rounded-[16px] md:rounded-[24px] border-2 md:border-[3px] border-stone-900 shadow-md inline-block w-full text-center font-black uppercase text-lg md:text-2xl tracking-tighter min-h-[56px] md:min-h-[72px] flex items-center justify-center transition-transform hover:scale-[1.01] active:scale-95">
                        {group.cta}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {isBifor && (
            <div className="bg-stone-950 text-white p-6 md:p-12 rounded-[32px] md:rounded-[40px] border-b-8 md:border-b-[10px] border-bi-yellow shadow-xl">
              <h2 className="text-xl md:text-3xl font-black text-bi-yellow uppercase tracking-[0.2em] mb-4">Viktigt om läkemedel</h2>
              <p className="text-lg md:text-2xl font-bold text-stone-300 leading-relaxed italic border-l-4 border-white/20 pl-4 md:pl-6">
                Apiguard & Apistan är numera receptfri veterinärmedicin och beställs via Apotek eller Djurapoteket.
              </p>
            </div>
          )}
        </main>

        {/* Right Rail */}
        <div className="order-3 lg:w-[300px] xl:w-[320px] shrink-0">
           <RightRail />
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
