export type StyleCategory = 
  | 'smart-casual' 
  | 'business-formal' 
  | 'streetwear' 
  | 'quiet-luxury' 
  | 'resort-wear' 
  | 'minimalist';

export type BodyFit = 'athletic' | 'slender' | 'broad' | 'classic' | 'tall';

export type ColorPalette = 'earth-tones' | 'warm-neutrals' | 'monochrome' | 'cool-grey-navy' | 'rich-jewel';

export type Occasion = 
  | 'wedding-guest' 
  | 'date-night' 
  | 'business-meeting' 
  | 'casual-weekend' 
  | 'rooftop-cocktail' 
  | 'travel-vacation'
  | 'everyday-capsule';

export interface Product {
  id: string;
  name: string;
  category: 'tops' | 'outerwear' | 'pants' | 'footwear' | 'accessories';
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  fabric: string;
  fit: string;
  color: string;
  colorHex: string;
  styleCategories: StyleCategory[];
  occasions: Occasion[];
  tags: string[];
  inStock: boolean;
  rating: number;
  reviewsCount: number;
}

export interface OutfitItemReference {
  productId: string;
  productName: string;
  category: string;
  price: number;
  image: string;
  reasoning: string;
}

export interface RecommendedOutfit {
  id: string;
  title: string;
  vibe: string;
  matchScore: number;
  summary: string;
  occasion: string;
  seasonSuitability: string;
  colorPaletteDescription: string;
  items: OutfitItemReference[];
  totalPrice: number;
  stylingTips: string[];
  groomingAdvice: string;
  layeringGuide?: string;
}

export interface QuizPreferences {
  occasion: Occasion;
  styleCategory: StyleCategory;
  bodyFit: BodyFit;
  colorPreference: ColorPalette;
  budgetTier: 'entry' | 'mid-range' | 'luxury';
  climate: 'warm' | 'mild' | 'chilly' | 'freezing';
  heightWeight?: string;
  additionalNotes?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'stylist';
  text: string;
  timestamp: string;
  suggestedOutfits?: RecommendedOutfit[];
  productLinks?: string[];
}

export interface TrendInsight {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  keyElements: string[];
  heroImage: string;
  recommendedCategory: StyleCategory;
  mustHaveProductIds: string[];
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}
