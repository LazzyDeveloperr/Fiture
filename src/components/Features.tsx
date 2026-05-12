import React from 'react';
import { motion } from 'motion/react';
import { Zap, HeartPulse, BarChart3, Users } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-6 h-6 text-neon-purple" />,
    iconBg: 'bg-neon-purple/20',
    iconShadow: 'shadow-[0_0_20px_rgba(124,58,237,0.4)]',
    title: 'Personalized Workouts',
    description: 'AI-generated plans tailored to your goals, fitness level, and preferences.',
  },
  {
    icon: <HeartPulse className="w-6 h-6 text-neon-pink" />,
    iconBg: 'bg-neon-pink/20',
    iconShadow: 'shadow-[0_0_20px_rgba(236,72,153,0.4)]',
    title: 'Real-time Tracking',
    description: 'Track your workouts, heart rate, calories, and progress in real-time.',
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-neon-orange" />,
    iconBg: 'bg-neon-orange/20',
    iconShadow: 'shadow-[0_0_20px_rgba(251,146,60,0.4)]',
    title: 'Progress Insights',
    description: 'Get detailed analytics and insights to stay motivated and on track.',
  },
  {
    icon: <Users className="w-6 h-6 text-[#A78BFA]" />,
    iconBg: 'bg-[#A78BFA]/20',
    iconShadow: 'shadow-[0_0_20px_rgba(167,139,250,0.4)]',
    title: 'Expert Coaching',
    description: 'Access to certified coaches and proven programs anytime, anywhere.',
  },
];

export const Features = () => {
  return (
    <section className="max-w-7xl mx-auto px-8 relative py-12">
       <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
         <div className="max-w-xl">
           <p className="text-neon-orange text-xs font-bold tracking-widest uppercase mb-3">Built for results</p>
           <h2 className="text-4xl md:text-5xl font-bold leading-tight">Everything you need <br/> to achieve your best</h2>
         </div>
         <p className="text-gray-400 max-w-sm text-sm">
           Fiture combines advanced technology with expert coaching to deliver a truly personalized fitness experience.
         </p>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {features.map((feature, idx) => (
           <motion.div 
             key={idx}
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: idx * 0.1 }}
             viewport={{ once: true, margin: "-50px" }}
             className="bg-card-bg border border-white/5 rounded-3xl p-8 hover:bg-[#1a1a24] hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
           >
             <div className={`w-14 h-14 ${feature.iconBg} ${feature.iconShadow} rounded-2xl flex items-center justify-center mb-8`}>
               {feature.icon}
             </div>
             <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
             <p className="text-gray-400 text-sm leading-relaxed mb-6">{feature.description}</p>
             <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
             </div>
           </motion.div>
         ))}
       </div>
    </section>
  );
};
