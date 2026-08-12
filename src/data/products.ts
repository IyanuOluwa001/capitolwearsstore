import { Product, RecommendedOutfit, TrendInsight } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Italian Merino Wool Turtleneck',
    category: 'tops',
    price: 185,
    originalPrice: 220,
    image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80',
    description: 'Spun from extra-fine 19.5 micron Italian Merino wool. Unrivaled warmth-to-weight ratio with a sleek ribbed collar and cuffs.',
    fabric: '100% Extra Fine Italian Merino Wool',
    fit: 'Slim Tailored Fit',
    color: 'Oatmeal Milk',
    colorHex: '#D3C5B4',
    styleCategories: ['quiet-luxury', 'smart-casual', 'minimalist'],
    occasions: ['date-night', 'rooftop-cocktail', 'everyday-capsule'],
    tags: ['Best Seller', 'Merino Wool', 'Layering Essential'],
    inStock: true,
    rating: 4.9,
    reviewsCount: 128
  },
  {
    id: 'prod-2',
    name: 'Unstructured Double-Breasted Silk-Blend Blazer',
    category: 'outerwear',
    price: 495,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    description: 'Handcrafted in Naples with soft shoulders and an unlined interior for effortless drape. Perfect for elevated evening wear and warm climates.',
    fabric: '70% Fine Wool, 30% Mulberry Silk',
    fit: 'Modern Relaxed Structured Fit',
    color: 'Midnight Navy',
    colorHex: '#1B263B',
    styleCategories: ['quiet-luxury', 'business-formal', 'smart-casual'],
    occasions: ['rooftop-cocktail', 'business-meeting', 'wedding-guest'],
    tags: ['Naples Tailoring', 'Silk Blend', 'Statement Piece'],
    inStock: true,
    rating: 5.0,
    reviewsCount: 84
  },
  {
    id: 'prod-3',
    name: 'Single-Pleat Tapered Wool Trousers',
    category: 'pants',
    price: 215,
    image: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=800&q=80',
    description: 'Designed with a relaxed hip, subtle single pleat, and clean taper to the ankle. Features an adjustable side tab waist.',
    fabric: '100% Super 110s Tropical Wool',
    fit: 'Tapered Pleated Fit',
    color: 'Charcoal Slate',
    colorHex: '#3A3D40',
    styleCategories: ['quiet-luxury', 'business-formal', 'minimalist'],
    occasions: ['business-meeting', 'date-night', 'rooftop-cocktail'],
    tags: ['Side-Tabs', 'Pleated', 'Wrinkle Resistant'],
    inStock: true,
    rating: 4.8,
    reviewsCount: 96
  },
  {
    id: 'prod-4',
    name: 'Hand-Burnished Calfskin Penny Loafers',
    category: 'footwear',
    price: 340,
    originalPrice: 380,
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80',
    description: 'Goodyear welted with hand-patinated full-grain calfskin leather. Blake stitched leather sole for glove-like comfort.',
    fabric: 'Full-Grain Italian Calfskin Leather',
    fit: 'True to European Sizing',
    color: 'Espresso Mahogany',
    colorHex: '#4A2E2B',
    styleCategories: ['quiet-luxury', 'smart-casual', 'business-formal'],
    occasions: ['date-night', 'wedding-guest', 'rooftop-cocktail'],
    tags: ['Hand-Burnished', 'Goodyear Welt', 'Timeless Icon'],
    inStock: true,
    rating: 4.9,
    reviewsCount: 210
  },
  {
    id: 'prod-5',
    name: 'Heavyweight Pima Cotton Crewneck Tee',
    category: 'tops',
    price: 68,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    description: '280 GSM Peruvian Pima Cotton that retains shape through countess wears. Clean dense collar stitch with bound neckline.',
    fabric: '100% Long-Staple Peruvian Pima Cotton',
    fit: 'Tailored Boxy Fit',
    color: 'Crisp Off-White',
    colorHex: '#FAF8F5',
    styleCategories: ['minimalist', 'streetwear', 'smart-casual', 'resort-wear'],
    occasions: ['casual-weekend', 'everyday-capsule', 'travel-vacation'],
    tags: ['Essential', '280 GSM', 'Pre-shrunk'],
    inStock: true,
    rating: 4.7,
    reviewsCount: 342
  },
  {
    id: 'prod-6',
    name: 'Italian Calf Suede Overshirt Jacket',
    category: 'outerwear',
    price: 620,
    image: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80',
    description: 'Velvety goat suede from Tuscany with real horn buttons and double chest flap pockets. Perfect weight for trans-seasonal layering.',
    fabric: '100% Italian Goat Suede, Cupro Lining',
    fit: 'Straight Tailored Overshirt Fit',
    color: 'Tobacco Tan',
    colorHex: '#8C5A3A',
    styleCategories: ['quiet-luxury', 'smart-casual', 'minimalist'],
    occasions: ['date-night', 'casual-weekend', 'travel-vacation'],
    tags: ['Tuscan Suede', 'Luxury Layering', 'Horn Buttons'],
    inStock: true,
    rating: 5.0,
    reviewsCount: 62
  },
  {
    id: 'prod-7',
    name: 'Selvedge Heavy Cotton Tapered Chinos',
    category: 'pants',
    price: 160,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80',
    description: 'Woven on vintage shuttle looms in Okayama, Japan. 12oz durable twill that softens with wear while maintaining crisp creases.',
    fabric: '100% Japanese Selvedge Cotton Twill',
    fit: 'Slim Tapered Fit',
    color: 'Warm Taupe Olive',
    colorHex: '#555A48',
    styleCategories: ['smart-casual', 'minimalist', 'streetwear'],
    occasions: ['casual-weekend', 'everyday-capsule', 'travel-vacation'],
    tags: ['Japanese Selvedge', 'Shuttle Loom', 'Durable'],
    inStock: true,
    rating: 4.8,
    reviewsCount: 175
  },
  {
    id: 'prod-8',
    name: 'Minimalist White Nappa Leather Low-Top Sneakers',
    category: 'footwear',
    price: 240,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
    description: 'Clean silhouette crafted from butter-soft Italian Nappa leather. Features Margom rubber cupsole and waxed cotton laces.',
    fabric: 'Italian Nappa Leather & Calfskin Lining',
    fit: 'True to Size',
    color: 'Pure White & Chalk',
    colorHex: '#F4F4F6',
    styleCategories: ['minimalist', 'smart-casual', 'streetwear', 'resort-wear'],
    occasions: ['casual-weekend', 'travel-vacation', 'everyday-capsule'],
    tags: ['Margom Sole', 'Nappa Leather', 'Iconic Minimalist'],
    inStock: true,
    rating: 4.9,
    reviewsCount: 512
  },
  {
    id: 'prod-9',
    name: 'Textured Linen Camp-Collar Resort Shirt',
    category: 'tops',
    price: 145,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
    description: 'Breathable European flax linen with mother-of-pearl buttons and relaxed open collar. Pre-washed for a effortless drape.',
    fabric: '100% Normandy Linen',
    fit: 'Relaxed Resort Fit',
    color: 'Sage Eucalyptus',
    colorHex: '#7C8C7D',
    styleCategories: ['resort-wear', 'smart-casual', 'minimalist'],
    occasions: ['travel-vacation', 'rooftop-cocktail', 'casual-weekend'],
    tags: ['French Linen', 'Camp Collar', 'Breathable'],
    inStock: true,
    rating: 4.7,
    reviewsCount: 89
  },
  {
    id: 'prod-10',
    name: 'Tailored Wool-Cashmere Trench Overcoat',
    category: 'outerwear',
    price: 780,
    originalPrice: 890,
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80',
    description: 'Full-length double-breasted coat in a heavy wool-cashmere blend. Horn buttons, storm flap, and removable belt.',
    fabric: '85% Wool, 15% Cashmere',
    fit: 'Classic Oversized Tailored Fit',
    color: 'Camel Tan',
    colorHex: '#C19A6B',
    styleCategories: ['quiet-luxury', 'business-formal', 'smart-casual'],
    occasions: ['business-meeting', 'date-night', 'rooftop-cocktail'],
    tags: ['Cashmere Blend', 'Statement Coat', 'Horn Hardware'],
    inStock: true,
    rating: 5.0,
    reviewsCount: 41
  },
  {
    id: 'prod-11',
    name: 'Japanese Selvedge Dark Indigo Denim Jeans',
    category: 'pants',
    price: 195,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
    description: '14oz unsanforized raw denim from Kurabo Mills. Red selvedge ID stitch line, hidden back pocket rivets, and customized brass hardware.',
    fabric: '100% Kurabo Japanese Cotton Denim',
    fit: 'Slim Straight Fit',
    color: 'Raw Dark Indigo',
    colorHex: '#1A233A',
    styleCategories: ['smart-casual', 'minimalist', 'streetwear'],
    occasions: ['casual-weekend', 'everyday-capsule', 'date-night'],
    tags: ['Raw Denim', 'Selvedge ID', 'Kurabo Mills'],
    inStock: true,
    rating: 4.9,
    reviewsCount: 167
  },
  {
    id: 'prod-12',
    name: 'Architectural Automatic Chronograph Steel Watch',
    category: 'accessories',
    price: 550,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    description: 'Minimalist 39mm stainless steel case with sapphire crystal glass, matte sunburst dial, and dark espresso Horween leather strap.',
    fabric: '316L Surgical Steel & Horween Shell Cordovan',
    fit: '39mm Case Diameter',
    color: 'Silver & Matte Black',
    colorHex: '#222222',
    styleCategories: ['quiet-luxury', 'business-formal', 'smart-casual', 'minimalist'],
    occasions: ['business-meeting', 'rooftop-cocktail', 'wedding-guest', 'date-night'],
    tags: ['Sapphire Glass', 'Horween Strap', 'Automatic Movement'],
    inStock: true,
    rating: 4.9,
    reviewsCount: 114
  }
];

