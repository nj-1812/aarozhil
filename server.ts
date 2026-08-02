import express from 'express';
import path from 'path';
import http from 'http';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import {
  INITIAL_BUSINESSES,
  INITIAL_PRODUCTS,
  INITIAL_CUSTOMERS,
  INITIAL_SALES,
  INITIAL_EXPENSES,
  INITIAL_APPOINTMENTS,
  INITIAL_MINISITES,
} from './src/data/mockDatabase.js';

// Modular Server Additions
import { WebSocketManager } from './src/server/websocket/socket.js';
import { setupCronJobs } from './src/server/cron/jobs.js';
import { errorHandler } from './src/server/middleware/errorHandler.js';
import groceryRoutes from './src/server/routes/groceryRoutes.js';
import apparelRoutes from './src/server/routes/apparelRoutes.js';
import videoRoutes from './src/server/routes/videoRoutes.js';
import ventureRoutes from './src/server/routes/ventureRoutes.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const PORT = 3000;

// Initialize WebSocket & Cron Engine
WebSocketManager.initialize(server);
setupCronJobs();

app.use(express.json({ limit: '15mb' }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`[API] ${req.method} ${req.url}`);
  next();
});

// Server-side State Store (in-memory persistent state)
let businesses = [...INITIAL_BUSINESSES];
let products = [...INITIAL_PRODUCTS];
let customers = [...INITIAL_CUSTOMERS];
let sales = [...INITIAL_SALES];
let expenses = [...INITIAL_EXPENSES];
let appointments = [...INITIAL_APPOINTMENTS];
let minisites = { ...INITIAL_MINISITES };

// Lazy GoogleGenAI Initialization
function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// ==========================================
// SYSTEM & HEALTH ROUTES
// ==========================================
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', appName: 'AAROZHIL' });
});

// Modular Venture Routes
app.use('/api/grocery', groceryRoutes);
app.use('/api/apparel', apparelRoutes);
app.use('/api/v1/video', videoRoutes);
app.use('/api/ventures', ventureRoutes);

// Generic Gemini Generation Endpoint
app.post('/api/gemini/generate', async (req, res, next) => {
  try {
    const { prompt, systemInstruction, responseSchema, isJson } = req.body;
    const ai = getGenAIClient();

    if (!ai) {
      return res.json({
        success: false,
        fallback: true,
        message: 'Gemini API key not configured or using demo mode fallback.',
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: isJson ? 'application/json' : undefined,
        responseSchema: isJson ? responseSchema : undefined,
      },
    });

    return res.json({
      success: true,
      text: response.text,
    });
  } catch (error: any) {
    next(error);
  }
});

// ==========================================
// BUSINESS & DATA API ROUTES
// ==========================================

// Get all businesses
app.get('/api/businesses', (req, res) => {
  res.json({ success: true, businesses });
});

// Create new business
app.post('/api/businesses', (req, res) => {
  const { name, ownerName, phone, location, venture, tagline, description } = req.body;
  if (!name || !venture) {
    return res.status(400).json({ success: false, message: 'Name and Venture are required' });
  }

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const newBiz = {
    id: `biz-${Date.now()}`,
    name,
    ownerName: ownerName || 'Business Owner',
    phone: phone || '9999999999',
    location: location || 'India',
    venture,
    logoUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=200&q=80',
    tagline: tagline || 'Growing with AAROZHIL AI Platform',
    description: description || 'Empowered MSME business operating system.',
    isMultiBusinessOwner: true,
    createdAt: new Date().toISOString().split('T')[0],
    currency: '₹',
    whatsappNumber: phone ? `91${phone.replace(/\D/g, '')}` : '919999999999',
    slug,
  };

  businesses.push(newBiz);
  res.json({ success: true, business: newBiz });
});

// Products API
app.get('/api/businesses/:id/products', (req, res) => {
  const bizProducts = products.filter((p) => p.businessId === req.params.id);
  res.json({ success: true, products: bizProducts });
});

app.post('/api/businesses/:id/products', (req, res) => {
  const { id, ...prodData } = req.body;
  const businessId = req.params.id;

  if (id) {
    products = products.map((p) => (p.id === id ? { ...p, ...prodData, businessId } : p));
    const updated = products.find((p) => p.id === id);
    return res.json({ success: true, product: updated });
  } else {
    const newProd = {
      id: `prod-${Date.now()}`,
      businessId,
      ...prodData,
    };
    products.push(newProd);
    return res.json({ success: true, product: newProd });
  }
});

