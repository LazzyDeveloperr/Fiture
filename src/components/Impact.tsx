import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const NumberCounter = ({ value, duration = 2, decimalPlaces = 0 }: { value: number, duration?: number, decimalPlaces?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });
  const [displayValue, setDisplayValue] = useState((0).toFixed(decimalPlaces));

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration,
        ease: "easeOut",
        onUpdate(v) {
          setDisplayValue(v.toFixed(decimalPlaces));
        }
      });
      return () => controls.stop();
    }
  }, [isInView, value, duration, decimalPlaces]);

  return <span ref={ref}>{displayValue}</span>;
};

export const Impact = () => {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Stats */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-card-bg border border-white/5 rounded-3xl p-10 flex flex-col justify-between"
        >
           <div>
             <p className="text-neon-purple text-xs font-bold tracking-widest uppercase mb-3">Our Impact</p>
             <h2 className="text-4xl font-bold leading-tight mb-8">Real people.<br/>Real results.</h2>
           </div>
           
           <div className="grid grid-cols-2 gap-y-10 gap-x-6">
             <div>
               <div className="text-4xl font-bold text-gradient mb-1"><NumberCounter value={10} />K+</div>
               <div className="text-sm text-gray-500">Active Users</div>
             </div>
             <div>
               <div className="text-4xl font-bold text-gradient mb-1"><NumberCounter value={95} />%</div>
               <div className="text-sm text-gray-500">Satisfaction Rate</div>
             </div>
             <div>
               <div className="text-4xl font-bold text-gradient mb-1"><NumberCounter value={500} />K+</div>
               <div className="text-sm text-gray-500">Workouts Completed</div>
             </div>
             <div>
               <div className="text-4xl font-bold text-gradient mb-1"><NumberCounter value={4.9} decimalPlaces={1} /><span className="text-neon-orange text-3xl">★</span></div>
               <div className="text-sm text-gray-500">Average Rating</div>
             </div>
           </div>
        </motion.div>

        {/* Middle: Testimonial */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card-bg border border-white/5 rounded-3xl p-10 relative"
        >
          <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-6">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400 fill-gray-400 rotate-180"><path d="M10 11h-4a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3h4v10zm10 0h-4a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3h4v10z"/></svg>
          </div>
          <p className="text-lg text-gray-300 leading-relaxed mb-10">
            "Fiture completely changed the way I workout. The personalized plans and real-time feedback keep me motivated every single day!"
          </p>
          <div className="flex items-center gap-4 mt-auto">
             <img src="https://i.pravatar.cc/100?img=5" alt="Jessica M." className="w-12 h-12 rounded-full border-2 border-surface" />
             <div>
               <h4 className="font-bold text-sm">Jessica M.</h4>
               <p className="text-xs text-gray-500 font-medium">Verified User</p>
             </div>
             <div className="ml-auto flex text-neon-orange text-xs gap-0.5">
               ★ ★ ★ ★ ★
             </div>
          </div>
        </motion.div>

        {/* Right: CTA Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-[#2D1B69] rounded-3xl p-10 relative overflow-hidden flex flex-col justify-center min-h-[350px]"
          style={{ background: 'linear-gradient(135deg, #1e1042 0%, #2D1B69 100%)' }}
        >
           {/* Pink gradient orb in background */}
           <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-neon-pink/40 rounded-full blur-[80px]"></div>
           
           <div className="relative z-10">
             <h2 className="text-3xl font-bold mb-4">Your best self<br/>is one workout away.</h2>
             <p className="text-sm text-gray-300 mb-8 max-w-[220px]">Start your free trial today and unlock your full potential.</p>
             
             <button className="bg-gradient-primary text-white font-medium px-6 py-3 rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-all hover-glow group w-max mb-6">
                Start Free Trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </button>

             <div className="flex items-center gap-4 text-[10px] text-gray-400 font-medium">
               <span className="flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> No credit card required</span>
               <span className="flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Cancel anytime</span>
             </div>
           </div>

           {/* 3D Dumbbell Placeholder (using an image or CSS shape, CSS is hard for 3D, let's use an image if possible, or build a simple vector) */}
           <div className="absolute right-[-20px] bottom-[-20px] opacity-90 transform rotate-[-15deg] w-48 h-48 drop-shadow-2xl">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                 {/* Fake 3D Dumbbell */}
                 <defs>
                    <linearGradient id="db-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1E1E28" />
                      <stop offset="100%" stopColor="#080810" />
                    </linearGradient>
                    <linearGradient id="db-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2D1B69" />
                      <stop offset="100%" stopColor="#1a1a24" />
                    </linearGradient>
                    <linearGradient id="pink-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EC4899" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.2" />
                    </linearGradient>
                 </defs>
                 <rect x="70" y="80" width="60" height="20" rx="5" fill="url(#db-grad-1)" />
                 
                 {/* Left weight */}
                 <rect x="40" y="50" width="30" height="80" rx="8" fill="url(#db-grad-2)" />
                 <path d="M40 58 Q40 50 48 50 L62 50 Q70 50 70 58 L70 122 Q70 130 62 130 L48 130 Q40 130 40 122 Z" fill="url(#pink-glow)" opacity="0.3" />
                 
                 {/* Right weight */}
                 <rect x="130" y="50" width="30" height="80" rx="8" fill="url(#db-grad-2)" />
                 <path d="M130 58 Q130 50 138 50 L152 50 Q160 50 160 58 L160 122 Q160 130 152 130 L138 130 Q130 130 130 122 Z" fill="url(#pink-glow)" opacity="0.3" />
                 
                 {/* Extra detail rings */}
                 <rect x="30" y="60" width="10" height="60" rx="4" fill="url(#db-grad-1)" />
                 <rect x="160" y="60" width="10" height="60" rx="4" fill="url(#db-grad-1)" />
              </svg>
           </div>
        </motion.div>
        
      </div>
    </section>
  );
};
