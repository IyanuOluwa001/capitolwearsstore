import React from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Heart, 
  Search, 
  Shirt, 
  Compass, 
  SlidersHorizontal, 
  MessageSquareText, 
  Layers
} from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  wishlistIds: string[];
  onOpenCart: () => void;
  onOpenQuiz: () => void;
  onOpenChat: () => void;
  activeTab: 'home' | 'catalog' | 'quiz' | 'matcher' | 'trends';
  setActiveTab: (tab: 'home' | 'catalog' | 'quiz' | 'matcher' | 'trends') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cart,
  wishlistIds,
  onOpenCart,
  onOpenQuiz,
  onOpenChat,
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
}) => {
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800 text-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <button 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-8 h-8 bg-indigo-500 rounded-sm flex items-center justify-center font-bold text-white text-lg shadow-md group-hover:scale-105 transition-transform">
              C
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tighter uppercase font-sans text-white">
                CAPITOL WEARS
              </span>
              <span className="text-[9px] tracking-widest text-indigo-400 font-mono uppercase -mt-1">
                AI STORE
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-2 text-xs font-medium uppercase tracking-wider font-mono">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 ${
                activeTab === 'home' 
                  ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Recommendations
            </button>

            <button
              onClick={() => setActiveTab('catalog')}
              className={`px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 ${
                activeTab === 'catalog' 
                  ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <Shirt className="w-3.5 h-3.5" />
              Catalog
            </button>

            <button
              onClick={() => setActiveTab('matcher')}
              className={`px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 ${
                activeTab === 'matcher' 
                  ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Wardrobe Matcher
            </button>

            <button
              onClick={() => setActiveTab('trends')}
              className={`px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 ${
                activeTab === 'trends' 
                  ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Trend Radar
            </button>
          </nav>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-3">
          
          {/* AI Engine Version Pill */}
          <div className="hidden lg:block px-3.5 py-1.5 border border-zinc-800 bg-zinc-900 rounded-full text-xs font-mono text-indigo-400">
            AI ENGINE V3.6
          </div>

          {/* Quick AI Quiz Trigger */}
          <button
            onClick={onOpenQuiz}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-indigo-600/30 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 fill-white" />
            Style Quiz
          </button>

          {/* AI Stylist Chat Toggle */}
          <button
            onClick={onOpenChat}
            className="p-2.5 rounded-full text-zinc-300 hover:text-amber-400 hover:bg-zinc-800/80 transition-colors relative"
            title="Ask AI Stylist"
          >
            <MessageSquareText className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          </button>

          {/* Wishlist Indicator */}
          <div className="hidden sm:flex items-center text-zinc-400 p-2 relative">
            <Heart className="w-5 h-5" />
            {wishlistIds.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-amber-500 text-zinc-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistIds.length}
              </span>
            )}
          </div>

          {/* Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 hover:bg-zinc-800 transition-all text-zinc-100 relative"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            {totalCartCount > 0 && (
              <span className="bg-amber-500 text-zinc-950 text-xs font-extrabold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Bar */}
      <div className="flex md:hidden border-t border-zinc-800/60 bg-zinc-950 px-2 py-1.5 justify-around text-xs text-zinc-400">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center py-1 px-2 rounded ${activeTab === 'home' ? 'text-amber-400 font-semibold' : ''}`}
        >
          <Compass className="w-4 h-4 mb-0.5" />
          AI Style
        </button>
        <button
          onClick={() => setActiveTab('catalog')}
          className={`flex flex-col items-center py-1 px-2 rounded ${activeTab === 'catalog' ? 'text-amber-400 font-semibold' : ''}`}
        >
          <Shirt className="w-4 h-4 mb-0.5" />
          Shop
        </button>
        <button
          onClick={() => setActiveTab('matcher')}
          className={`flex flex-col items-center py-1 px-2 rounded ${activeTab === 'matcher' ? 'text-amber-400 font-semibold' : ''}`}
        >
          <Layers className="w-4 h-4 mb-0.5" />
          Matcher
        </button>
        <button
          onClick={() => setActiveTab('trends')}
          className={`flex flex-col items-center py-1 px-2 rounded ${activeTab === 'trends' ? 'text-amber-400 font-semibold' : ''}`}
        >
          <SlidersHorizontal className="w-4 h-4 mb-0.5" />
          Trends
        </button>
        <button
          onClick={onOpenQuiz}
          className="flex flex-col items-center py-1 px-2 rounded text-amber-400 font-medium"
        >
          <Sparkles className="w-4 h-4 mb-0.5" />
          Quiz
        </button>
      </div>
    </header>
  );
};
