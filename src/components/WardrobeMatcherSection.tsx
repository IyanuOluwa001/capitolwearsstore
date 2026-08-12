import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  Shirt, 
  RefreshCw, 
  ArrowRight, 
  ShoppingBag, 
  Check, 
  Info, 
  Wand2,
  Upload
} from 'lucide-react';
import { Product } from '../types';

interface WardrobeMatcherSectionProps {
  onAddToCart: (productId: string) => void;
  onOpenProductModal: (productId: string) => void;
}

export const WardrobeMatcherSection: React.FC = ({
  onAddToCart,
  onOpenProductModal
}: WardrobeMatcherSectionProps) => {
  const [itemDescription, setItemDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);

  const sampleItems = [
    'My vintage tobacco brown suede overshirt',
    'Dark navy unstructured linen blazer',
    'Olive green selvedge tapered chinos',
    'Off-white chunky cashmere turtleneck'
  ];

  const handleAnalyze = async (desc: string) => {
    if (!desc.trim()) return;
    setIsLoading(true);
    try {
      const response = await fetch('/api/analyze-item', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemDescription: desc })
      });
      const data = await response.json();
      setAnalysisResult(data);
    } catch (err) {
      console.error('Failed to analyze item:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Title */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/40 text-indigo-400 text-xs font-mono uppercase tracking-widest">
          <Layers className="w-3.5 h-3.5" />
          STYL.AI Wardrobe Matcher Matrix
        </div>
        <h2 className="text-3xl font-serif font-bold text-zinc-100">
          Mix Your Wardrobe with STYL.AI Catalog
        </h2>
        <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed font-sans">
          Own a piece you're unsure how to style? Tell STYL.AI about a garment in your closet, and our sartorial engine will craft complete outfit pairings built around it.
        </p>
      </div>

      {/* Input Box */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
        <div className="space-y-2">
          <label className="text-xs font-mono uppercase text-zinc-400 block font-bold">
            Describe the garment in your closet:
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={itemDescription}
              onChange={(e) => setItemDescription(e.target.value)}
              placeholder="e.g. My dark espresso leather penny loafers..."
              className="flex-1 p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={() => handleAnalyze(itemDescription)}
              disabled={isLoading || !itemDescription.trim()}
              className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/30 disabled:opacity-50"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  Pair My Closet
                </>
              )}
            </button>
          </div>
        </div>

        {/* Preset sample chips */}
        <div className="space-y-2 pt-2 border-t border-zinc-800/80">
          <span className="text-[11px] font-mono text-zinc-500 uppercase">
            Or try styling these sample closet items:
          </span>
          <div className="flex flex-wrap gap-2">
            {sampleItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setItemDescription(item);
                  handleAnalyze(item);
                }}
                className="text-xs px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-500/40 text-zinc-300 transition-colors"
              >
                "{item}"
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Analysis Results Display */}
      {analysisResult && (
        <div className="space-y-8">
          
          {/* Item Analysis Card */}
          {analysisResult.detectedItemAnalysis && (
            <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4">
              <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase">
                <Sparkles className="w-4 h-4" />
                AI Sartorial Diagnostics
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80">
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono">Item Type</span>
                  <span className="font-bold text-zinc-200">{analysisResult.detectedItemAnalysis.itemType}</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80">
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono">Dominant Tones</span>
                  <span className="font-bold text-zinc-200">{analysisResult.detectedItemAnalysis.dominantColors?.join(', ')}</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80">
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono">Formality</span>
                  <span className="font-bold text-zinc-200">{analysisResult.detectedItemAnalysis.formalityLevel}</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80">
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono">Versatility</span>
                  <span className="font-bold text-zinc-200">{analysisResult.detectedItemAnalysis.versatilityRating || 'High'}</span>
                </div>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed font-sans bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/60">
                <span className="font-bold text-amber-400">Styling Strategy: </span>
                {analysisResult.detectedItemAnalysis.stylingNote}
              </p>
            </div>
          )}

          {/* Pairings Ensembles */}
          <div className="space-y-6">
            <h3 className="text-xl font-serif font-bold text-zinc-100">
              AURA Outfit Pairings For Your Closet Item
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {analysisResult.outfitPairings?.map((pairing: any, pIdx: number) => (
                <div key={pIdx} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4">
                  <div>
                    <span className="text-xs text-amber-400 font-mono font-bold uppercase">
                      Pairing #{pIdx + 1} • {pairing.vibe}
                    </span>
                    <h4 className="text-lg font-serif font-bold text-zinc-100 mt-1">
                      {pairing.title}
                    </h4>
                  </div>

                  {/* Items to buy */}
                  <div className="space-y-3">
                    {pairing.itemsToPair?.map((item: any, iIdx: number) => (
                      <div key={iIdx} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {item.image && (
                            <img 
                              src={item.image} 
                              alt={item.productName} 
                              className="w-12 h-12 rounded-lg object-cover"
                              referrerPolicy="no-referrer"
                            />
                          )}
                          <div>
                            <span className="text-[10px] text-zinc-500 font-mono uppercase block">{item.category}</span>
                            <span className="text-xs font-bold text-zinc-200 block">{item.productName}</span>
                            <span className="text-[11px] text-zinc-400">{item.reasonForPairing}</span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-xs font-bold text-amber-400 block">${item.price}</span>
                          <button
                            onClick={() => onAddToCart(item.productId)}
                            className="text-[10px] px-2 py-1 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded mt-1 transition-colors"
                          >
                            + Cart
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-xs text-zinc-400 p-3 bg-zinc-950/60 rounded-xl border border-zinc-800/60">
                    <span className="text-amber-400 font-bold">Stylist Advice: </span>
                    {pairing.expertTip}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </section>
  );
};
