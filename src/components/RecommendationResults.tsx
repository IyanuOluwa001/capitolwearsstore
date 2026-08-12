import React from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Check, 
  ShieldCheck, 
  Shirt, 
  ExternalLink, 
  Scissors, 
  Info,
  Wand2,
  RefreshCw
} from 'lucide-react';
import { RecommendedOutfit, Product } from '../types';

interface RecommendationResultsProps {
  outfits: RecommendedOutfit[];
  stylingOverview?: string;
  onAddProductToCart: (productId: string) => void;
  onAddFullOutfitToCart: (outfit: RecommendedOutfit) => void;
  onOpenProductModal: (productId: string) => void;
  onRegenerate: () => void;
  isLoading: boolean;
}

export const RecommendationResults: React.FC<RecommendationResultsProps> = ({
  outfits,
  stylingOverview,
  onAddProductToCart,
  onAddFullOutfitToCart,
  onOpenProductModal,
  onRegenerate,
  isLoading
}) => {
  if (!outfits || outfits.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center text-zinc-400 space-y-4">
        <Sparkles className="w-8 h-8 text-amber-400 mx-auto animate-bounce" />
        <p className="text-base">No outfit lookbooks generated yet. Take the AI Style Quiz to generate personalized recommendations.</p>
        <button
          onClick={onRegenerate}
          className="px-5 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs uppercase tracking-wider hover:bg-amber-400 transition-colors"
        >
          Generate AI Lookbooks
        </button>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header section with AI Overview */}
      <div className="space-y-4 border-b border-zinc-800 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/40 text-indigo-400 text-xs font-mono uppercase tracking-widest mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Bespoke AI Recommendations • Bento Matrix
            </div>
            <h2 className="text-3xl font-serif font-bold text-zinc-100">
              Your Personalized Outfit Lookbooks
            </h2>
          </div>

          <button
            onClick={onRegenerate}
            disabled={isLoading}
            className="self-start sm:self-auto px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 hover:border-indigo-500/50 text-zinc-300 hover:text-zinc-100 text-xs font-semibold flex items-center gap-2 transition-all font-mono"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-indigo-400 ${isLoading ? 'animate-spin' : ''}`} />
            Re-run AI Stylist
          </button>
        </div>

        {stylingOverview && (
          <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm leading-relaxed font-sans flex items-start gap-3">
            <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-zinc-100 block mb-0.5 font-mono uppercase text-xs">
                Executive Stylist Note:
              </span>
              {stylingOverview}
            </div>
          </div>
        )}
      </div>

      {/* Outfit Ensemble Cards Grid */}
      <div className="space-y-16">
        {outfits.map((outfit, index) => (
          <div 
            key={outfit.id || index}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl transition-all"
          >
            {/* Top Bar for Ensemble */}
            <div className="p-6 bg-zinc-950/80 border-b border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-mono font-bold tracking-tighter shadow-md">
                    {outfit.matchScore || 95}% AI Match
                  </span>
                  <span className="text-xs text-zinc-400 font-mono uppercase tracking-wider">
                    {outfit.occasion}
                  </span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-zinc-100">
                  {outfit.title}
                </h3>
                <p className="text-xs text-indigo-400 font-medium">
                  {outfit.vibe}
                </p>
              </div>

              {/* Total Price and Action */}
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="text-xs text-zinc-400 block font-mono uppercase">Full Ensemble</span>
                  <span className="text-xl font-extrabold text-amber-400">${outfit.totalPrice}</span>
                </div>

                <button
                  onClick={() => onAddFullOutfitToCart(outfit)}
                  className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-indigo-600/30 active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4 fill-white" />
                  Add Full Outfit
                </button>
              </div>
            </div>

            {/* Ensemble Items Gallery */}
            <div className="p-6 space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {outfit.items.map((item, itemIdx) => (
                  <div 
                    key={item.productId || itemIdx}
                    className="bg-zinc-950 border border-zinc-800/80 rounded-xl p-3 space-y-3 hover:border-amber-500/40 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      {/* Image Frame */}
                      <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-zinc-900 mb-3">
                        <img 
                          src={item.image} 
                          alt={item.productName}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-zinc-950/80 backdrop-blur text-[10px] text-zinc-300 font-mono uppercase">
                          {item.category}
                        </span>
                      </div>

                      {/* Item Info */}
                      <h4 className="font-serif font-bold text-sm text-zinc-100 line-clamp-1">
                        {item.productName}
                      </h4>
                      <p className="text-amber-400 text-xs font-bold mt-0.5">
                        ${item.price}
                      </p>

                      <p className="text-[11px] text-zinc-400 leading-snug mt-2 pt-2 border-t border-zinc-800/60 line-clamp-2">
                        {item.reasoning}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        onClick={() => onOpenProductModal(item.productId)}
                        className="flex-1 py-1.5 px-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[11px] font-medium flex items-center justify-center gap-1 transition-colors"
                      >
                        Details
                        <ExternalLink className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => onAddProductToCart(item.productId)}
                        className="py-1.5 px-2.5 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-zinc-950 text-[11px] font-bold transition-colors"
                        title="Add item to cart"
                      >
                        + Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Styling Tips & Grooming Notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-zinc-800/80">
                
                {/* Styling Pro Tips */}
                <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/60 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase text-amber-400 font-bold">
                    <Scissors className="w-3.5 h-3.5" />
                    Stylist Layering & Fit Instructions
                  </div>
                  <ul className="space-y-1.5 text-xs text-zinc-300 list-disc list-inside">
                    {outfit.stylingTips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>

                {/* Grooming & Color Harmony */}
                <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/60 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase text-amber-400 font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    Grooming & Scent Complement
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {outfit.groomingAdvice}
                  </p>
                  {outfit.colorPaletteDescription && (
                    <div className="text-[11px] text-zinc-400 pt-1 border-t border-zinc-800/60">
                      <span className="text-zinc-200 font-semibold">Palette: </span>
                      {outfit.colorPaletteDescription}
                    </div>
                  )}
                </div>

              </div>

            </div>
          </div>
        ))}
      </div>

    </section>
  );
};
