import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { StyleQuizSection } from './components/StyleQuizSection';
import { RecommendationResults } from './components/RecommendationResults';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { WardrobeMatcherSection } from './components/WardrobeMatcherSection';
import { TrendRadarSection } from './components/TrendRadarSection';
import { StylistChatDrawer } from './components/StylistChatDrawer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';

import { PRODUCTS, PRESET_OUTFITS } from './data/products';
import { Product, RecommendedOutfit, CartItem, QuizPreferences } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'catalog' | 'quiz' | 'matcher' | 'trends'>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod-1', 'prod-6']);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [checkoutDiscount, setCheckoutDiscount] = useState<number>(0);

  const [outfits, setOutfits] = useState<RecommendedOutfit[]>(PRESET_OUTFITS);
  const [stylingOverview, setStylingOverview] = useState<string>(
    "Curated soft tailoring and quiet luxury ensembles tailored for warm evenings, creative meetings, and elevated date nights."
  );
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState<boolean>(false);

  // Handle quiz submission or custom prompt generation
  const handleGenerateRecommendations = async (prefsOrPrompt: QuizPreferences | string) => {
    setIsLoadingRecommendations(true);
    try {
      const payload = typeof prefsOrPrompt === 'string' 
        ? { customPrompt: prefsOrPrompt }
        : prefsOrPrompt;

      const response = await fetch('/api/style-recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.outfits && data.outfits.length > 0) {
        setOutfits(data.outfits);
      }
      if (data.stylingOverview) {
        setStylingOverview(data.stylingOverview);
      }

      setActiveTab('home');
      setIsQuizOpen(false);

      // Smooth scroll down to recommendations
      window.scrollTo({ top: 500, behavior: 'smooth' });
    } catch (err) {
      console.error('Failed to generate style recommendations:', err);
    } finally {
      setIsLoadingRecommendations(false);
    }
  };

  // Cart operations
  const handleAddToCart = (productId: string, size: string = 'M') => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.product.id === productId && item.selectedSize === size);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [...prev, { product, selectedSize: size, selectedColor: product.color, quantity: 1 }];
      }
    });

    setIsCartOpen(true);
  };

  const handleAddFullOutfitToCart = (outfit: RecommendedOutfit) => {
    outfit.items.forEach(item => {
      const product = PRODUCTS.find(p => p.id === item.productId);
      if (product) {
        handleAddToCart(product.id, 'M');
      }
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, size: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId && item.selectedSize === size) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveCartItem = (productId: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.selectedSize === size)));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const handlePairWithAI = (product: Product) => {
    // Open Wardrobe Matcher with product description pre-filled
    setActiveTab('matcher');
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  const handleAskAIAboutItem = (product: Product) => {
    setSelectedProduct(null);
    setIsChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-amber-500 selection:text-zinc-950">
      
      {/* Navbar */}
      <Navbar
        cart={cart}
        wishlistIds={wishlistIds}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Page Views */}
      <main className="flex-1">
        
        {/* VIEW 1: HOME (Hero + AI Recommendations + Featured Store) */}
        {activeTab === 'home' && (
          <div className="space-y-8">
            <HeroBanner
              onStartQuiz={() => setIsQuizOpen(true)}
              onCustomGenerate={(prompt) => handleGenerateRecommendations(prompt)}
              isLoading={isLoadingRecommendations}
            />

            <RecommendationResults
              outfits={outfits}
              stylingOverview={stylingOverview}
              onAddProductToCart={(id) => handleAddToCart(id)}
              onAddFullOutfitToCart={handleAddFullOutfitToCart}
              onOpenProductModal={(id) => {
                const prod = PRODUCTS.find(p => p.id === id);
                if (prod) setSelectedProduct(prod);
              }}
              onRegenerate={() => setIsQuizOpen(true)}
              isLoading={isLoadingRecommendations}
            />

            {/* Featured Store Section */}
            <div className="border-t border-zinc-900 pt-8">
              <ProductCatalog
                products={PRODUCTS}
                onSelectProduct={setSelectedProduct}
                onAddToCart={(id) => handleAddToCart(id)}
                onToggleWishlist={handleToggleWishlist}
                wishlistIds={wishlistIds}
                onPairWithAI={handlePairWithAI}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            </div>
          </div>
        )}

        {/* VIEW 2: CATALOG */}
        {activeTab === 'catalog' && (
          <ProductCatalog
            products={PRODUCTS}
            onSelectProduct={setSelectedProduct}
            onAddToCart={(id) => handleAddToCart(id)}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onPairWithAI={handlePairWithAI}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {/* VIEW 3: WARDROBE MATCHER */}
        {activeTab === 'matcher' && (
          <WardrobeMatcherSection
            onAddToCart={(id) => handleAddToCart(id)}
            onOpenProductModal={(id) => {
              const prod = PRODUCTS.find(p => p.id === id);
              if (prod) setSelectedProduct(prod);
            }}
          />
        )}

        {/* VIEW 4: TREND RADAR */}
        {activeTab === 'trends' && (
          <TrendRadarSection
            onSelectCategory={() => setActiveTab('catalog')}
            onOpenProductModal={(id) => {
              const prod = PRODUCTS.find(p => p.id === id);
              if (prod) setSelectedProduct(prod);
            }}
          />
        )}

      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Slide-over Drawers */}

      {/* Style Quiz Modal */}
      <StyleQuizSection
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onSubmitQuiz={(prefs) => handleGenerateRecommendations(prefs)}
        isLoading={isLoadingRecommendations}
      />

      {/* Product Details Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(id, size) => {
          handleAddToCart(id, size);
          setSelectedProduct(null);
        }}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onAskAIAboutItem={handleAskAIAboutItem}
      />

      {/* AI Stylist Consultation Chat Drawer */}
      <StylistChatDrawer
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onOpenProductModal={(id) => {
          const prod = PRODUCTS.find(p => p.id === id);
          if (prod) setSelectedProduct(prod);
        }}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={(discount) => {
          setCheckoutDiscount(discount);
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        discountAmount={checkoutDiscount}
        onClearCart={() => setCart([])}
      />

    </div>
  );
}