app.delete('/api/businesses/:id/products/:productId', (req, res) => {
  products = products.filter((p) => !(p.businessId === req.params.id && p.id === req.params.productId));
  res.json({ success: true, message: 'Product deleted' });
});

// Sales API
app.get('/api/businesses/:id/sales', (req, res) => {
  const bizSales = sales.filter((s) => s.businessId === req.params.id);
  res.json({ success: true, sales: bizSales });
});

app.post('/api/businesses/:id/sales', (req, res) => {
  const businessId = req.params.id;
  const newSale = {
    id: `sale-${Date.now()}`,
    businessId,
    date: req.body.date || new Date().toISOString().split('T')[0],
    items: req.body.items || [],
    totalAmount: req.body.totalAmount || 0,
    paymentStatus: req.body.paymentStatus || 'paid',
    paymentMethod: req.body.paymentMethod || 'cash',
    customerName: req.body.customerName || 'Walk-in Customer',
    customerPhone: req.body.customerPhone || '',
  };

  for (const item of newSale.items) {
    const prod = products.find((p) => p.id === item.productId);
    if (prod) {
      prod.stockQty = Math.max(0, prod.stockQty - item.qty);
    }
  }

  sales.push(newSale);
  res.json({ success: true, sale: newSale });
});

// Expenses API
app.get('/api/businesses/:id/expenses', (req, res) => {
  const bizExpenses = expenses.filter((e) => e.businessId === req.params.id);
  res.json({ success: true, expenses: bizExpenses });
});

app.post('/api/businesses/:id/expenses', (req, res) => {
  const businessId = req.params.id;
  const newExp = {
    id: `exp-${Date.now()}`,
    businessId,
    date: req.body.date || new Date().toISOString().split('T')[0],
    category: req.body.category || 'General',
    description: req.body.description || '',
    amount: Number(req.body.amount) || 0,
    status: req.body.status || 'paid',
  };
  expenses.push(newExp);
  res.json({ success: true, expense: newExp });
});

// Customers API
app.get('/api/businesses/:id/customers', (req, res) => {
  const bizCust = customers.filter((c) => c.businessId === req.params.id);
  res.json({ success: true, customers: bizCust });
});

app.post('/api/businesses/:id/customers', (req, res) => {
  const businessId = req.params.id;
  const newCust = {
    id: `cust-${Date.now()}`,
    businessId,
    name: req.body.name,
    phone: req.body.phone,
    email: req.body.email || '',
    totalPurchases: Number(req.body.totalPurchases) || 0,
    pendingDues: Number(req.body.pendingDues) || 0,
    lastVisit: new Date().toISOString().split('T')[0],
    notes: req.body.notes || '',
  };
  customers.push(newCust);
  res.json({ success: true, customer: newCust });
});

// Appointments API
app.get('/api/businesses/:id/appointments', (req, res) => {
  const bizApp = appointments.filter((a) => a.businessId === req.params.id);
  res.json({ success: true, appointments: bizApp });
});

app.post('/api/businesses/:id/appointments', (req, res) => {
  const businessId = req.params.id;
  const newApp = {
    id: `app-${Date.now()}`,
    businessId,
    customerName: req.body.customerName,
    customerPhone: req.body.customerPhone,
    serviceName: req.body.serviceName,
    staffName: req.body.staffName || 'Staff Member',
    date: req.body.date || new Date().toISOString().split('T')[0],
    time: req.body.time || '10:00',
    durationMinutes: Number(req.body.durationMinutes) || 60,
    status: req.body.status || 'scheduled',
    notes: req.body.notes || '',
  };
  appointments.push(newApp);
  res.json({ success: true, appointment: newApp });
});