export const PRESET_OUTFITS: RecommendedOutfit[] = [
  {
    id: 'outfit-quiet-luxury',
    title: 'The Riviera Sunset Soirée',
    vibe: 'Quiet Luxury & Soft Evening Tailoring',
    matchScore: 98,
    summary: 'An effortless blend of soft tailoring and premium textures designed for rooftop drinks or elevated date nights.',
    occasion: 'Rooftop Cocktail / Evening Date',
    seasonSuitability: 'Spring / Summer / Autumn Transition',
    colorPaletteDescription: 'Midnight Navy, Oatmeal Cream, and Espresso Brown',
    items: [
      {
        productId: 'prod-2',
        productName: 'Unstructured Double-Breasted Silk-Blend Blazer',
        category: 'Outerwear',
        price: 495,
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
        reasoning: 'Unlined silk-wool drapes softly without rigid shoulders.'
      },
      {
        productId: 'prod-1',
        productName: 'Italian Merino Wool Turtleneck',
        category: 'Top',
        price: 185,
        image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80',
        reasoning: 'Replaces standard dress shirt with warm textural depth.'
      },
      {
        productId: 'prod-3',
        productName: 'Single-Pleat Tapered Wool Trousers',
        category: 'Pants',
        price: 215,
        image: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=800&q=80',
        reasoning: 'Tapered pleated cut provides elongated proportions.'
      },
      {
        productId: 'prod-4',
        productName: 'Hand-Burnished Calfskin Penny Loafers',
        category: 'Footwear',
        price: 340,
        image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80',
        reasoning: 'Rich mahogany patina grounds the navy-and-cream palette.'
      }
    ],
    totalPrice: 1235,
    stylingTips: [
      'Wear the blazer unbuttoned to show the knit texture of the turtleneck underneath.',
      'Skip socks or wear no-show silk socks for a refined European ankle crop.',
      'Add a subtle gold cuff or minimalist watch.'
    ],
    groomingAdvice: 'Clean cut sideburns with a subtle woody Bergamot or Amber fragrance.'
  },
  {
    id: 'outfit-elevated-minimalist',
    title: 'The Tokyo Gallery Curator',
    vibe: 'Elevated Monochromatic Minimalist',
    matchScore: 95,
    summary: 'Clean structural silhouettes crafted for contemporary urban sophistication, architectural events, and weekend dining.',
    occasion: 'Casual Weekend / Creative Meeting',
    seasonSuitability: 'All Seasons',
    colorPaletteDescription: 'Tobacco Suede, Off-White, Charcoal, and Pure White',
    items: [
      {
        productId: 'prod-6',
        productName: 'Italian Calf Suede Overshirt Jacket',
        category: 'Outerwear',
        price: 620,
        image: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80',
        reasoning: 'Tactile Tuscan suede introduces warmth to minimalist clean lines.'
      },
      {
        productId: 'prod-5',
        productName: 'Heavyweight Pima Cotton Crewneck Tee',
        category: 'Top',
        price: 68,
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
        reasoning: 'Crisp 280 GSM cotton stays crisp and structured under suede.'
      },
      {
        productId: 'prod-7',
        productName: 'Selvedge Heavy Cotton Tapered Chinos',
        category: 'Pants',
        price: 160,
        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80',
        reasoning: 'Tapered Japanese twill offers clean drape with zero excess fabric.'
      },
      {
        productId: 'prod-8',
        productName: 'Minimalist White Nappa Leather Low-Top Sneakers',
        category: 'Footwear',
        price: 240,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
        reasoning: 'Streamlined Margom sole grounds the outfit with pristine polish.'
      }
    ],
    totalPrice: 1088,
    stylingTips: [
      'Roll the sleeves of the overshirt up once to reveal wrist watch.',
      'Ensure trousers break cleanly right above sneaker tongue without stacking.',
      'Combine with matte acetate optical frames for architectural flair.'
    ],
    groomingAdvice: 'Neatly groomed short beard or stubble with fresh vetiver or cedar scent.'
  }
];

