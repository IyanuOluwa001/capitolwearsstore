import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { PRODUCTS } from './src/data/products.js';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initializer for Gemini client
let genAIClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is missing from environment variables.');
    }
    genAIClient = new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAIClient;
}

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', store: 'AURA Menswear & AI Stylist' });
});

// Get catalog products
app.get('/api/products', (req, res) => {
  res.json({ products: PRODUCTS });
});

// Endpoint: Generate Personalized AI Style Recommendations
app.post('/api/style-recommendations', async (req, res) => {
  try {
    const {
      occasion,
      styleCategory,
      bodyFit,
      colorPreference,
      budgetTier,
      climate,
      heightWeight,
      additionalNotes,
      customPrompt
    } = req.body;

    const catalogSummary = PRODUCTS.map(p => ({
      id: p.id,
      name: p.name,
      category: p.category,
      price: p.price,
      color: p.color,
      fabric: p.fabric,
      fit: p.fit,
      styleCategories: p.styleCategories,
      occasions: p.occasions
    }));

    const systemInstruction = `You are AURA, a world-class luxury menswear personal stylist and male fashion director. 
You offer tailored, highly refined outfit ensemble recommendations.
You MUST choose real items from the provided catalog where possible (referencing their EXACT id, name, category, and price), and complement them with styling rationale.
Create 2 or 3 distinct complete outfit ensembles (Top, Outerwear/Jacket, Pants/Trousers, Footwear) suited to the user's specific request.`;

    const userPromptText = `Please generate personalized menswear outfit recommendations based on these preferences:
- Occasion: ${occasion || 'Versatile / Everyday'}
- Style Aesthetic: ${styleCategory || 'Smart Casual'}
- Body Fit / Silhouette: ${bodyFit || 'Classic'}
- Color Preference: ${colorPreference || 'Earth Tones'}
- Climate / Weather: ${climate || 'Mild'}
- Budget Tier: ${budgetTier || 'Mid-Range'}
${heightWeight ? `- User Dimensions/Fit Notes: ${heightWeight}` : ''}
${additionalNotes ? `- Specific Request: ${additionalNotes}` : ''}
${customPrompt ? `- Custom User Directive: ${customPrompt}` : ''}

Available Catalog Products to assemble from:
${JSON.stringify(catalogSummary, null, 2)}`;

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: userPromptText,
      config: {
        systemInstruction,
        temperature: 0.7,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            stylingOverview: {
              type: Type.STRING,
              description: 'Executive summary from the stylist on why these lookbooks suit the user.'
            },
            outfits: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  vibe: { type: Type.STRING },
                  matchScore: { type: Type.INTEGER },
                  summary: { type: Type.STRING },
                  occasion: { type: Type.STRING },
                  seasonSuitability: { type: Type.STRING },
                  colorPaletteDescription: { type: Type.STRING },
                  totalPrice: { type: Type.NUMBER },
                  items: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        productId: { type: Type.STRING },
                        productName: { type: Type.STRING },
                        category: { type: Type.STRING },
                        price: { type: Type.NUMBER },
                        reasoning: { type: Type.STRING }
                      },
                      required: ['productId', 'productName', 'category', 'price', 'reasoning']
                    }
                  },
                  stylingTips: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  groomingAdvice: { type: Type.STRING },
                  layeringGuide: { type: Type.STRING }
                },
                required: ['id', 'title', 'vibe', 'matchScore', 'summary', 'items', 'stylingTips', 'groomingAdvice']
              }
            }
          },
          required: ['stylingOverview', 'outfits']
        }
      }
    });

    const responseText = response.text || '{}';
    const parsedData = JSON.parse(responseText);

    // Enrich items with catalog images and full product details
    if (parsedData.outfits && Array.isArray(parsedData.outfits)) {
      parsedData.outfits = parsedData.outfits.map((outfit: any) => {
        let computedTotal = 0;
        const enrichedItems = outfit.items.map((item: any) => {
          const catalogProd = PRODUCTS.find(p => p.id === item.productId) ||
            PRODUCTS.find(p => p.name.toLowerCase().includes(item.productName.toLowerCase().slice(0, 10)));
          if (catalogProd) {
            computedTotal += catalogProd.price;
            return {
              ...item,
              productId: catalogProd.id,
              productName: catalogProd.name,
              price: catalogProd.price,
              image: catalogProd.image
            };
          }
          computedTotal += item.price || 150;
          return {
            ...item,
            image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80'
          };
        });
        return {
          ...outfit,
          totalPrice: computedTotal > 0 ? computedTotal : outfit.totalPrice,
          items: enrichedItems
        };
      });
    }

    res.json(parsedData);
  } catch (error: any) {
    console.error('Error generating style recommendations:', error);
    res.status(500).json({
      error: 'Failed to generate style recommendations',
      details: error?.message || 'Gemini API call failed'
    });
  }
});

