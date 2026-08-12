import React, { useState } from 'react';
import { Sparkles, ArrowRight, Wand2, ShieldCheck, RefreshCw, Zap, SlidersHorizontal, CloudRain } from 'lucide-react';

interface HeroBannerProps {
  onStartQuiz: () => void;
  onCustomGenerate: (prompt: string) => void;
  isLoading: boolean;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onStartQuiz,
  onCustomGenerate,
  isLoading
}) => {
  const [customInput, setCustomInput] = useState('');

  const quickPrompts = [
    'Outdoor evening wedding guest outfit',
    'Smart casual European city trip capsule',
    'Quiet luxury office attire with earth tones',
    'Modern date night with unstructured blazer'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim()) {
      onCustomGenerate(customInput.trim());
    }
  };

  return (
    <div className="bg-[#0a0a0a] text-[#ededed] py-8 px-4 sm:px-6 lg:px-8 border-b border-zinc-800">
      
      {/* Bento Grid Layout Container */}
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-4">
        
        {/* BENTO CELL 1: Main AI Prompt & Styling Engine Header (col-span-12 lg:col-span-7) */}
        <div className="col-span-12 lg:col-span-7 bg-zinc-900 rounded-3xl border border-zinc-800 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl">
          <div className="space-y-6">
            
            {/* Top Badges */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/40 text-indigo-400 text-xs font-mono uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                AI ENGINE V3.6 • STYL.AI
              </div>

              <div className="px-3 py-1 bg-zinc-800 text-zinc-400 rounded-full text-[11px] font-mono">
                Sartorial Intelligence Matrix
              </div>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase font-sans leading-none">
                The Obsidian <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-amber-300 to-amber-500">
                  Minimalist Set
                </span>
              </h1>
              <p className="text-zinc-400 text-xs sm:text-sm max-w-xl font-sans leading-relaxed">
                Personalized sartorial selection based on your preference for unstructured tailoring, monochromatic textures, and elevated menswear utility.
              </p>
            </div>

            {/* AI Prompt Input Form */}
            <form onSubmit={handleSubmit} className="pt-2">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="Ask AI: 'Outdoor rooftop cocktail look with navy blazer and linen...'"
                  className="w-full pl-4 pr-32 py-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder-zinc-500 text-xs focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !customInput.trim()}
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center gap-1.5 shadow-md shadow-indigo-600/30"
                >
                  {isLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Wand2 className="w-3.5 h-3.5" />
                      Style Me
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Quick Prompt Chips */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block font-bold">
                Suggested AI Style Queries:
              </span>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setCustomInput(prompt);
                      onCustomGenerate(prompt);
                    }}
                    className="text-xs px-3 py-1 rounded-full bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-indigo-500/40 text-zinc-300 transition-colors"
                  >
                    "{prompt}"
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* BENTO CELL 2: Featured Hero Outfit Showcase (col-span-12 lg:col-span-5) */}
        <div className="col-span-12 lg:col-span-5 bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden relative group p-6 flex flex-col justify-between shadow-2xl min-h-[320px]">
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent z-10 pointer-events-none" />
          
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"
            alt="The Riviera Evening Ensemble"
            className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 opacity-60"
            referrerPolicy="no-referrer"
          />

          <div className="relative z-20 flex justify-between items-start">
            <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-bold rounded-full uppercase tracking-tighter shadow-md">
              98% AI Match
            </span>
            <span className="px-3 py-1 bg-zinc-950/80 backdrop-blur text-amber-400 font-mono text-xs font-bold rounded-full border border-amber-500/30">
              $1,235 Total
            </span>
          </div>

          <div className="relative z-20 space-y-3 mt-auto pt-16">
            <div>
              <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest block font-bold">
                Featured Ensemble
              </span>
              <h2 className="text-2xl font-serif font-bold text-white">
                The Riviera Evening Look
              </h2>
            </div>
            <p className="text-zinc-300 text-xs leading-relaxed line-clamp-2 font-sans">
              Unstructured dark navy blazer paired with fine Italian merino sweater and mahogany leather loafers.
            </p>
            <button
              onClick={onStartQuiz}
              className="bg-white hover:bg-zinc-200 text-zinc-950 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
            >
              Take Style Quiz
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* BENTO CELL 3: Current Trend Alert Tile (col-span-12 md:col-span-5) */}
        <div className="col-span-12 md:col-span-5 bg-zinc-900 rounded-3xl border border-zinc-800 p-6 flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-start">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 font-mono">
              Current Trend Alert
            </h3>
            <span className="px-2.5 py-0.5 bg-indigo-500/20 text-indigo-400 text-[10px] font-mono rounded-full font-bold">
              High Velocity
            </span>
          </div>

          <div>
            <h4 className="text-2xl font-serif font-bold mb-1 text-zinc-100 italic">
              Neo-Oxford Revival
            </h4>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Oversized soft tailoring meets technical breathable fabrics. +42% style query interest this week.
            </p>
          </div>

          <div className="p-3 bg-zinc-950 rounded-2xl border border-zinc-800/80 text-[11px] text-amber-400 font-mono flex items-center justify-between">
            <span>Essential Tag: #QuietLuxury</span>
            <span className="text-zinc-400">2026 Collection</span>
          </div>
        </div>

        {/* BENTO CELL 4: Style Preference Analysis Tile (col-span-12 md:col-span-7) */}
        <div className="col-span-12 md:col-span-7 bg-indigo-900/20 rounded-3xl border border-indigo-500/30 p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-400/30">
              <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-300 font-mono block">
                Style Preference Analysis
              </span>
              <span className="text-[10px] text-zinc-400 font-mono">
                Real-time sartorial neural telemetry
              </span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div>
              <div className="flex justify-between items-end text-[10px] uppercase font-bold text-zinc-300 font-mono mb-1">
                <span>Structured Silhouettes</span>
                <span className="text-indigo-400">85% Match</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full w-[85%] bg-indigo-400 rounded-full transition-all duration-1000" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end text-[10px] uppercase font-bold text-zinc-300 font-mono mb-1">
                <span>Soft Italian Merino Tailoring</span>
                <span className="text-amber-400">92% Match</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full w-[92%] bg-amber-400 rounded-full transition-all duration-1000" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end text-[10px] uppercase font-bold text-zinc-300 font-mono mb-1">
                <span>Earth Tone Palette</span>
                <span className="text-zinc-400">48% Match</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full w-[48%] bg-zinc-500 rounded-full transition-all duration-1000" />
              </div>
            </div>
          </div>
        </div>

        {/* BENTO CELL 5: Weather Sync Tile (col-span-12 md:col-span-4) */}
        <div className="col-span-12 md:col-span-4 bg-zinc-900 rounded-3xl border border-zinc-800 p-6 flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 font-mono">
              Weather Sync
            </h3>
            <CloudRain className="w-4 h-4 text-indigo-400" />
          </div>

          <div className="flex items-center gap-4">
            <span className="text-4xl font-extrabold text-white font-serif">14°C</span>
            <div className="text-[11px] text-zinc-400 space-y-0.5">
              <p className="font-bold text-zinc-100 uppercase font-mono">Light Rain</p>
              <p>London • New York • Tokyo</p>
            </div>
          </div>

          <div className="p-3 bg-zinc-950 rounded-2xl text-[10px] text-indigo-300 border border-zinc-800">
            <span className="font-bold text-white block mb-0.5 uppercase">AI Recommendation:</span>
            Layer with 3-layer Merino Wool & Waterproof Trench Jacket.
          </div>
        </div>

        {/* BENTO CELL 6: Recent Style Feed / Saved Looks (col-span-12 md:col-span-5) */}
        <div className="col-span-12 md:col-span-5 bg-white text-zinc-950 rounded-3xl p-6 flex items-center justify-between gap-4 shadow-xl">
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 font-mono">
              Recent Style Feed
            </h3>
            <div className="flex gap-2">
              <img 
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=150&q=80" 
                className="w-12 h-12 rounded-xl object-cover border border-zinc-200"
                alt="Look preview"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=150&q=80" 
                className="w-12 h-12 rounded-xl object-cover border border-zinc-200"
                alt="Look preview"
                referrerPolicy="no-referrer"
              />
              <div className="w-12 h-12 rounded-xl bg-zinc-100 border border-zinc-300 flex items-center justify-center text-xs font-bold text-zinc-700">
                +12
              </div>
            </div>
          </div>

          <div className="text-right">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 font-mono">Saved Looks</p>
            <p className="text-3xl font-extrabold tracking-tight text-zinc-950">2,410</p>
          </div>
        </div>

        {/* BENTO CELL 7: Exclusive AI Drops CTA (col-span-12 md:col-span-3) */}
        <div 
          onClick={onStartQuiz}
          className="col-span-12 md:col-span-3 bg-indigo-600 hover:bg-indigo-500 rounded-3xl p-6 text-white flex flex-col items-center justify-center text-center cursor-pointer transition-all shadow-xl shadow-indigo-600/30 group"
        >
          <p className="text-[10px] font-bold uppercase tracking-widest mb-1 opacity-90 font-mono">
            Ready to upgrade?
          </p>
          <h4 className="text-base font-bold uppercase leading-tight mb-3">
            Access Exclusive <br />AI Drops
          </h4>
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

      </div>

    </div>
  );
};

