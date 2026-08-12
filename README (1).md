# Capitol Wears — Product Requirements Document (PRD)

**Status:** Draft v1.0
**Owner:** Capitol Wears
**Product Lead:** Iyanuoluwa Emmanuel Adejare
**Last Updated:** August 10, 2026

---

## 1. Executive Summary

Capitol Wears is an AI-powered fashion marketplace and styling platform that connects fashion consumers with sellers and designers through personalized outfit recommendations, an AI-driven outfit generator, trend forecasting, and on-demand AI stylist consultation. The platform operates as a two-sided marketplace:

- **B2C (Consumer):** Personalized style discovery, curated storefronts, a full browsable catalogue of fashion items with wishlist support, and an AI "Wardrobe Matcher" that builds complete outfits around items users already own.
- **B2B (Seller/Designer):** A storefront and listing platform for fashion sellers, designers, and boutiques to reach a large, style-engaged buyer base and contribute expert-curated outfit pairings.

---

## 2. Problem Statement

Fashion consumers face three recurring frictions:

1. **Decision fatigue** — too many options, not enough guidance on what actually suits them, their budget, or the occasion.
2. **Fragmented discovery** — finding matching pieces (shoes, accessories, outerwear) for an item they already own requires browsing multiple stores with no unifying recommendation layer.
3. **Trust gap with sellers** — independent designers and boutique sellers struggle to reach engaged buyers without the marketing budget of large retailers, and buyers struggle to discover quality independent sellers.

Capitol Wears addresses this by pairing AI-driven personalization with human fashion expertise (sellers/stylists), reducing guesswork on both the buying and selling sides.

---

## 3. Goals & Objectives

| Goal | Description | Success Signal |
|---|---|---|
| Personalization at scale | Every user gets a store/feed tailored to their taste and budget | ≥60% of users engage with personalized recommendations weekly |
| Seamless outfit completion | Users can go from "I own this" to "I can buy the rest of the look" in minutes | Wardrobe Matcher → cart conversion ≥15% |
| Seller growth & liquidity | Give sellers real distribution and tools to merchandise expertly | 500+ active sellers within 6 months of B2B launch |
| Trust & quality signal | Ratings and curation build a reliable "Fashion Chart" | ≥70% of completed purchases receive a rating |
| Sustainable monetization | Platform generates revenue via commission, subscriptions, and promoted placement | Positive unit economics by month 12 |

---

## 4. Target Users & Personas

**Primary market:** Fashion lovers — broadly defined as style-conscious consumers across casual, corporate, and cultural/ceremonial (e.g., Aso-ebi) wear categories.

### B2C Personas
- **The Curator (Sarah, 27):** Enjoys fashion but doesn't have time to browse endlessly. Wants outfits assembled for her based on taste and budget.
- **The Builder (Tunde, 31):** Owns a few key pieces (e.g., a good pair of sneakers) and wants to build complete looks around them.
- **The Occasion Shopper (Amaka, 34):** Needs a complete, culturally-specific outfit (e.g., Aso-ebi) for an event and wants expert-vetted pairing.

### B2B Personas
- **The Independent Designer (Chidi):** Makes custom pieces, needs a distribution channel beyond Instagram/word-of-mouth.
- **The Boutique Owner (Ngozi):** Sells curated multi-brand inventory (shoes, watches, accessories) and wants to be discovered by relevant buyers.
- **The Stylist-Seller:** Has fashion expertise and wants to monetize outfit curation, not just products.

---

## 5. Scope

### 5.1 Customer-Facing Solution (B2C)

#### 5.1.1 Onboarding & Preference Profile
- Sign up via email, phone, or social login.
- Style quiz capturing: preferred styles (casual, corporate, streetwear, traditional/cultural, etc.), body type/fit preferences, color preferences, budget range, size profile, and occasion needs.
- Preference profile is editable at any time and evolves based on behavior (views, purchases, ratings, skipped items).

#### 5.1.2 Personalized Store / Feed
- AI-curated storefront generated per user based on preference profile, purchase history, and ratings.
- Feed refreshes based on new inventory, trend signals, and seasonality.
- Budget filter always respected — recommendations stay within the user's stated range unless explicitly overridden.

