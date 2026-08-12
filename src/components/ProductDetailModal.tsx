import React, { useState } from 'react';
import { X, Sparkles, ShoppingBag, Heart, ShieldCheck, Truck, RefreshCw, Star, Info } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (productId: string, size: string) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: boolean;
  onAskAIAboutItem: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onAskAIAboutItem
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>('M');

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden text-zinc-100 max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-zinc-950/80 border border-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Left Column: Image */}
          <div className="md:col-span-6 space-y-4">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => onToggleWishlist(product.id)}
                className="absolute top-3 left-3 p-2.5 rounded-full bg-zinc-950/80 text-zinc-300 hover:text-amber-400 transition-colors"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-amber-400 text-amber-400' : ''}`} />
              </button>
            </div>

            {/* Guarantee badges */}
            <div className="grid grid-cols-2 gap-2 text-[11px] text-zinc-400 font-mono">
              <div className="p-2.5 rounded-lg bg-zinc-950/60 border border-zinc-800 flex items-center gap-2">
                <Truck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Express Worldwide Courier</span>
              </div>
              <div className="p-2.5 rounded-lg bg-zinc-950/60 border border-zinc-800 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>30-Day Complimentary Returns</span>
              </div>
            </div>
          </div>

          {/* Right Column: Garment Specs & Actions */}
          <div className="md:col-span-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-amber-400 tracking-wider">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{product.rating}</span>
                    <span className="text-zinc-500">({product.reviewsCount} reviews)</span>
                  </div>
                </div>

                <h2 className="text-2xl font-serif font-bold text-zinc-100">
                  {product.name}
                </h2>

                <div className="flex items-center gap-3 pt-1">
                  <span className="text-2xl font-extrabold text-amber-400">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-zinc-500 line-through">${product.originalPrice}</span>
                  )}
                </div>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                {product.description}
              </p>

              {/* Fabric Specs */}
              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Fabric Composition:</span>
                  <span className="font-semibold text-zinc-200">{product.fabric}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Silhouetted Fit:</span>
                  <span className="font-semibold text-zinc-200">{product.fit}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Colorway:</span>
                  <span className="font-semibold text-zinc-200">{product.color}</span>
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-400 uppercase">Select Size:</span>
                  <span className="text-amber-400">True to Size</span>
                </div>
                <div className="flex items-center gap-2">
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all border ${
                        selectedSize === sz
                          ? 'border-amber-500 bg-amber-500 text-zinc-950'
                          : 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-zinc-800">
              <button
                onClick={() => onAddToCart(product.id, selectedSize)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
              >
                <ShoppingBag className="w-4 h-4 fill-zinc-950" />
                Add to Cart ({selectedSize}) • ${product.price}
              </button>

              <button
                onClick={() => onAskAIAboutItem(product)}
                className="w-full py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/50 text-amber-400 hover:text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Ask AI Stylist: "How should I style this piece?"
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