export const TREND_INSIGHTS: TrendInsight[] = [
  {
    id: 'trend-quiet-luxury',
    title: 'The Soft Tailoring Revolution',
    subtitle: 'Deconstructed Blazers & Earthy Textures',
    description: 'Stiff shoulder pads and rigid suits are replaced by fluid merino knits, unlined silk blazers, and high-waisted pleated trousers. Modern elegance relies on fabric feel rather than loud branding.',
    keyElements: [
      'Unstructured shoulders & unlined jackets',
      'Merino wool & cashmere turtleneck layering',
      'Natural earth tones: Oatmeal, Sage, Tobacco, Slate',
      'Hand-finished Goodyear leather footwear'
    ],
    heroImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    recommendedCategory: 'quiet-luxury',
    mustHaveProductIds: ['prod-2', 'prod-1', 'prod-3', 'prod-4']
  },
  {
    id: 'trend-elevated-workwear',
    title: 'Tactile Leather & Japanese Selvedge',
    subtitle: 'Functional Craftmanship meets Modern Luxury',
    description: 'Rooted in heritage workwear, elevated with Italian suede overshirts, vintage Shuttle Loom Japanese cotton, and architectural low-top leather footwear.',
    keyElements: [
      'Goat suede and calfskin overshirts',
      'Japanese shuttle loom selvedge twill',
      'Heavyweight 280GSM dense pima tees',
      'Minimalist Italian Nappa sneakers'
    ],
    heroImage: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80',
    recommendedCategory: 'smart-casual',
    mustHaveProductIds: ['prod-6', 'prod-5', 'prod-7', 'prod-8']
  }
];