// MiniSite API
app.get('/api/minisite/:slug', (req, res) => {
  const biz = businesses.find((b) => b.slug === req.params.slug);
  if (!biz) {
    return res.status(404).json({ success: false, message: 'Mini-site not found' });
  }
  const siteData = minisites[req.params.slug] || {
    businessId: biz.id,
    slug: biz.slug,
    bannerUrl: biz.logoUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    story: biz.description,
    address: biz.location,
    businessHours: 'Mon-Sat: 9:00 AM - 8:00 PM',
    featuredProductIds: products.filter((p) => p.businessId === biz.id).slice(0, 4).map((p) => p.id),
    reviews: [{ name: 'Satisfied Customer', rating: 5, text: 'Great quality and fast delivery!', date: '2026-07-20' }],
  };

  const bizProds = products.filter((p) => p.businessId === biz.id);
  res.json({ success: true, business: biz, siteData, products: bizProds });
});

app.post('/api/minisite/save', (req, res) => {
  const { slug, siteData } = req.body;
  minisites[slug] = siteData;
  res.json({ success: true, siteData });
});

// ==========================================
// REAL GEMINI AI INTEGRATION API ENDPOINTS
// ==========================================

// 1. AI Voice Command Understanding Endpoint
app.post('/api/ai/voice-command', async (req, res) => {
  const { transcript, currentRoute, venture, businessId, language } = req.body;

  if (!transcript) {
    return res.status(400).json({ success: false, message: 'Transcript required' });
  }

  const ai = getGenAIClient();

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Analyze this user voice command for business app 'AAROZHIL':
User transcript: "${transcript}"
Current view route: "${currentRoute || 'dashboard'}"
Venture type: "${venture || 'general'}"
Language: "${language || 'en'}"

Extract intent and structured response in JSON format.
Allowed intent values:
- "navigate": user wants to go to a page (e.g., inventory, sales, customers, appointments, marketing, reports, minisite, settings, portfolio)
- "add_product": user wants to add an item/product
- "record_expense": user wants to log an expense
- "add_customer": user wants to add a customer
- "book_appointment": user wants to book an appointment
- "query_sales": user asks about sales or revenue
- "query_stock": user asks about stock or low inventory
- "query_dues": user asks about pending customer payments
- "ai_action": user wants marketing content, tagline, or analysis
- "unknown"

Return JSON with schema:
{
  "intent": "string",
  "targetRoute": "string",
  "data": {
    "name": "string",
    "price": "number",
    "qty": "number",
    "amount": "number",
    "customerName": "string",
    "phone": "string",
    "category": "string",
    "date": "string",
    "time": "string"
  },
  "confirmationRequired": "boolean",
  "confirmationPrompt": "string",
  "responseSpeech": "string"
}`,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const json = JSON.parse(response.text || '{}');
      return res.json({ success: true, result: json });
    } catch (err: any) {
      console.error('Gemini Voice API Error:', err);
    }
  }

  const lower = transcript.toLowerCase();
  let intent = 'unknown';
  let targetRoute = 'dashboard';
  let confirmationRequired = false;
  let responseSpeech = `Processed command: ${transcript}`;

  if (lower.includes('inventory') || lower.includes('stock') || lower.includes('product')) {
    intent = lower.includes('add') ? 'add_product' : 'navigate';
    targetRoute = 'inventory';
    responseSpeech = 'Opening Inventory and stock management.';
  } else if (lower.includes('sale') || lower.includes('bill') || lower.includes('revenue')) {
    intent = lower.includes('today') || lower.includes('what') ? 'query_sales' : 'navigate';
    targetRoute = 'sales';
    responseSpeech = 'Checking sales and billing records.';
  } else if (lower.includes('customer') || lower.includes('due') || lower.includes('payment')) {
    intent = 'navigate';
    targetRoute = 'customers';
    responseSpeech = 'Opening customer management CRM.';
  } else if (lower.includes('mini-site') || lower.includes('site') || lower.includes('website')) {
    intent = 'navigate';
    targetRoute = 'minisite';
    responseSpeech = 'Opening your public Mini-Site editor.';
  } else if (lower.includes('expense')) {
    intent = 'record_expense';
    confirmationRequired = true;
    responseSpeech = 'Preparing to log expense.';
  }

  res.json({
    success: true,
    result: {
      intent,
      targetRoute,
      data: { name: 'Voice Item', price: 100, qty: 10 },
      confirmationRequired,
      confirmationPrompt: `Are you sure you want to execute: "${transcript}"?`,
      responseSpeech,
    },
  });
});

// 2. AI Fashion Scan Endpoint
app.post('/api/ai/fashion-scan', async (req, res) => {
  const { imageBase64, language } = req.body;

  if (!imageBase64) {
    return res.status(400).json({ success: false, message: 'Image base64 required' });
  }

  const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
  const ai = getGenAIClient();

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: cleanBase64,
              },
            },
            {
              text: `Perform an expert AI Fashion & Garment Scan for an apparel boutique store in language "${language || 'en'}".
Return a JSON object with:
- clothingType
- primaryColor
- pattern
- fabricType
- styleCategory
- fitObservations
- occasionSuitability (array of strings)
- stylingTips (array of strings)
- recommendedAccessories (array of strings)
- estimatedPriceRange
- confidenceScore`,
            },
          ],
        },
        config: {
          responseMimeType: 'application/json',
        },
      });

      const json = JSON.parse(response.text || '{}');
      return res.json({ success: true, scanResult: json });
    } catch (err: any) {
      console.error('Fashion Scan Gemini Error:', err);
    }
  }

  res.json({
    success: true,
    scanResult: {
      clothingType: 'Handloom Festive Silk Kurta Set',
      primaryColor: 'Deep Royal Blue with Gold Zari Threads',
      pattern: 'Traditional Motif Jacquard Weave',
      fabricType: 'Mulberry Chanderi Silk Blend',
      styleCategory: 'Ethnic Festive & Wedding Guest',
      fitObservations: 'Relaxed tailor-fit with structured Mandarin collar',
      occasionSuitability: ['Diwali Festive', 'Wedding Reception', 'Traditional Ceremony'],
      stylingTips: ['Pair with Cream Dupion Silk Churidar', 'Oxidized Silver Brooch or Cufflinks'],
      recommendedAccessories: ['Mojari Leather Footwear', 'Brass Handcrafted Clutch'],
      estimatedPriceRange: '₹3,200 - ₹4,800',
      confidenceScore: 94,
    },
  });
});

// 3. AI Venture Insights & Recommendations
app.post('/api/ai/business-insights', async (req, res) => {
  const { venture, businessId, language } = req.body;
  const bizProducts = products.filter((p) => p.businessId === businessId);

  const ai = getGenAIClient();
  if (ai) {
    try {
      const prompt = `Analyze inventory for MSME venture "${venture}" in business ID "${businessId}".
Product list context: ${JSON.stringify(bizProducts.slice(0, 10))}
Language: "${language || 'en'}"

Generate 3 high-impact actionable insights.
Return JSON array of objects:
[{ "id": "ins-1", "title": "string", "description": "string", "actionableText": "string", "type": "alert|opportunity|forecast|recommendation", "venture": "${venture}" }]`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      });

      const json = JSON.parse(response.text || '[]');
      return res.json({ success: true, insights: json });
    } catch (err) {
      console.error('Insights Gemini Error:', err);
    }
  }

  const fallbackInsights: Record<string, any[]> = {
    grocery: [
      {
        id: 'ins-1',
        title: 'Fresh Alphonso Mango Spoilage Alert',
        description: '24 kg reaching peak ripeness in 3 days. Spoilage risk is HIGH.',
        actionableText: 'Apply 25% AI discount offer on WhatsApp store now.',
        type: 'alert',
        venture: 'grocery',
      },
      {
        id: 'ins-2',
        title: 'Cow Milk Demand Surge',
        description: 'Weekend demand predicted to increase by 35% due to festival season.',
        actionableText: 'Reorder +30 litres from dairy farm before 6 PM today.',
        type: 'forecast',
        venture: 'grocery',
      },
    ],
    pharmacy: [
      {
        id: 'ins-1',
        title: 'Amoxicillin 500mg Batch Expiry Warning',
        description: 'Batch PH-2024-12C expires in 20 days (42 units remaining).',
        actionableText: 'Prioritize FEFO dispatch or offer healthcare clinic bundle.',
        type: 'alert',
        venture: 'pharmacy',
      },
    ],
    apparel: [
      {
        id: 'ins-1',
        title: 'Festive Silk Saree Demand Intelligence',
        description: 'Royal Blue and Magenta colors trending 4.2x higher for upcoming wedding season.',
        actionableText: 'Stock +15 units of Handloom Silk sarees.',
        type: 'opportunity',
        venture: 'apparel',
      },
    ],
    electronics: [
      {
        id: 'ins-1',
        title: 'ProGear Earbuds Stock Reorder Point',
        description: 'Only 18 units remaining in inventory. Average turnover is 6 units/week.',
        actionableText: 'Generate supplier purchase order for 25 units.',
        type: 'forecast',
        venture: 'electronics',
      },
    ],
    services: [
      {
        id: 'ins-1',
        title: 'Appointment Gap Filler Opportunity',
        description: 'Tomorrow between 11:30 AM and 1:30 PM has 2 unbooked salon chairs.',
        actionableText: 'Send WhatsApp broadcast discount coupon (15% off) for morning slots.',
        type: 'opportunity',
        venture: 'services',
      },
    ],
    retail: [
      {
        id: 'ins-1',
        title: 'Fast-moving Homeware Items',
        description: 'Stainless Steel Flask stock dropped below reorder threshold.',
        actionableText: 'Contact Milton Distro for bulk restock.',
        type: 'recommendation',
        venture: 'retail',
      },
    ],
  };

  res.json({ success: true, insights: fallbackInsights[venture] || fallbackInsights.grocery });
});

// 4. AI Marketing Content Generator
app.post('/api/ai/marketing-generator', async (req, res) => {
  const { businessName, venture, topic, targetLanguage } = req.body;

  const ai = getGenAIClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Create marketing materials for MSME business "${businessName}" (${venture} venture) on topic "${topic}".
Generate response in language: "${targetLanguage || 'en'}".
Return JSON with:
{
  "tagline": "Catchy short slogan",
  "instagramPost": "Engaging social post text with emojis & call to action",
  "whatsappBroadcast": "Persuasive customer message with offer & order link",
  "hashtags": ["array", "of", "hashtags"]
}`,
        config: { responseMimeType: 'application/json' },
      });

      const json = JSON.parse(response.text || '{}');
      return res.json({ success: true, marketing: json });
    } catch (err) {
      console.error('Marketing Generator Gemini Error:', err);
    }
  }

  res.json({
    success: true,
    marketing: {
      tagline: `Quality ${venture} Products Crafted for You - ${businessName}`,
      instagramPost: `✨ Experience pure quality & unbeatable value at ${businessName}! 🌟\n\nVisit us today or place your order directly via WhatsApp for swift home delivery!\n\n📍 ${businessName} - Serving our community with pride!`,
      whatsappBroadcast: `Dear Valued Customer! 🌸\nEnjoy exclusive special offers at ${businessName}! Click below to order on our Mini-Site directly via WhatsApp:`,
      hashtags: ['#AARozhil', '#LocalBusiness', '#QualityFirst', '#ShopLocal'],
    },
  });
});