#### 5.1.3 Catalogue Browsing & Wishlist
- Full browsable catalogue of all fashion items across sellers, filterable by category, price, size, color, and occasion, independent of the personalized feed.
- Users can search the catalogue directly and add any item to a **Wishlist** for later purchase, regardless of whether it appears in their personalized recommendations.
- Wishlist items feed back into the recommendation engine (signal of intent/taste) and can trigger price-drop or restock notifications.

#### 5.1.4 Wardrobe Matcher (Core AI Feature)
- User inputs or photographs an item they own (e.g., "black leather jacket").
- AI generates a complete outfit (e.g., matching footwear, bottoms, accessories) sourced from live seller inventory.
- Each suggested piece links directly to a purchasable listing.
- Users can swap out individual AI-suggested pieces and regenerate alternatives.
- Fallback: if no exact inventory match exists, AI suggests the closest available alternatives with a similarity indicator.

#### 5.1.5 AI Stylist Consultation
- Conversational AI stylist (chat-based) for outfit advice, event-specific styling (e.g., "what should I wear to a corporate dinner"), and Q&A on fit/trend/color.
- Can hand off to a human stylist (premium tier) for complex or high-stakes styling (e.g., weddings).

#### 5.1.6 Trend Forecasts
- AI-surfaced trend content (seasonal colors, styles, cultural fashion moments) personalized to user's region and taste.
- Sellers can tag listings against active trends to increase discoverability.

#### 5.1.7 Ratings & Fashion Chart
- Post-purchase rating flow (product quality, fit accuracy, styling accuracy).
- Ratings roll up into a **Fashion Chart** — a public leaderboard/ranking of top-rated stores and sellers, filterable by category (e.g., top Aso-ebi sellers, top sneaker sellers).
- Ratings influence future personalized recommendations and seller visibility.
- Users maintain a personal "Store Preference List" (saved/favorited sellers and items).

### 5.2 Client-Facing Solution (B2B)

#### 5.2.1 Seller Onboarding
- Business/designer signup with verification (business registration optional at MVP, recommended at scale).
- Storefront setup: branding, category selection, shipping/delivery terms, return policy.

#### 5.2.2 Product Listings
- Individual product upload with images, price, sizes, materials, category tags (e.g., Luxury Watches, Corporate Shoes, Aso-ebi Wears, Jeans, Sneakers, General Footwear).
- Bulk upload support (CSV) for larger sellers.
- Inventory and stock-level management.

#### 5.2.3 Wardrobe Curation Tools
- Sellers/stylists can bundle their own or cross-store products into curated "looks," submitted for inclusion in the AI's outfit-matching pool.
- Curated looks can be tagged to trends and occasions.
- Curated looks that perform well (high match/purchase rate) increase seller visibility.

#### 5.2.4 Sales & Distribution
- Access to the platform's full buyer base ("millions of ready buyers" — aspirational at scale, framed accordingly in go-to-market).
- Seller dashboard: orders, revenue, ratings, and Fashion Chart standing.
- Optional promoted placement / featured listings (monetization lever).

---

## 6. Core AI Components

| Component | Function | Key Inputs | Key Outputs |
|---|---|---|---|
| Recommendation Engine | Powers personalized storefront/feed | Preference profile, behavior, ratings | Ranked product feed |
| Wardrobe Matcher Model | Builds full outfits from a single item | Item description/image, live inventory, budget | Multi-item outfit with purchase links |
| AI Stylist (Conversational) | Answers styling questions, gives outfit advice | User query, preference profile, context (occasion) | Conversational recommendations |
| Trend Forecasting Model | Surfaces emerging/seasonal trends | Sales velocity, seller uploads, external fashion signals | Trend tags, seasonal collections |
| Fashion Chart Ranking | Aggregates ratings into rankings | Purchase ratings, review data | Store/seller leaderboard |

**Note:** Trend forecasting and AI stylist responses should be clearly labeled as AI-generated guidance, not professional/certified styling advice, to manage user expectations.

---

## 7. Key User Flows

1. **New User Onboarding → First Purchase**
   Sign up → Style quiz → Personalized store generated → Browse/save items → Purchase → Rate.

2. **Wardrobe Matcher Flow**
   User enters/photographs owned item → AI generates outfit → User reviews/swaps pieces → Adds to cart → Checkout.

3. **AI Stylist Flow**
   User opens stylist chat → Describes occasion/need → AI recommends outfit(s) from live inventory → User accepts recommendation or requests refinement → (Optional) escalate to human stylist.

