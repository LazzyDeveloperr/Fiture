import { motion } from 'motion/react';
import React from 'react';

export const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-6 px-8 max-w-7xl mx-auto w-full z-50 relative">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="flex flex-col gap-[2px]">
          <div className="flex gap-[2px]">
             <div className="w-2.5 h-2.5 rounded-full bg-neon-pink"></div>
             <div className="w-2.5 h-2.5 rounded-full bg-neon-purple"></div>
          </div>
          <div className="flex gap-[2px] justify-center">
             <div className="w-2.5 h-2.5 rounded-full bg-neon-orange"></div>
          </div>
        </div>
        <span className="text-xl font-bold tracking-tight">fiture</span>
      </div>

      {/* Links (Desktop) */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <a href="#" className="hover:text-white transition-colors">Home</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors">Features</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors">Programs</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors">Pricing</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors">About</a>
      </div>

      {/* CTA */}
      <div className="hidden md:block">
        <button className="bg-gradient-primary text-white font-medium px-6 py-2.5 rounded-full hover:opacity-90 transition-all hover-glow">
          Get Started
        </button>
      </div>

      {/* Mobile Menu Icon */}
      <div className="md:hidden">
        <button className="text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </div>
    </nav>
  );
};