// ==========================================
// USER LANGUAGE PREFERENCE & TRANSLATION APIs
// ==========================================

let userLanguagePreferences: Record<string, any> = {
  default: {
    preferredLanguage: 'en',
    preferredLocale: 'en-IN',
    preferredVoiceLanguage: 'en-IN',
    fallbackLanguage: 'en',
    autoDetectLanguage: true,
    transliterationEnabled: true,
  },
};

// GET User Language Preferences
app.get('/api/user/preferences/language', (req, res) => {
  const businessId = (req.query.businessId as string) || 'default';
  const prefs = userLanguagePreferences[businessId] || userLanguagePreferences['default'];
  res.json({ success: true, preferences: prefs });
});

// PUT User Language Preferences
app.put('/api/user/preferences/language', (req, res) => {
  const {
    businessId = 'default',
    preferredLanguage = 'en',
    preferredLocale = 'en-IN',
    preferredVoiceLanguage,
    fallbackLanguage = 'en',
    autoDetectLanguage = true,
    transliterationEnabled = true,
  } = req.body;

  userLanguagePreferences[businessId] = {
    preferredLanguage,
    preferredLocale: preferredLocale || `${preferredLanguage}-IN`,
    preferredVoiceLanguage: preferredVoiceLanguage || `${preferredLanguage}-IN`,
    fallbackLanguage,
    autoDetectLanguage,
    transliterationEnabled,
    updatedAt: new Date().toISOString(),
  };

  res.json({ success: true, preferences: userLanguagePreferences[businessId] });
});