// Endpoint: Interactive Stylist AI Chat
app.post('/api/stylist-chat', async (req, res) => {
  try {
    const { messages, userPrompt } = req.body;

    const catalogBrief = PRODUCTS.map(p => `${p.name} ($${p.price}) - ${p.color}, ${p.fabric}, Category: ${p.category}`).join('\n');

    const systemInstruction = `You are AURA AI, an elite, articulate male fashion stylist and sartorial consultant.
Your tone is sophisticated, modern, encouraging, and highly knowledgeable about menswear rules (fit, drape, color wheels, dress codes, fabric care, fragrance layering, and contemporary male aesthetic trends).
Provide concise, actionable style guidance. Whenever relevant, mention specific items from the AURA catalog.

Catalog Items Available:
${catalogBrief}`;

    const formattedContents = (messages || []).map((m: any) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    if (userPrompt) {
      formattedContents.push({
        role: 'user',
        parts: [{ text: userPrompt }]
      });
    }

    const ai = getGeminiClient();
    const chat = ai.chats.create({
      model: 'gemini-3.6-flash',
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });

    const response = await chat.sendMessage({
      message: userPrompt || 'What are the top 3 staple items every modern man should own this season?'
    });

    res.json({
      reply: response.text,
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Error in stylist chat:', error);
    res.status(500).json({
      error: 'Stylist consultation service currently unavailable.',
      details: error?.message
    });
  }
});

// Endpoint: Wardrobe Matcher / Image Analyzer
app.post('/api/analyze-item', async (req, res) => {
  try {
    const { imageBase64, itemDescription } = req.body;

    const catalogSummary = PRODUCTS.map(p => ({
      id: p.id,
      name: p.name,
      category: p.category,
      price: p.price,
      color: p.color,
      fabric: p.fabric
    }));

    const systemInstruction = `You are AURA's AI Wardrobe & Fitting Room Specialist. 
Analyze the provided garment image or text description, identify its item type, color, tone, formality, and fabric texture.
Then select complementary items from the AURA store catalog to create 2 complete outfits around this piece.`;

    const contentsParts: any[] = [];
    if (imageBase64) {
      // Clean base64 header if present
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
      contentsParts.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: cleanBase64
        }
      });
    }

    contentsParts.push({
      text: `Analyze this item and construct matching outfits using our AURA catalog items:
Item Description: ${itemDescription || 'Garment submitted by user'}

AURA Catalog:
${JSON.stringify(catalogSummary, null, 2)}`
    });

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: { parts: contentsParts },
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detectedItemAnalysis: {
              type: Type.OBJECT,
              properties: {
                itemType: { type: Type.STRING },
                dominantColors: { type: Type.ARRAY, items: { type: Type.STRING } },
                formalityLevel: { type: Type.STRING },
                versatilityRating: { type: Type.STRING },
                stylingNote: { type: Type.STRING }
              },
              required: ['itemType', 'dominantColors', 'formalityLevel', 'stylingNote']
            },
            outfitPairings: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  vibe: { type: Type.STRING },
                  itemsToPair: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        productId: { type: Type.STRING },
                        productName: { type: Type.STRING },
                        reasonForPairing: { type: Type.STRING }
                      },
                      required: ['productId', 'productName', 'reasonForPairing']
                    }
                  },
                  expertTip: { type: Type.STRING }
                },
                required: ['title', 'vibe', 'itemsToPair', 'expertTip']
              }
            }
          },
          required: ['detectedItemAnalysis', 'outfitPairings']
        }
      }
    });

    const parsedData = JSON.parse(response.text || '{}');

    // Attach product images and details
    if (parsedData.outfitPairings) {
      parsedData.outfitPairings.forEach((pairing: any) => {
        pairing.itemsToPair = pairing.itemsToPair.map((item: any) => {
          const prod = PRODUCTS.find(p => p.id === item.productId) || PRODUCTS[0];
          return {
            ...item,
            productId: prod.id,
            productName: prod.name,
            price: prod.price,
            image: prod.image,
            category: prod.category
          };
        });
      });
    }

    res.json(parsedData);
  } catch (error: any) {
    console.error('Error analyzing wardrobe item:', error);
    res.status(500).json({ error: 'Failed to analyze wardrobe item.', details: error?.message });
  }
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AURA Male Fashion Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
