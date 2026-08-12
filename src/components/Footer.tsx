import React from 'react';
import { Sparkles, ArrowUpRight, ShieldCheck, Shirt, Scissors } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 text-zinc-400 text-xs font-sans pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center text-white font-black text-lg">
                C
              </div>
              <span className="text-lg font-serif font-bold text-zinc-100 tracking-wider uppercase">
                CAPITOL WEARS AI STORE
              </span>
            </div>
            <p className="text-zinc-400 max-w-sm leading-relaxed">
              Curated menswear and AI personal styling. Crafted from fine Italian wool, Tuscan suede, Normandy flax linen, and Japanese selvedge.
            </p>
            <div className="flex items-center gap-2 text-indigo-400 font-mono text-[11px]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Powered by Gemini 3.6 Flash Sartorial Engine</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-zinc-200 font-serif font-bold uppercase tracking-wider block text-sm">
              Sartorial Collections
            </span>
            <ul className="space-y-2 text-zinc-400">
              <li><a href="#catalog" className="hover:text-amber-400 transition-colors">Soft Tailoring & Blazers</a></li>
              <li><a href="#catalog" className="hover:text-amber-400 transition-colors">Italian Merino Knits</a></li>
              <li><a href="#catalog" className="hover:text-amber-400 transition-colors">Japanese Selvedge Denim</a></li>
              <li><a href="#catalog" className="hover:text-amber-400 transition-colors">Goodyear Leather Loafers</a></li>
            </ul>
          </div>

          {/* Fabric Care Guide */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-zinc-200 font-serif font-bold uppercase tracking-wider block text-sm">
              Fabric Care & Craftsmanship
            </span>
            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2 text-[11px] text-zinc-400">
              <p><strong className="text-zinc-200">Merino & Cashmere:</strong> Air after wearing; hand-wash gently or dry clean only.</p>
              <p><strong className="text-zinc-200">Suede Overshirts:</strong> Protect with suede waterproofing spray before first wear.</p>
              <p><strong className="text-zinc-200">Japanese Raw Denim:</strong> Wash inside-out in cold water after 6 months to set natural whiskers.</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500 font-mono">
          <div>
            © {new Date().getFullYear()} Capitol Wears AI Store Inc. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Worldwide Express Concierge</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
