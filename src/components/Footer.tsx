import React from 'react';
import { Instagram, Twitter, Youtube, Facebook, ArrowRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-16 mt-12 bg-[#0a0a14]">
      <div className="max-w-7xl mx-auto px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
             <div className="flex items-center gap-2 mb-6">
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
             <p className="text-sm font-medium text-gray-300">Smarter workouts.<br/>Stronger you.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-6 text-sm">Product</h4>
            <ul className="space-y-4 text-xs text-gray-400">
               <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Programs</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Updates</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm">Company</h4>
            <ul className="space-y-4 text-xs text-gray-400">
               <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm">Support</h4>
            <ul className="space-y-4 text-xs text-gray-400">
               <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-1">
             <h4 className="font-bold mb-3 text-sm">Stay Connected</h4>
             <p className="text-xs text-gray-400 mb-6 leading-relaxed">
               Get tips, updates, and motivation straight to your inbox.
             </p>
             <div className="relative">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-[#14141B] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-purple transition-colors placeholder:text-gray-600"
                />
                <button className="absolute right-1 top-1 bottom-1 bg-neon-purple hover:bg-[#6D28D9] rounded-lg w-10 flex items-center justify-center transition-colors">
                   <ArrowRight className="w-4 h-4 text-white" />
                </button>
             </div>

             <div className="flex gap-4 mt-8">
                <a href="#" className="w-8 h-8 rounded-full bg-surface border border-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Instagram className="w-3.5 h-3.5 text-gray-400" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-surface border border-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Twitter className="w-3.5 h-3.5 text-gray-400" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-surface border border-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Youtube className="w-3.5 h-3.5 text-gray-400" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-surface border border-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Facebook className="w-3.5 h-3.5 text-gray-400" />
                </a>
             </div>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 text-[10px] text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
           <p>© 2024 Fiture. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