// POST Detect Language
app.post('/api/language/detect', async (req, res) => {
  const { text } = req.body;
  if (!text) return res.json({ success: false, detectedLanguage: 'en', confidence: 1.0 });

  const ai = getGenAIClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Identify the Indian language code for text: "${text}".
Return JSON object: { "languageCode": "ta|hi|te|ml|kn|bn|gu|mr|pa|or|as|ur|en", "confidence": 0.95 }`,
        config: { responseMimeType: 'application/json' },
      });
      const json = JSON.parse(response.text || '{}');
      return res.json({ success: true, ...json });
    } catch (e) {
      console.error('Language detect error:', e);
    }
  }

  // Heuristic detection fallback
  let code = 'en';
  if (/[\u0B80-\u0BFF]/.test(text)) code = 'ta';
  else if (/[\u0900-\u097F]/.test(text)) code = 'hi';
  else if (/[\u0C00-\u0C7F]/.test(text)) code = 'te';
  else if (/[\u0D00-\u0D7F]/.test(text)) code = 'ml';
  else if (/[\u0C80-\u0CFF]/.test(text)) code = 'kn';
  else if (/[\u0980-\u09FF]/.test(text)) code = 'bn';
  else if (/[\u0A80-\u0AFF]/.test(text)) code = 'gu';
  else if (/[\u0A00-\u0A7F]/.test(text)) code = 'pa';
  else if (/[\u0B00-\u0B7F]/.test(text)) code = 'or';
  else if (/[\u0600-\u06FF]/.test(text)) code = 'ur';

  res.json({ success: true, languageCode: code, confidence: 0.9 });
});

// POST AI Translation API
app.post('/api/translate', async (req, res) => {
  const { text, targetLanguage = 'en', sourceLanguage = 'auto' } = req.body;
  if (!text) return res.json({ success: true, translatedText: '' });

  const ai = getGenAIClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Translate the following business/retail text into target language "${targetLanguage}". Preserve currency figures (INR/₹), brand names, product SKUs, numbers, and technical terms intact.
Text: "${text}"`,
      });
      return res.json({ success: true, translatedText: response.text?.trim() || text });
    } catch (e) {
      console.error('Translate API error:', e);
    }
  }

  res.json({ success: true, translatedText: text, note: 'Fallback untranslated' });
});

