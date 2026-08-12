import React from 'react';
import { SlidersHorizontal, Sparkles, ArrowRight, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { TREND_INSIGHTS, PRODUCTS } from '../data/products';
import { Product } from '../types';

interface TrendRadarSectionProps {
  onSelectCategory: (category: string) => void;
  onOpenProductModal: (productId: string) => void;
}

export const TrendRadarSection: React.FC<TrendRadarSectionProps> = ({
  onSelectCategory,
  onOpenProductModal
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Title */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/40 text-indigo-400 text-xs font-mono uppercase tracking-widest">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          STYL.AI Sartorial Intelligence Radar
        </div>
        <h2 className="text-3xl font-serif font-bold text-zinc-100">
          Menswear Trend Radar 2026
        </h2>
        <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed font-sans">
          Stay ahead of global menswear movements. Key silhouettes, fabric rotations, and color spectrums curating modern male elegance.
        </p>
      </div>

      {/* Trend Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {TREND_INSIGHTS.map((trend) => {
          const featuredProducts = PRODUCTS.filter(p => trend.mustHaveProductIds.includes(p.id));

          return (
            <div 
              key={trend.id}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between hover:border-indigo-500/40 transition-all"
            >
              <div>
                {/* Hero Photo Header */}
                <div className="relative aspect-[16/9] overflow-hidden bg-zinc-950">
                  <img
                    src={trend.heroImage}
                    alt={trend.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-white bg-indigo-600 px-3 py-1 rounded-full font-bold tracking-tighter shadow-md">
                      Trend Report
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-zinc-100">
                      {trend.title}
                    </h3>
                    <p className="text-xs text-zinc-300 font-medium">
                      {trend.subtitle}
                    </p>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4">
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                    {trend.description}
                  </p>

                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase text-zinc-500 block">
                      Core Pillars of this Trend:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-300">
                      {trend.keyElements.map((elem, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>{elem}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Featured Must-Have Items */}
                  <div className="pt-4 border-t border-zinc-800 space-y-3">
                    <span className="text-xs font-mono uppercase text-amber-400 font-bold block">
                      Essential Garments for this Look:
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {featuredProducts.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => onOpenProductModal(p.id)}
                          className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/50 text-left transition-colors flex items-center gap-2.5 group"
                        >
                          <img 
                            src={p.image} 
                            alt={p.name} 
                            className="w-10 h-10 rounded-lg object-cover group-hover:scale-105 transition-transform"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-zinc-200 block truncate group-hover:text-amber-400">
                              {p.name}
                            </span>
                            <span className="text-[11px] text-amber-400 font-mono">${p.price}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              {/* Footer CTA */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onSelectCategory(trend.recommendedCategory)}
                  className="w-full py-3 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/50 text-amber-400 hover:text-amber-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  Explore {trend.title} Collection
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
};
