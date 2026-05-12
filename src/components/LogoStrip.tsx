import React from 'react';

export const LogoStrip = () => {
  return (
    <div className="w-full border-y border-white/5 bg-[#0a0a14] py-8 mt-12 mb-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-6">Trusted by fitness enthusiasts & experts</p>
        
        <div className="flex flex-wrap justify-between items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="text-xl font-bold font-serif italic tracking-tighter">GYMSHARK <span className="text-neon-pink">7</span></div>
          <div className="text-xl font-bold flex items-center gap-2">
            <div className="flex flex-wrap w-6 h-6 gap-0.5">
               {[...Array(9)].map((_, i) => <div key={i} className="w-[6px] h-[6px] bg-white rounded-full"></div>)}
            </div>
            fitbit
          </div>
          <div className="text-lg font-bold flex items-center gap-2"><span className="text-2xl bg-white text-black rounded px-1">N</span> NERD FITNESS</div>
          <div className="text-xl font-bold tracking-tight border-l-4 border-white pl-2">MYPROTEIN</div>
          <div className="relative">
             {/* Simple nike-like swoosh using svg */}
             <svg width="60" height="20" viewBox="0 0 100 30" fill="white"><path d="M20,25 C40,30 70,25 90,5 C70,15 40,20 20,25 Z M5,15 C10,20 15,22 20,25 C15,22 10,18 5,15 Z" /></svg>
          </div>
          <div className="text-xl font-bold tracking-wider italic flex items-center gap-1">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M10 6l8 6-8 6"/></svg>
            BOWFLEX
          </div>
        </div>
      </div>
    </div>
  );
};