4. **Seller Onboarding → First Sale**
   Sign up → Verify → Set up storefront → Upload products → (Optional) submit curated looks → Product surfaced in recommendations/Wardrobe Matcher → Sale → Rating received.

---

## 8. Success Metrics (KPIs)

**B2C**
- Weekly active users (WAU) engaging with personalized feed
- Wardrobe Matcher usage rate and match-to-cart conversion
- AI Stylist session-to-purchase conversion
- Average user rating submission rate post-purchase
- Repeat purchase rate

**B2B**
- Number of active sellers and listings
- Seller time-to-first-sale
- Curated-look adoption rate (% of sellers submitting looks)
- Seller retention (month-over-month)

**Platform Health**
- Match quality score (user-reported relevance of AI recommendations)
- Fashion Chart engagement (views, filters used)
- GMV (Gross Merchandise Value) and take rate

---

## 9. Monetization Strategy

- **Commission on sales** — percentage fee per transaction (primary revenue driver).
- **Seller subscription tiers** — enhanced analytics, bulk upload, priority placement.
- **Promoted listings/featured looks** — sellers pay to boost visibility in feed or Wardrobe Matcher results.
- **Premium consumer tier** — access to human stylist consultations, early trend access, exclusive drops.

---

## 10. Non-Functional Requirements

- **Performance:** Wardrobe Matcher and AI Stylist responses returned within acceptable conversational latency (target: <3s for outfit generation).
- **Scalability:** Recommendation and matching systems must scale with growing catalog size without significant degradation in relevance.
- **Data Privacy:** Preference and body/size data must be securely stored and never sold to third parties; compliance with the Nigeria Data Protection Act (NDPA)/NDPR at launch, with GDPR-equivalent readiness for future international expansion.
- **Trust & Safety:** Seller verification, listing moderation, and dispute resolution process for order/rating disputes.
- **Accessibility:** Mobile-first design given target market; must be responsive and performant on low-to-mid bandwidth connections.
- **Localization:** Launch market is Nigeria — support for Nigeria-specific categories (e.g., Aso-ebi), Naira (₦) as the default currency, and major Nigerian languages/regions for marketing and support content, with architecture designed to extend to additional markets post-launch.

---

## 11. Risks & Open Questions

| Risk | Mitigation |
|---|---|
| Cold-start problem — limited inventory at launch weakens AI matching quality | Seed platform with curated seller partnerships pre-launch; manually curate initial outfit combinations |
| AI outfit suggestions feel generic or culturally inaccurate | Involve human stylists/sellers in curation loop, especially for culturally specific categories like Aso-ebi |
| Seller trust/quality inconsistency | Verification, rating transparency, and dispute resolution process |
| Rating manipulation (fake ratings) | Verified-purchase-only ratings, anomaly detection on rating patterns |
| "Millions of ready buyers" claim is aspirational pre-launch | Adjust B2B messaging to reflect actual traction at each growth stage |

**Open questions for stakeholder input:**
- Initial launch market/geography: **Resolved — Nigeria (single-country launch).**
- Will human stylist consultation be available at MVP or introduced in a later phase?
- What are acceptable commission rates for sellers at launch to drive adoption?

---

## 12. Phased Roadmap

### Phase 1 — MVP
- User signup, preference profile, basic personalized feed
- Seller signup, product listing (manual upload)
- Wardrobe Matcher (v1, text-input based)
- Basic ratings and Store Preference List

### Phase 2 — Growth
- AI Stylist chat consultation
- Trend forecasting module
- Fashion Chart public leaderboard
- Curated Wardrobe Curation tools for sellers
- Bulk upload for sellers

### Phase 3 — Scale
- Image-based Wardrobe Matcher input
- Human stylist escalation (premium tier)
- Promoted listings and seller subscription tiers
- Advanced analytics dashboards for sellers

---

## 13. Out of Scope (for MVP)

- Human stylist consultation (introduced in later phase)
- Image-based item recognition for Wardrobe Matcher (MVP uses text-input)
- International multi-currency support beyond launch market
- Seller financing/inventory lending tools

---

## 14. Glossary

- **Wardrobe Matcher:** AI feature that generates a complete outfit from a single user-owned item.
- **Fashion Chart:** Public ranking of sellers/stores based on aggregated user ratings.
- **Store Preference List:** A user's personal saved/favorited list of stores and items.
- **Curated Look:** A seller- or stylist-assembled outfit bundle submitted for inclusion in AI recommendations.
