import { motion } from 'motion/react';
import { ArrowRight, Play, Activity, Flame, ArrowUp } from 'lucide-react';
import React from 'react';

export const Hero = () => {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-8 pt-12 pb-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-8 min-h-[85vh]">
      
      {/* Background Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-neon-pink/10 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Left Content */}
      <div className="flex-1 z-10 flex flex-col items-start pt-10 lg:pt-0">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-surface/50 border border-white/5 backdrop-blur-md rounded-full px-3 py-1.5 mb-6"
        >
          <span className="bg-gradient-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">New</span>
          <span className="text-sm text-gray-300">AI-Powered Fitness Coaching</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-[80px] font-bold leading-[1.1] tracking-tight mb-6"
        >
          Your fitness <br/> journey, <br/>
          <span className="text-gradient">reimagined.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-gray-400 max-w-lg mb-10 leading-relaxed"
        >
          Smart workouts, personalized plans, and real-time progress tracking — all in one place.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-12 w-full sm:w-auto"
        >
          <button className="w-full sm:w-auto bg-gradient-primary text-white font-medium px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-all hover-glow group">
            Start Free Trial
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="w-full sm:w-auto flex items-center justify-center gap-3 text-white font-medium hover:text-gray-300 transition-colors">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm">
              <Play className="w-4 h-4 fill-white translate-x-0.5" />
            </div>
            Watch Demo
          </button>
        </motion.div>

        {/* Social Proof */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center gap-4"
        >
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <img 
                key={i} 
                src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                alt="User" 
                className="w-10 h-10 rounded-full border-2 border-deep-bg"
              />
            ))}
            <div className="w-10 h-10 rounded-full border-2 border-deep-bg bg-surface flex items-center justify-center text-xs font-semibold">
              +2K
            </div>
          </div>
          <div className="text-sm text-gray-400">
            Join <span className="text-white font-medium">10,000+</span> happy users<br/>
            achieving their goals
          </div>
        </motion.div>
      </div>

      {/* Right Content / Hero Graphics */}
      <div className="flex-1 w-full relative min-h-[500px] lg:min-h-[700px] flex items-center justify-center lg:justify-end z-10">
        
        {/* Main Model Image / Placeholder area */}
        <div className="relative w-full max-w-[500px] h-full flex justify-end items-end pr-10">
             {/* Using a high-quality unsplash image for fitness model */}
             <img 
               src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=2670&auto=format&fit=crop" 
               alt="Fitness Model" 
               className="object-cover rounded-[40px] w-[90%] h-[600px] lg:w-[420px] lg:h-[650px] shadow-2xl shadow-neon-purple/20"
               style={{ objectPosition: 'center top', filter: 'contrast(1.1) brightness(0.9)' }}
             />
             
             {/* Phone Mockup Floating */}
             <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="absolute right-0 top-1/4 w-[240px] bg-[#1a1a24] rounded-[36px] p-2 shadow-2xl border-[4px] border-[#2A2A35]"
             >
                <div className="bg-[#0C0C14] w-full h-full rounded-[28px] overflow-hidden flex flex-col pt-4">
                   <div className="px-5 pb-4 flex justify-between items-center text-[10px] text-gray-400 font-medium">
                     <span>9:41</span>
                     <div className="flex gap-1.5 items-center">
                        <div className="w-3 h-2.5 border-[1.5px] border-gray-400 rounded-[2px]"></div>
                     </div>
                   </div>
                   
                   <div className="px-5 pb-6">
                     <motion.div 
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ duration: 0.5, delay: 0.8 }}
                     >
                       <p className="text-gray-400 text-xs">Hi, Sarah 👋</p>
                       <p className="text-sm font-semibold mb-4">Ready to crush your goals?</p>
                     </motion.div>
                     
                     <motion.div 
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ duration: 0.5, delay: 1.0 }}
                       className="bg-[#14141B] rounded-2xl p-4 border border-white/5 mb-4 relative overflow-hidden"
                     >
                       <span className="text-[10px] text-gray-400 font-medium">Today's Progress</span>
                       <div className="flex justify-center my-4">
                         {/* Circle Progress Fake */}
                         <div className="w-24 h-24 relative flex items-center justify-center">
                           {/* Pink progress arc placeholder (CSS trick) */}
                           <svg className="absolute top-0 left-0 w-full h-full transform -rotate-90">
                              <circle cx="48" cy="48" r="42" stroke="#1E1E28" strokeWidth="6" fill="transparent" />
                              <circle cx="48" cy="48" r="42" stroke="url(#pink-purple-grad)" strokeWidth="6" fill="transparent" strokeDasharray="264" strokeDashoffset="58" strokeLinecap="round" />
                              <defs>
                                <linearGradient id="pink-purple-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                  <stop offset="0%" stopColor="#7C3AED" />
                                  <stop offset="100%" stopColor="#EC4899" />
                                </linearGradient>
                              </defs>
                           </svg>
                           <div className="text-center mt-1 relative z-10">
                             <div className="text-2xl font-bold">78%</div>
                             <div className="text-[8px] text-gray-400">Goal Completed</div>
                           </div>
                         </div>
                       </div>
                       
                       <div className="flex justify-between mt-2 pt-4 border-t border-white/5 text-center">
                         <div>
                            <div className="text-[10px] text-gray-400 mb-0.5">Workouts</div>
                            <div className="font-semibold text-xs">4</div>
                         </div>
                         <div>
                            <div className="text-[10px] text-gray-400 mb-0.5">Calories</div>
                            <div className="font-semibold text-xs">520 <span className="text-[8px] font-normal">kcal</span></div>
                         </div>
                         <div>
                            <div className="text-[10px] text-gray-400 mb-0.5">Active Time</div>
                            <div className="font-semibold text-xs">65 <span className="text-[8px] font-normal">min</span></div>
                         </div>
                       </div>
                     </motion.div>

                     <motion.div 
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ duration: 0.5, delay: 1.2 }}
                       className="bg-[#14141B] rounded-2xl p-4 border border-white/5 relative overflow-hidden"
                     >
                        <span className="text-[10px] text-gray-400 font-medium">Today's Workout</span>
                        <h4 className="text-xs font-semibold mt-1">Lower Body Strength</h4>
                        <p className="text-[10px] text-gray-500 mt-0.5 mb-3">45 min • Intermediate</p>
                        <button className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[10px] font-bold py-2 rounded-xl transition-colors text-left pl-3 flex justify-between items-center pr-3">
                           Start Workout
                           <ArrowRight className="w-3 h-3" />
                        </button>
                     </motion.div>
                   </div>

                   <motion.div 
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.5, delay: 1.4 }}
                     className="mt-auto bg-[#14141B] border-t border-white/5 p-3 flex justify-around"
                   >
                      <div className="text-neon-purple"><Activity className="w-4 h-4" /></div>
                      <div className="text-gray-500"><Flame className="w-4 h-4" /></div>
                      <div className="text-gray-500"><div className="w-4 h-4 rounded-full border-2 border-gray-500"></div></div>
                      <div className="text-gray-500"><div className="w-4 h-4 rounded bg-gray-500/20"></div></div>
                   </motion.div>
                </div>
             </motion.div>

             {/* Floating Stat 1: Calories */}
             <motion.div 
               animate={{ y: [0, -15, 0] }}
               transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
               className="absolute -left-12 top-20 bg-card-bg/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl flex flex-col min-w-[160px]"
             >
                <div className="flex justify-between items-start mb-2">
                   <div>
                     <p className="text-xs text-gray-400 font-medium mb-1">Calories Burned</p>
                     <h4 className="text-xl font-bold text-white">520 <span className="text-sm font-normal text-gray-400">kcal</span></h4>
                   </div>
                   <div className="w-8 h-8 rounded-full bg-neon-purple/20 flex items-center justify-center">
                     <Flame className="w-4 h-4 text-neon-purple" />
                   </div>
                </div>
                <div className="mt-2 text-xs flex items-center gap-1 text-gray-400">
                   <ArrowUp className="w-3 h-3 text-neon-pink" />
                   <span><span className="text-neon-pink">+12%</span> from yesterday</span>
                </div>
             </motion.div>

             {/* Floating Stat 2: Heart Rate */}
             <motion.div 
               animate={{ y: [0, 15, 0] }}
               transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
               className="absolute -left-4 bottom-32 bg-card-bg/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl flex flex-col min-w-[150px]"
             >
                <div className="flex justify-between items-start mb-2">
                   <div>
                     <p className="text-xs text-gray-400 font-medium mb-1">Heart Rate</p>
                     <h4 className="text-xl font-bold text-white">128 bpm</h4>
                   </div>
                   <div className="w-8 h-8 rounded-full bg-neon-pink/20 flex items-center justify-center">
                     <svg className="w-4 h-4 text-neon-pink" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                   </div>
                </div>
                <div className="w-full h-8 flex items-end mt-2">
                   <svg viewBox="0 0 100 30" className="w-full h-full stroke-neon-pink fill-none stroke-2" strokeLinecap="round" strokeLinejoin="round">
                     <path d="M0 20 Q10 20 15 10 T30 20 T40 25 T55 5 T70 20 Q80 20 100 20" />
                   </svg>
                </div>
             </motion.div>

        </div>
      </div>
    </section>
  );
};