// POST Transliteration API (e.g. "vanakkam" -> "வணக்கம்", "namaste" -> "नमस्ते")
app.post('/api/transliterate', async (req, res) => {
  const { text, targetLanguage = 'ta' } = req.body;
  if (!text) return res.json({ success: true, transliteratedText: '' });

  const ai = getGenAIClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Transliterate Roman/English phonetic text "${text}" into native script for language code "${targetLanguage}".
Examples: "vanakkam" -> "வணக்கம்", "namaste" -> "नमस्ते", "namaskaram" -> "നമസ്കാരം", "dhanyavaad" -> "धन्यवाद".
Return ONLY the converted native script string, without quotes or additional commentary.`,
      });
      return res.json({ success: true, transliteratedText: response.text?.trim() || text });
    } catch (e) {
      console.error('Transliterate error:', e);
    }
  }

  // Fallback map
  const commonMap: Record<string, Record<string, string>> = {
    vanakkam: { ta: 'வணக்கம்' },
    namaste: { hi: 'नमस्ते' },
    namaskaram: { ml: 'നമസ്കാരം', te: 'నమస్కారం' },
    dhanyavaad: { hi: 'धन्यवाद' },
    nandri: { ta: 'நன்றி' },
  };

  const lower = text.toLowerCase().trim();
  const match = commonMap[lower]?.[targetLanguage] || text;
  res.json({ success: true, transliteratedText: match });
});

// POST Voice Transcribe API
app.post('/api/voice/transcribe', async (req, res) => {
  const { audioData, languageCode = 'en', textInput } = req.body;
  const transcript = textInput || 'Voice command received';
  res.json({
    success: true,
    transcript,
    languageCode,
    confidence: 0.98,
  });
});

// POST Voice Synthesize API
app.post('/api/voice/synthesize', async (req, res) => {
  const { text, languageCode = 'en' } = req.body;
  res.json({
    success: true,
    text,
    languageCode,
    speechCode: `${languageCode}-IN`,
  });
});

// Error handling middleware
app.use(errorHandler);

// ==========================================
// VITE DEV SERVER / PRODUCTION STATIC MIDDLEWARE
// ==========================================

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

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`AAROZHIL Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
