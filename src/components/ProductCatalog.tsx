import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Heart, 
  ShoppingBag, 
  Sparkles, 
  Check, 
  Star, 
  Layers,
  ArrowUpDown
} from 'lucide-react';
import { Product, StyleCategory } from '../types';

interface ProductCatalogProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (productId: string, size?: string) => void;
  onToggleWishlist: (productId: string) => void;
  wishlistIds: string[];
  onPairWithAI: (product: Product) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onPairWithAI,
  searchQuery,
  setSearchQuery
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStyle, setSelectedStyle] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');

  const categories = [
    { id: 'all', label: 'All Garments' },
    { id: 'tops', label: 'Tops & Shirts' },
    { id: 'outerwear', label: 'Jackets & Blazers' },
    { id: 'pants', label: 'Trousers & Denim' },
    { id: 'footwear', label: 'Footwear & Loafers' },
    { id: 'accessories', label: 'Watches & Accessories' }
  ];

  const filteredProducts = products.filter((prod) => {
    // Search query filter
    const matchesSearch = 
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.fabric.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.color.toLowerCase().includes(searchQuery.toLowerCase());

    // Category filter
    const matchesCategory = selectedCategory === 'all' || prod.category === selectedCategory;

    // Style filter
    const matchesStyle = selectedStyle === 'all' || prod.styleCategories.includes(selectedStyle as StyleCategory);

    // Price filter
    const matchesPrice = prod.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesStyle && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // featured default order
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Title & Filter Controls Bar */}
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-zinc-100">
            AURA Menswear Collection
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Handcrafted menswear pieces from Italian merino wool, Tuscan suede, Normandy linen, and Japanese selvedge.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-4 shadow-lg">
          
          {/* Top Row: Search + Category Chips */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative min-w-[280px]">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fabrics, colors, styles..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs placeholder-zinc-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Category Chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/30'
                      : 'bg-zinc-950 text-zinc-400 hover:text-white border border-zinc-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

          </div>

          {/* Bottom Row: Aesthetic, Price Slider, Sort dropdown */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-zinc-800/80 text-xs text-zinc-400">
            
            <div className="flex flex-wrap items-center gap-4">
              {/* Aesthetic Filter */}
              <div className="flex items-center gap-2">
                <span className="font-mono text-zinc-500 uppercase text-[10px]">Aesthetic:</span>
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="bg-zinc-950 border border-zinc-800 text-zinc-200 py-1.5 px-2.5 rounded-lg text-xs focus:outline-none focus:border-amber-500"
                >
                  <option value="all">All Aesthetics</option>
                  <option value="quiet-luxury">Quiet Luxury</option>
                  <option value="smart-casual">Smart Casual</option>
                  <option value="minimalist">Monochrome Minimalist</option>
                  <option value="streetwear">Elevated Streetwear</option>
                  <option value="resort-wear">Riviera Resort</option>
                </select>
              </div>

              {/* Price Range Slider */}
              <div className="flex items-center gap-2">
                <span className="font-mono text-zinc-500 uppercase text-[10px]">Max Price:</span>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="25"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="accent-amber-500 w-24"
                />
                <span className="text-amber-400 font-bold">${maxPrice}</span>
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-zinc-500" />
              <span className="font-mono text-zinc-500 uppercase text-[10px]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-zinc-950 border border-zinc-800 text-zinc-200 py-1.5 px-2.5 rounded-lg text-xs focus:outline-none focus:border-amber-500"
              >
                <option value="featured">Featured Collection</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

          </div>

        </div>
      </div>

      {/* Product Cards Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center text-zinc-400 space-y-2">
          <p className="text-base font-semibold">No garments match your selected criteria.</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedStyle('all');
              setMaxPrice(1000);
              setSearchQuery('');
            }}
            className="text-xs text-amber-400 underline font-mono"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);

            return (
              <div 
                key={product.id}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:border-indigo-500/50 transition-all group flex flex-col justify-between shadow-xl"
              >
                <div>
                  {/* Image Frame */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-zinc-950 cursor-pointer" onClick={() => onSelectProduct(product)}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />

                    {/* Wishlist Heart Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product.id);
                      }}
                      className="absolute top-3 right-3 p-2 rounded-full bg-zinc-950/80 backdrop-blur-md text-zinc-300 hover:text-indigo-400 transition-colors"
                      aria-label="Wishlist"
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-indigo-400 text-indigo-400' : ''}`} />
                    </button>

                    {/* Tags */}
                    {product.tags?.[0] && (
                      <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-indigo-600 text-[10px] font-mono text-white font-bold tracking-tighter">
                        {product.tags[0]}
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-4 space-y-2 cursor-pointer" onClick={() => onSelectProduct(product)}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase text-zinc-400">
                        {product.category}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-amber-400">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{product.rating}</span>
                        <span className="text-zinc-500 text-[10px]">({product.reviewsCount})</span>
                      </div>
                    </div>

                    <h3 className="font-serif font-bold text-base text-zinc-100 group-hover:text-amber-400 transition-colors line-clamp-1">
                      {product.name}
                    </h3>

                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="pt-2 flex items-center justify-between border-t border-zinc-800/80">
                      <div>
                        <span className="text-base font-extrabold text-zinc-100">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-xs text-zinc-500 line-through ml-2">${product.originalPrice}</span>
                        )}
                      </div>
                      <span className="text-[11px] text-zinc-400 font-mono">
                        {product.color}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="p-4 pt-0 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onPairWithAI(product)}
                    className="py-2 px-2 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/50 text-zinc-300 hover:text-amber-400 text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors"
                  >
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    Pair with AI
                  </button>

                  <button
                    onClick={() => onAddToCart(product.id)}
                    className="py-2 px-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-amber-500/20 active:scale-95"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 fill-zinc-950" />
                    Add to Cart
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </section>
  );
};
