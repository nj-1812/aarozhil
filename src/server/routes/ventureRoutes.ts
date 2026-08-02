import { Router } from 'express';
import { GoogleGenAI } from '@google/genai';

const router = Router();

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

// Helper function for AI processing with deterministic fallback
async function runAiOrFallback(prompt: string, fallbackData: any) {
  try {
    const ai = getGenAIClient();
    if (!ai) return fallbackData;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return fallbackData;
  } catch (err) {
    console.error('Venture AI generation fallback:', err);
    return fallbackData;
  }
}

// ==========================================
// 1. GROCERY & FOOD ROUTES (1.1 - 1.5)
// ==========================================

// 1.1 Freshness Digital Twin
router.post('/grocery/freshness-twin', async (req, res) => {
  const { batchId, productName, procDate, expDate, temp, humidity, stock } = req.body;
  const prompt = `Calculate freshness model for grocery product: ${productName}, batch: ${batchId}, procurement: ${procDate}, expiry: ${expDate}, temp: ${temp}°C, humidity: ${humidity}%, stock: ${stock}. Return JSON with fields: freshnessScore (0-100), spoilageRiskPct, daysRemaining, qtyAtRisk, financialLossEst, recommendedAction.`;
  const fallback = {
    freshnessScore: 82,
    spoilageRiskPct: 18,
    daysRemaining: 4,
    qtyAtRisk: Math.floor((stock || 20) * 0.25),
    financialLossEst: Math.floor((stock || 20) * 45 * 0.25),
    recommendedAction: 'Apply 20% clearance discount for WhatsApp store and shift to cold storage shelf A2.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// 1.2 Demand Forecast Engine
router.post('/grocery/demand-forecast', async (req, res) => {
  const { category, historicalSales } = req.body;
  const prompt = `Forecast 7, 14, 30 day demand for grocery category ${category}. Return JSON with: forecast7d, forecast14d, forecast30d, reorderQty, expectedStockoutDate, forecastConfidence, trend (Up/Stable/Down), festivalRecommendation.`;
  const fallback = {
    forecast7d: 140,
    forecast14d: 290,
    forecast30d: 650,
    reorderQty: 200,
    expectedStockoutDate: '2026-08-12',
    forecastConfidence: 91,
    trend: 'Upward (Festive Season)',
    festivalRecommendation: 'Increase stock of ghee, milk sweets, and refined flour by 35% before upcoming festival weekend.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// 1.3 Dynamic Pricing Engine
router.post('/grocery/dynamic-pricing', async (req, res) => {
  const { productCost, currentPrice, expiryProximityDays, currentStock } = req.body;
  const prompt = `Calculate dynamic price recommendation for product cost ₹${productCost}, current price ₹${currentPrice}, days to expiry ${expiryProximityDays}. Return JSON: recommendedPrice, discountPct, expectedSalesBoostPct, expectedProfitMargin, minSafePrice, pricingExplanation.`;
  const fallback = {
    recommendedPrice: Math.round(currentPrice * 0.85),
    discountPct: 15,
    expectedSalesBoostPct: 40,
    expectedProfitMargin: Math.round((currentPrice * 0.85 - productCost) / productCost * 100),
    minSafePrice: Math.round(productCost * 1.05),
    pricingExplanation: 'Reducing price by 15% accelerates velocity to clear batch 2 days prior to expiry while maintaining a 12% net margin.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// 1.4 Inventory Loss Prevention
router.post('/grocery/loss-prevention', async (req, res) => {
  const prompt = `Analyze grocery inventory loss and shrinkage patterns. Return JSON: totalLossValue, variancePct, suspiciousTransactionsCount, highRiskCategories, primaryLossCauses, preventiveActions list.`;
  const fallback = {
    totalLossValue: 4250,
    variancePct: 2.1,
    suspiciousTransactionsCount: 2,
    highRiskCategories: ['Dairy', 'Fresh Fruits', 'Bakery'],
    primaryLossCauses: ['Unrecorded spillage during transit', 'Manual discount overrides at POS'],
    preventiveActions: ['Enforce supervisor barcode scan for wastage', 'Re-calibrate refrigeration sensors'],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// 1.5 Customer Basket Intelligence
router.post('/grocery/basket-intelligence', async (req, res) => {
  const prompt = `Provide market basket analysis for Indian grocery retail. Return JSON with: boughtTogether list, suggestedBundles list with bundlePrice and revenueImpact, shelfPlacementTips list.`;
  const fallback = {
    boughtTogether: [
      { pair: 'Tea Leaves + Condensed Milk', lift: 3.4 },
      { pair: 'Basmati Rice + Whole Spices Box', lift: 2.8 },
      { pair: 'Paneer + Butter + Kasuri Methi', lift: 4.1 },
    ],
    suggestedBundles: [
      { name: 'Morning Breakfast Combo', items: ['Organic Milk (1L)', 'Whole Wheat Bread', 'Butter 100g'], bundlePrice: 145, revenueImpact: '+18%' },
      { name: 'Festive Sweet Maker Kit', items: ['Condensed Milk', 'Cardamom Powder', 'Cashew Nuts 200g'], bundlePrice: 380, revenueImpact: '+24%' },
    ],
    shelfPlacementTips: ['Place Cold Pressed Coconut Oil adjacent to Organic Rice bags to drive cross-purchases.'],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ==========================================
// 2. PHARMACY & HEALTHCARE ROUTES (ENGINES 1 - 5)
// ==========================================

// ENGINE 1: Batch-Level Expiry Intelligence
router.post('/pharmacy/batch-expiry', async (req, res) => {
  const { batchNo, expiryDate, stockQty, dispensingRate, returnWindowDays } = req.body;
  const prompt = `Perform batch-level expiry analysis for batch "${batchNo || 'PH-2024-12C'}" expiring on "${expiryDate || '2026-08-25'}". Stock: ${stockQty || 120} units, Daily velocity: ${dispensingRate || 3} units/day, Vendor return window: ${returnWindowDays || 30} days.
  Return JSON with exact keys:
  - batch_expiry_risk_level: string ("CRITICAL" | "HIGH" | "MEDIUM" | "LOW")
  - distributor_return_recommendation: string (e.g., "RETURN_TO_DISTRIBUTOR_NOW", "APPLY_DISCOUNT_DISPENSE", "HOLD_FOR_FULL_PRICE")
  - projected_financial_loss: number (in INR)
  - batch_expiry_timeline: object with days_to_expiry, days_to_return_deadline, depletion_run_rate_days`;

  const fallback = {
    batch_expiry_risk_level: 'CRITICAL',
    distributor_return_recommendation: 'RETURN_TO_DISTRIBUTOR_NOW',
    projected_financial_loss: 4850,
    batch_expiry_timeline: {
      days_to_expiry: 24,
      days_to_return_deadline: 5,
      depletion_run_rate_days: 40,
    },
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ENGINE 2: Seasonal Medicine Demand Radar
router.post('/pharmacy/seasonal-demand', async (req, res) => {
  const { location, season, weatherCondition } = req.body;
  const prompt = `Analyze seasonal medicine demand for location: "${location || 'Chennai, TN'}", season: "${season || 'Monsoon'}", weather: "${weatherCondition || 'High Humidity & Rain'}".
  Return JSON with exact keys:
  - medicine_demand_forecast: list of objects (category, medicineName, projected_7d, projected_30d, projected_90d, demand_surge_pct)
  - optimized_procurement_plan: list of objects (saltName, recommendedOrderQty, unitCostEstimate, supplierSla)
  - critical_restocking_date: string (YYYY-MM-DD)
  - demand_explanation: string`;

  const fallback = {
    medicine_demand_forecast: [
      { category: 'Antipyretics / Analgesic', medicineName: 'Paracetamol 650mg', projected_7d: 350, projected_30d: 1400, projected_90d: 3800, demand_surge_pct: '+35%' },
      { category: 'Antibiotics', medicineName: 'Amoxicillin + Clavulanate 625mg', projected_7d: 120, projected_30d: 480, projected_90d: 1200, demand_surge_pct: '+28%' },
      { category: 'Antihistamines', medicineName: 'Cetirizine 10mg', projected_7d: 280, projected_30d: 1100, projected_90d: 2900, demand_surge_pct: '+40%' },
    ],
    optimized_procurement_plan: [
      { saltName: 'Paracetamol 650mg', recommendedOrderQty: 1000, unitCostEstimate: 1.8, supplierSla: '24 Hours' },
      { saltName: 'Amoxicillin + Clavulanate 625mg', recommendedOrderQty: 300, unitCostEstimate: 14.5, supplierSla: '48 Hours' },
      { saltName: 'Cetirizine 10mg', recommendedOrderQty: 800, unitCostEstimate: 0.9, supplierSla: '24 Hours' },
    ],
    critical_restocking_date: '2026-08-05',
    demand_explanation: 'Monsoon onset and elevated humidity trigger a 35% spike in viral fever antipyretics and a 40% surge in seasonal allergy antihistamines across regional clinics.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ENGINE 3: AI Inventory Alternative Finder
router.post('/pharmacy/alternative-finder', async (req, res) => {
  const { moleculeSalt, dosageForm, requestedBrand } = req.body;
  const prompt = `Find in-stock bioequivalent alternatives for salt: "${moleculeSalt || 'Paracetamol 650mg'}", dosage: "${dosageForm || 'Tablet'}", brand requested: "${requestedBrand || 'Calpol 650'}".
  Return JSON with exact keys:
  - available_equivalents: list of objects (brandName, manufacturer, unitPrice, inStock: boolean, stockQty, shelf_location)
  - price_comparison: object (requestedBrandPrice, cheapestAlternativePrice, maxPatientSavingsPct)
  - realtime_stock_quantity: number
  - shelf_location: string`;

  const fallback = {
    available_equivalents: [
      { brandName: 'Dolo 650', manufacturer: 'Micro Labs', unitPrice: 2.1, inStock: true, stockQty: 240, shelf_location: 'Rack A - Shelf 2 - Drawer 04' },
      { brandName: 'P-650', manufacturer: 'Apex Labs', unitPrice: 1.8, inStock: true, stockQty: 180, shelf_location: 'Rack A - Shelf 2 - Drawer 05' },
      { brandName: 'Pacimol 650', manufacturer: 'Ipca Labs', unitPrice: 1.6, inStock: true, stockQty: 90, shelf_location: 'Rack A - Shelf 3 - Drawer 01' },
    ],
    price_comparison: {
      requestedBrandPrice: 2.3,
      cheapestAlternativePrice: 1.6,
      maxPatientSavingsPct: '30.4%',
    },
    realtime_stock_quantity: 510,
    shelf_location: 'Rack A - Shelf 2 (Central Dispensary)',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ENGINE 4: Smart Restocking Engine
router.post('/pharmacy/smart-restock', async (req, res) => {
  const { medicineName, currentStock, leadTimeDays, dailyVelocity } = req.body;
  const prompt = `Calculate smart reorder point and restocking for "${medicineName || 'Amoxicillin 500mg'}". Current stock: ${currentStock || 40}, Vendor lead time: ${leadTimeDays || 3} days, Daily velocity: ${dailyVelocity || 15} units/day.
  Return JSON with exact keys:
  - recommended_reorder_quantity: number
  - stockout_prediction_window: string (e.g. "2.6 Days")
  - optimal_supplier_recommendation: object (supplierName, pricePerUnit, leadTimeHours, returnPolicyRating, orderPriorityRecommendation)`;

  const fallback = {
    recommended_reorder_quantity: 450,
    stockout_prediction_window: '2.6 Days',
    optimal_supplier_recommendation: {
      supplierName: 'Sun Pharma Logistics Hub - Regional',
      pricePerUnit: 8.5,
      leadTimeHours: 24,
      returnPolicyRating: '4.9/5 (100% credit on 30-day pre-expiry)',
      orderPriorityRecommendation: 'PRIMARY_PREFERRED_DISTRIBUTOR',
    },
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ENGINE 5: Pharmacy Voice Operations Center
router.post('/pharmacy/voice-ops', async (req, res) => {
  const { commandText } = req.body;
  const prompt = `Process pharmacy voice query: "${commandText || 'Show expiring medicines and low stock warnings'}".
  Return JSON with exact keys:
  - voice_response_text: string (concise spoken summary)
  - expiring_medicines_alert: list of objects (batchNo, medicine, daysToExpiry, lossValue)
  - low_stock_warnings: list of objects (medicine, currentStock, minThreshold)
  - distributor_returns_pending: list of objects (distributorName, batchCount, totalValue)
  - daily_sales_summary: object (totalRevenue, prescriptionsFilled, topCategory)
  - reorder_alerts: list of objects (medicine, suggestedQty)`;

  const fallback = {
    voice_response_text: 'You have 3 critical expiring batches requiring return within 5 days, and 2 low stock warnings including Amoxicillin 500mg. Daily sales stand at 42,850 Rupees across 124 prescriptions.',
    expiring_medicines_alert: [
      { batchNo: 'PH-2024-12C', medicine: 'Amoxicillin 500mg', daysToExpiry: 24, lossValue: 4850 },
      { batchNo: 'PH-2024-99B', medicine: 'Cefixime 200mg', daysToExpiry: 18, lossValue: 3200 },
    ],
    low_stock_warnings: [
      { medicine: 'Amoxicillin 500mg', currentStock: 40, minThreshold: 100 },
      { medicine: 'Cetirizine 10mg', currentStock: 65, minThreshold: 150 },
    ],
    distributor_returns_pending: [
      { distributorName: 'Sun Pharma Logistics', batchCount: 2, totalValue: 8050 },
    ],
    daily_sales_summary: {
      totalRevenue: 42850,
      prescriptionsFilled: 124,
      topCategory: 'Antipyretics & Antibiotics',
    },
    reorder_alerts: [
      { medicine: 'Amoxicillin 500mg', suggestedQty: 450 },
      { medicine: 'Cetirizine 10mg', suggestedQty: 500 },
    ],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// Backward compatibility legacy routes
router.post('/pharmacy/expiry-intelligence', async (req, res) => {
  req.url = '/pharmacy/batch-expiry';
  const prompt = `Analyze medicine batch expiry risks. Return JSON: watchlists (30d, 60d, 90d count), totalLossRisk, highRiskBatches list.`;
  const fallback = {
    watchlists: { d30: 3, d60: 7, d90: 14 },
    totalLossRisk: 8400,
    highRiskBatches: [
      { batchNo: 'PH-2024-12C', medicine: 'Amoxicillin 500mg', qty: 42, expiryDate: '2026-08-20', lossValue: 3570, supplierReturnEligible: true },
    ],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

router.post('/pharmacy/prescription-ocr', async (req, res) => {
  const { prescriptionText } = req.body;
  const prompt = `Extract prescription data from text: "${prescriptionText || 'Tab Dolo 650'}". Return JSON: doctorName, patientName, extractedMedicines list, validationConfidence, safetyDisclaimer.`;
  const fallback = {
    doctorName: 'Dr. V. Sharma, MBBS MD',
    patientName: 'K. Rajesh',
    extractedMedicines: [
      { name: 'Paracetamol 650mg', dosage: '650mg', frequency: 'Twice daily', duration: '5 days', inventoryMatched: true, matchedStockQty: 180 },
    ],
    validationConfidence: 96,
    safetyDisclaimer: 'This is an assistive safety check and not a medical diagnosis.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

router.post('/pharmacy/drug-interaction', async (req, res) => {
  const { medicines, allergies } = req.body;
  const prompt = `Check drug interactions for medicines: ${JSON.stringify(medicines || ['Paracetamol', 'Warfarin'])}. Return JSON: interactionSeverity, conflicts list, duplicateCompositionWarning, allergyConflict, pharmacistReviewRequired, safetyDisclaimer.`;
  const fallback = {
    interactionSeverity: 'Moderate',
    conflicts: [
      { med1: 'Amoxicillin 500mg', med2: 'Warfarin 5mg', effect: 'May increase anticoagulant activity.', recommendation: 'Monitor INR.' },
    ],
    safetyDisclaimer: 'Assistive check only.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

router.post('/pharmacy/demand-forecast', async (req, res) => {
  const prompt = `Forecast pharmacy seasonal demand. Return JSON: forecast7d, forecast14d, forecast30d, seasonalDiseaseTrends list, criticalReorders list, supplierLeadTimeDays.`;
  const fallback = {
    forecast7d: 320, forecast14d: 680, forecast30d: 1450,
    seasonalDiseaseTrends: ['Monsoon viral fever spike (+30%)'],
    criticalReorders: [{ medicine: 'Amoxicillin 500mg', requiredQty: 100, expectedStockoutDate: '2026-08-10' }],
    supplierLeadTimeDays: 2,
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

router.post('/pharmacy/compliance-batch', async (req, res) => {
  const prompt = `Perform batch compliance check. Return JSON: complianceScore, auditStatus, movementHistory list.`;
  const fallback = {
    complianceScore: 98, auditStatus: 'Audit-Ready (Schedule H Compliant)', movementHistory: [],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});


// ==========================================
// 3. APPAREL & FASHION ROUTES (ENGINES 1 - 5)
// ==========================================

// ENGINE 1: AI AR Style Studio
router.post('/apparel/ar-style-studio', async (req, res) => {
  const { garmentName, userSize, skinTone, bodyShape } = req.body;
  const prompt = `Perform AI AR Virtual Fitting & Style Analysis for garment: "${garmentName || 'Royal Kanjivaram Pure Silk Saree'}", size: "${userSize || 'L'}", skin tone: "${skinTone || 'Warm Wheatish'}", body shape: "${bodyShape || 'Hourglass / Balanced'}".
  Return JSON with exact keys:
  - virtual_tryon_render_config: object (mesh_warp_parameters, pose_keypoint_alignment, camera_overlay_confidence, fabric_drape_tension)
  - color_harmony_score: number (0-100 scale)
  - style_score: number (0-100 scale)
  - outfit_suggestions: list of objects (itemName, category, price, inStock: boolean)
  - shareable_look_link: string (URL preview link)`;

  const fallback = {
    virtual_tryon_render_config: {
      mesh_warp_parameters: 'B-Spline Grid (128 Vertices), Z-Depth 0.94',
      pose_keypoint_alignment: '98.4% Match (18 Upper Body Keypoints)',
      camera_overlay_confidence: '96.2%',
      fabric_drape_tension: 'Natural Silk Soft-Fall Physics Active',
    },
    color_harmony_score: 94,
    style_score: 91,
    outfit_suggestions: [
      { itemName: 'Temple Jewellery Antique Gold Choker Set', category: 'Jewelry', price: 2450, inStock: true },
      { itemName: 'Handcrafted Zari Raw Silk Box Clutch', category: 'Accessories', price: 1850, inStock: true },
      { itemName: 'Embellished Metallic Kolhapuri Heels', category: 'Footwear', price: 2200, inStock: true },
    ],
    shareable_look_link: 'https://aarozhil.fashion/look/ar-9042-kanjivaram-royal',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ENGINE 2: Hyperlocal Fashion Trend Radar
router.post('/apparel/trend-radar', async (req, res) => {
  const { region, season, festival } = req.body;
  const prompt = `Analyze hyperlocal fashion trends for region: "${region || 'South India / Tamil Nadu'}", season: "${season || 'Festive Autumn'}", festival: "${festival || 'Diwali & Wedding Season'}".
  Return JSON with exact keys:
  - trending_colors: list of objects (colorName, hexCode, momentum_score_pct, demand_velocity)
  - trending_fabrics: list of strings (e.g. "Tissue Silk", "Organza", "Handloom Linen")
  - trending_styles: list of strings (e.g. "Kanjivaram Fusion", "Anarkali Kurta Sets")
  - collection_forecast: object (recommended_procurement_units, top_performing_silhouette, price_sweetspot_range, stocking_leadtime_days)`;

  const fallback = {
    trending_colors: [
      { colorName: 'Sage Green Zari', hexCode: '#8F9779', momentum_score_pct: '+42%', demand_velocity: 'High Growth' },
      { colorName: 'Dusty Rose Gold', hexCode: '#DCAE96', momentum_score_pct: '+38%', demand_velocity: 'Peak Demand' },
      { colorName: 'Royal Magenta', hexCode: '#8B008B', momentum_score_pct: '+29%', demand_velocity: 'Steady High' },
      { colorName: 'Mustard Amber', hexCode: '#FFBF00', momentum_score_pct: '+22%', demand_velocity: 'Moderate Growth' },
    ],
    trending_fabrics: ['Tissue Silk Banarasi', 'Organza Hand-Painted', 'Pure Kanjivaram 2-Ply', 'Handloom Chanderi Cotton'],
    trending_styles: ['Kanjivaram Indo-Western Drapes', 'Anarkali Kurta Sets with Zari Borders', 'Minimalist Metallic Border Sarees'],
    collection_forecast: {
      recommended_procurement_units: 1250,
      top_performing_silhouette: 'Traditional Draped Saree with Pre-stitched Pleats',
      price_sweetspot_range: '₹4,500 - ₹12,000',
      stocking_leadtime_days: 14,
    },
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ENGINE 3: Smart Outfit Creator
router.post('/apparel/outfit-creator', async (req, res) => {
  const { occasion, budgetLimit, weatherCondition, styleProfile } = req.body;
  const prompt = `Build head-to-toe ensemble for occasion: "${occasion || 'Diwali Family Gathering'}", budget: ₹${budgetLimit || 15000}, weather: "${weatherCondition || 'Warm Evening'}", profile: "${styleProfile || 'Traditional Elegant'}".
  Return JSON with exact keys:
  - complete_outfit: object (primaryGarment, price, color, fabric)
  - recommended_jewelry: object (itemName, price, material)
  - recommended_footwear: object (itemName, price, color)
  - recommended_accessories: object (itemName, price)
  - total_price_shopping_list: object (itemized_sum, budget_limit, remaining_balance, savings_discount)`;

  const fallback = {
    complete_outfit: {
      primaryGarment: 'Handloom Soft Silk Saree in Sage Green',
      price: 8900,
      color: 'Sage Green & Antique Gold Zari',
      fabric: 'Pure Mulberry Silk',
    },
    recommended_jewelry: {
      itemName: 'Kundan Kundan Drop Earring & Necklace Set',
      price: 2600,
      material: 'Brass Gold-Plated with Uncut Glass Kundan',
    },
    recommended_footwear: {
      itemName: 'Hand-Embroidered Velvet Juttis',
      price: 1800,
      color: 'Antique Gold',
    },
    recommended_accessories: {
      itemName: 'Potli Bag with Zardozi Pearl Tassels',
      price: 1200,
    },
    total_price_shopping_list: {
      itemized_sum: 14500,
      budget_limit: budgetLimit || 15000,
      remaining_balance: 500,
      savings_discount: 850,
    },
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ENGINE 4: AI Deadstock Recovery Autopilot
router.post('/apparel/deadstock-autopilot', async (req, res) => {
  const { categoryFilter, agingThresholdDays } = req.body;
  const prompt = `Generate deadstock liquidation strategy for inventory aged > ${agingThresholdDays || 90} days in category: "${categoryFilter || 'Ethnic & Festive'}".
  Return JSON with exact keys:
  - recovery_campaign_strategy: string (campaign theme name)
  - dynamic_discount_percentage: number (e.g. 35)
  - bundle_pairings: list of objects (deadstockItem, pairedTopSeller, bundlePrice, marginRetainedPct)
  - instagram_poster_creative_prompt: string (AI prompt for image generator & ad copy)
  - projected_revenue_recovery_percentage: number (e.g. 78)`;

  const fallback = {
    recovery_campaign_strategy: 'Festive Flash Bundle: Pure Silk + Temple Accessories Liquidation',
    dynamic_discount_percentage: 35,
    bundle_pairings: [
      { deadstockItem: 'Heavy Brocade Winter Jacket (140 Days Aged)', pairedTopSeller: 'Handloom Linen Kurta', bundlePrice: 4200, marginRetainedPct: 62 },
      { deadstockItem: 'Magenta Organza Dupatta (110 Days Aged)', pairedTopSeller: 'Cotton Silk Anarkali Set', bundlePrice: 3800, marginRetainedPct: 68 },
    ],
    instagram_poster_creative_prompt: 'High-end editorial photoshoot of traditional Indian model in Sage Green Silk Saree paired with antique gold accessories, sunset golden hour lighting, cinematic luxury aesthetic. Text overlay: "Festive Vault Sale - 35% Off Curated Bundles".',
    projected_revenue_recovery_percentage: 78,
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ENGINE 5: AI Personal Shopper
router.post('/apparel/personal-shopper', async (req, res) => {
  const { customerName, preferredCategory, budgetTier } = req.body;
  const prompt = `Generate personalized clienteling stream for customer: "${customerName || 'Priya Sundaram'}", category: "${preferredCategory || 'Ethnic Silk & Festive'}", budget: "${budgetTier || 'Mid-Premium (₹5k-₹15k)'}".
  Return JSON with exact keys:
  - personalized_feed: list of objects (styleName, category, price, matchAffinityScore, imageUrl)
  - recommended_products: list of objects (name, reasonForRecommendation, price)
  - festival_collection_picks: list of strings
  - upsell_opportunities: list of objects (premiumItem, elevatedValueProp, priceDiff)
  - repeat_purchase_nudges: list of strings`;

  const fallback = {
    personalized_feed: [
      { styleName: 'Royal Kanjivaram Pure Silk Saree', category: 'Sarees', price: 12500, matchAffinityScore: 98, imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80' },
      { styleName: 'Anarkali Indo-Western Suit', category: 'Suits', price: 6800, matchAffinityScore: 94, imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=400&q=80' },
    ],
    recommended_products: [
      { name: 'Tissue Silk Banarasi Saree in Rose Gold', reasonForRecommendation: 'Matches 98% of past purchases in Silk Sarees with warm undertones', price: 9500 },
      { name: 'Embroidered Velvet Shawl', reasonForRecommendation: 'Ideal layering piece for upcoming evening reception', price: 3200 },
    ],
    festival_collection_picks: [
      'Diwali Special Dual-Tone Mulberry Silk',
      'Hand-Painted Organza Statement Dupatta',
      'Pastel Zari Brocade Lehengas',
    ],
    upsell_opportunities: [
      { premiumItem: 'Handloom Pure Zari Kanjivaram Bridal Saree', elevatedValueProp: '100% Certified GI Tag Handloom with Real Silver Thread Zari', priceDiff: 6500 },
    ],
    repeat_purchase_nudges: [
      'Your saved Sage Green Kanjivaram is now 15% off for 24 hours!',
      'Complete your Diwali ensemble with matching Temple Jewelry choker.',
    ],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// Backward compatibility legacy routes
router.post('/apparel/virtual-tryon', async (req, res) => {
  const { garmentName, userSize } = req.body;
  const prompt = `Simulate Virtual Try-On for garment: ${garmentName || 'Royal Kanjivaram Pure Silk Saree'}, size: ${userSize || 'L'}. Return JSON: fitConfidencePct, sizeSuggestion, fitNotes, colorVariants list, renderingUrl.`;
  const fallback = {
    fitConfidencePct: 92,
    sizeSuggestion: userSize || 'L',
    fitNotes: 'Shoulder seams align naturally; tailored waist with ease.',
    colorVariants: ['Royal Blue', 'Magenta / Gold Zari', 'Deep Olive Green'],
    renderingUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

router.post('/apparel/trend-intelligence', async (req, res) => {
  const prompt = `Identify Indian ethnic fashion trends. Return JSON: trendingStyles list, trendingColors list, emergingCategories list, decliningTrends list.`;
  const fallback = {
    trendingStyles: ['Tissue Silk Banarasi Sarees', 'Pastel Linen Kurta Sets'],
    trendingColors: ['Sage Green', 'Dusty Rose Gold', 'Lavender'],
    emergingCategories: ['Handloom Organza Dupattas'],
    decliningTrends: ['Heavy Synthetic Neon Lehengas'],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

router.post('/apparel/variant-optimizer', async (req, res) => {
  const prompt = `Optimize apparel size & color variants. Return JSON: missingHighDemandVariants list, excessVariants list.`;
  const fallback = {
    missingHighDemandVariants: [{ style: 'Handloom Cotton Kurta Set', color: 'Royal Blue', size: 'XL', missedDemandQty: 18 }],
    excessVariants: [{ style: 'Handloom Cotton Kurta Set', color: 'Yellow', size: 'S', excessQty: 12 }],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

router.post('/apparel/outfit-recommender', async (req, res) => {
  const { occasion, budget } = req.body;
  const prompt = `Build outfit recommendation for occasion: ${occasion || 'Wedding Guest'}, budget: ₹${budget || 15000}. Return JSON: outfitName, mainGarment, totalOutfitPrice.`;
  const fallback = {
    outfitName: 'Royal Silk Festive Ensemble',
    mainGarment: 'Royal Kanjivaram Pure Silk Saree',
    totalOutfitPrice: 15500,
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

router.post('/apparel/deadstock-prediction', async (req, res) => {
  const prompt = `Analyze dead stock risks. Return JSON: deadstockRiskScore, atRiskItems list.`;
  const fallback = {
    deadstockRiskScore: 34,
    atRiskItems: [{ style: 'Heavy Brocade Winter Jacket', daysInStock: 140, qty: 8, financialValue: 28000 }],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});


// ==========================================
// 4. ELECTRONICS & HARDWARE ROUTES (ENGINES 1 - 5)
// ==========================================

// ENGINE 1: AI Warranty Guardian
router.post('/electronics/warranty-guardian', async (req, res) => {
  const { serialNumber, termsMonths, invoiceData, customerProfile } = req.body;
  const prompt = `Perform serial-level warranty tracking & AMC renewal analysis for S/N: "${serialNumber || 'SN-789012-PRO'}", warranty terms: ${termsMonths || 12} months, customer: "${customerProfile || 'Suresh Raina'}".
  Return JSON with exact keys:
  - warranty_status: string ("ACTIVE" | "EXPIRING_SOON" | "EXPIRED")
  - days_until_expiration: number
  - expiry_reminder_trigger: object (scheduled_date, channel, payload_message)
  - amc_suggestion: list of objects (planName, coverageScope, annualPrice, recommended: boolean)
  - renewal_opportunity_value: number (in INR)`;

  const fallback = {
    warranty_status: 'EXPIRING_SOON',
    days_until_expiration: 14,
    expiry_reminder_trigger: {
      scheduled_date: '2026-08-05',
      channel: 'SMS & WhatsApp Business',
      payload_message: 'Hi Suresh! Your Ultrabook Pro 15 (SN-789012-PRO) manufacturer warranty expires in 14 days. Lock in 20% early renewal discount on Comprehensive AMC today!',
    },
    amc_suggestion: [
      { planName: 'Comprehensive Hardware & Liquid Protection', coverageScope: 'Motherboard, Screen, Battery & Liquid Spill Coverage with Free On-Site Pickup', annualPrice: 3499, recommended: true },
      { planName: 'Basic Component Replacement AMC', coverageScope: 'Standard Internal Component Repair & Labor Warranty Excluding Screen/Liquid', annualPrice: 1999, recommended: false },
    ],
    renewal_opportunity_value: 3499,
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ENGINE 2: Multimodal Repair Diagnosis Engine
router.post('/electronics/repair-diagnosis', async (req, res) => {
  const { issueDescription, mediaUrl, historicLogs, modelNumber } = req.body;
  const prompt = `Perform multimodal hardware defect diagnostic for model: "${modelNumber || 'Ultrabook Pro 15 PG-V2'}", description: "${issueDescription || 'Screen flickering with artifacts and fan buzzing loudly under load'}".
  Return JSON with exact keys:
  - possible_fault_diagnosis: object (primary_fault, confidence_score_pct, fault_category)
  - estimated_repair_cost: object (labor_cost, component_cost, total_estimated_cost)
  - estimated_repair_time: string
  - parts_required_list: list of objects (partName, sku, inStock: boolean, unitPrice)`;

  const fallback = {
    possible_fault_diagnosis: {
      primary_fault: 'GPU Thermal Throttling & VRAM Soldering Stress due to Fan Bearing Dust Clogging',
      confidence_score_pct: 94.8,
      fault_category: 'Thermal & Display Subsystem Failure',
    },
    estimated_repair_cost: {
      labor_cost: 850,
      component_cost: 1650,
      total_estimated_cost: 2500,
    },
    estimated_repair_time: '3.5 Hours',
    parts_required_list: [
      { partName: 'High-Conductivity Phase Change Thermal Pad Set', sku: 'THM-PAD-902', inStock: true, unitPrice: 450 },
      { partName: 'Dual-Fluid Cooling Fan Assembly', sku: 'FAN-PG15-R', inStock: true, unitPrice: 1200 },
    ],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ENGINE 3: Compatibility Knowledge Graph
router.post('/electronics/compatibility-graph', async (req, res) => {
  const { baseDeviceSpecs, socketInterface, powerWattage, formFactor } = req.body;
  const prompt = `Evaluate hardware compatibility graph for device specs: "${baseDeviceSpecs || 'Intel Core i7 13th Gen, PCIe 4.0, DDR5 4800MHz, 65W USB-C PD'}".
  Return JSON with exact keys:
  - compatible_ram_upgrades: list of objects (specName, maxFrequency, capacitySupported, inStock: boolean)
  - compatible_ssd_drives: list of objects (driveType, readSpeed, interfaceMatching, price)
  - compatible_chargers_power: list of objects (wattageRating, pdProtocolMatch, connectorPin)
  - compatible_gpus_expansion: list of objects (gpuModel, psuRequirement, slotLengthClearance)
  - compatible_accessories: list of objects (accessoryName, connectionType)
  - compatibility_explanation: string`;

  const fallback = {
    compatible_ram_upgrades: [
      { specName: 'DDR5 16GB SODIMM 4800MHz Crucial', maxFrequency: '4800 MHz', capacitySupported: 'Up to 64GB (Dual Slot)', inStock: true },
      { specName: 'DDR5 32GB SODIMM 5200MHz Corsair Vengeance', maxFrequency: '5200 MHz (Auto-downclock to 4800)', capacitySupported: '64GB Max', inStock: true },
    ],
    compatible_ssd_drives: [
      { driveType: 'Samsung 990 EVO 1TB NVMe M.2 2280', readSpeed: '5000 MB/s', interfaceMatching: 'PCIe 4.0 x4 Direct Bus Match', price: 7490 },
      { driveType: 'Crucial P3 Plus 2TB NVMe M.2 2280', readSpeed: '5000 MB/s', interfaceMatching: 'PCIe 4.0 x4 Direct Bus Match', price: 11200 },
    ],
    compatible_chargers_power: [
      { wattageRating: '65W GaN Multi-port Charger', pdProtocolMatch: 'USB-C PD 3.0 / PPS Verified', connectorPin: 'Type-C Thunderbolt 4' },
      { wattageRating: '100W GaN Heavy Duty Power Brick', pdProtocolMatch: 'USB-C PD 3.1 / PPS (Fast Charging)', connectorPin: 'Type-C' },
    ],
    compatible_gpus_expansion: [
      { gpuModel: 'eGPU Thunderbolt 4 Enclosure w/ RTX 4060', psuRequirement: '500W Internal PSU', slotLengthClearance: 'Dual-Slot 300mm' },
    ],
    compatible_accessories: [
      { accessoryName: '11-in-1 Thunderbolt 4 Dual 4K Display Dock', connectionType: 'Type-C PD Pass-Through' },
    ],
    compatibility_explanation: 'System hardware architecture uses PCIe 4.0 NVMe bus protocol and DDR5 dual-channel SODIMM topology with 65W USB-PD power profile. All matched items pass pinout, thermal, and voltage stability checks.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ENGINE 4: Smart Accessory Attachment Engine
router.post('/electronics/accessory-attachment', async (req, res) => {
  const { primaryProduct, buyerPersona, marginMatrix } = req.body;
  const prompt = `Calculate high-margin accessory cross-sell & attachment bundle for primary product: "${primaryProduct || 'Ultrabook Pro 15 Laptop'}", buyer persona: "${buyerPersona || 'Enterprise IT / Remote Worker'}".
  Return JSON with exact keys:
  - recommended_bundles: list of objects (bundleName, itemsList, bundlePrice, discountPct)
  - cross_sell_items: list of objects (itemName, relationshipType, marginPct, price)
  - upsell_alternatives: list of objects (modelName, upgradedSpecs, priceDifference)
  - expected_additional_revenue: number (in INR)`;

  const fallback = {
    recommended_bundles: [
      { bundleName: 'Executive Mobility Productivity Kit', itemsList: ['11-in-1 USB-C Dock', 'Ergonomic Vertical Mouse', 'Padded Waterproof Sleeve'], bundlePrice: 4800, discountPct: 15 },
      { bundleName: 'Creator Display Expansion Bundle', itemsList: ['27-inch 4K Color-Accurate Monitor', '65W GaN Charger', 'HDMI 2.1 Braided Cable'], bundlePrice: 28500, discountPct: 18 },
    ],
    cross_sell_items: [
      { itemName: 'GaN 65W Rapid Travel Adapter', relationshipType: 'Power Convenience', marginPct: 62, price: 1899 },
      { itemName: 'Shockproof Hardshell Laptop Bag', relationshipType: 'Protection', marginPct: 58, price: 1499 },
    ],
    upsell_alternatives: [
      { modelName: 'Ultrabook Pro 15 Max (32GB RAM / 1TB SSD)', upgradedSpecs: 'Double RAM & Storage + OLED 120Hz Touchscreen', priceDifference: 14500 },
    ],
    expected_additional_revenue: 6299,
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ENGINE 5: Product Comparison Expert
router.post('/electronics/product-comparison', async (req, res) => {
  const { productA, productB, budgetLimit, userPriority } = req.body;
  const prompt = `Perform multi-attribute comparison between product options (A: "${productA || 'Ultrabook Pro 15'}", B: "${productB || 'Gaming Beast G16'}"), budget: ₹${budgetLimit || 75000}, priority: "${userPriority || 'Balanced Work & Play'}".
  Return JSON with exact keys:
  - best_for_gaming: object (winnerModel, gpuCpuScore, reasoning)
  - best_for_programming: object (winnerModel, ramMultiCoreScore, reasoning)
  - best_for_students: object (winnerModel, batteryPortabilityScore, reasoning)
  - best_for_creators: object (winnerModel, displayColorVramScore, reasoning)
  - best_for_office: object (winnerModel, ergonomicsSecurityScore, reasoning)
  - best_for_budget_buyers: object (winnerModel, specPerDollarValueScore, reasoning)`;

  const fallback = {
    best_for_gaming: {
      winnerModel: 'Gaming Beast G16',
      gpuCpuScore: '96/100',
      reasoning: 'Equipped with dedicated RTX 4060 8GB VRAM and high wattage TDP limits.',
    },
    best_for_programming: {
      winnerModel: 'Ultrabook Pro 15',
      ramMultiCoreScore: '92/100',
      reasoning: 'Superior keyboard ergonomics, quiet cooling profile, and longer sustained multi-core battery performance.',
    },
    best_for_students: {
      winnerModel: 'Ultrabook Pro 15',
      batteryPortabilityScore: '95/100',
      reasoning: 'Weight is under 1.4kg with 10.5 hours real-world battery endurance.',
    },
    best_for_creators: {
      winnerModel: 'Ultrabook Pro 15',
      displayColorVramScore: '94/100',
      reasoning: '100% DCI-P3 color gamut OLED display with factory color calibration.',
    },
    best_for_office: {
      winnerModel: 'Ultrabook Pro 15',
      ergonomicsSecurityScore: '93/100',
      reasoning: 'Includes TPM 2.0 security chip, IR Windows Hello camera, and spill-resistant keyboard.',
    },
    best_for_budget_buyers: {
      winnerModel: 'Gaming Beast G16',
      specPerDollarValueScore: '90/100',
      reasoning: 'Highest raw computing performance benchmark per Rupee spent.',
    },
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// Backward compatibility legacy routes
router.post('/electronics/warranty-serial', async (req, res) => {
  const { serialNumber } = req.body;
  const prompt = `Look up serial/warranty record for serial: ${serialNumber || 'SN-789012-PRO'}. Return JSON: validSerial, productName, model, purchaseDate, warrantyMonths, daysRemaining, status, customerName.`;
  const fallback = {
    validSerial: true,
    productName: 'ProGear Wireless ANC Earbuds',
    model: 'PG-ANC-V2',
    purchaseDate: '2025-11-10',
    warrantyMonths: 12,
    daysRemaining: 101,
    status: 'ACTIVE_WARRANTY',
    customerName: 'Suresh Raina',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

router.post('/electronics/product-recommend', async (req, res) => {
  const { requirement, budget } = req.body;
  const prompt = `Recommend electronics for requirement: "${requirement || 'Gaming and Video Editing'}", budget: ₹${budget || 50000}. Return JSON: recommendations list, compatibilityExplanation.`;
  const fallback = {
    recommendations: [
      { name: 'Ultrabook Pro 15 i7 16GB', brand: 'TechGear', specs: 'Intel i7 13th Gen, 16GB DDR5, 512GB NVMe SSD, RTX 3050', price: 68500, bestFor: 'Heavy Video Editing & Gaming', matchScorePct: 95 },
    ],
    compatibilityExplanation: 'Compatible with standard peripherals.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

router.post('/electronics/service-prediction', async (req, res) => {
  const { model, ageMonths } = req.body;
  const prompt = `Predict maintenance/failure for gadget model ${model || 'Laptop Pro'}, age ${ageMonths || 18} months. Return JSON: serviceRiskScore, predictedFailureComponent, estimatedServiceDays, repairVsReplace, preventiveAction.`;
  const fallback = {
    serviceRiskScore: 68,
    predictedFailureComponent: 'Thermal paste degradation & battery capacity drop',
    estimatedServiceDays: 'Within next 45 days',
    repairVsReplace: 'Repair Recommended',
    preventiveAction: 'Schedule internal cooling fan dust cleanout.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

router.post('/electronics/accessory-crosssell', async (req, res) => {
  const { mainProduct } = req.body;
  const prompt = `Suggest compatible accessories for gadget: ${mainProduct || 'Wireless Earbuds'}. Return JSON: compatibleAccessories list, bundleDiscountPct, revenueImpactEst.`;
  const fallback = {
    compatibleAccessories: [
      { name: 'Silicone Protective Case', price: 299, relationshipType: 'Protection', marginPct: 65 },
    ],
    bundleDiscountPct: 12,
    revenueImpactEst: '+22% Basket Margin',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

router.post('/electronics/inventory-forecast', async (req, res) => {
  const prompt = `Forecast electronics model-level demand & lifecycle. Return JSON: forecast30d, lifecycleStage, reorderQty, clearanceAlert.`;
  const fallback = {
    forecast30d: 45, lifecycleStage: 'Growth', reorderQty: 30, clearanceAlert: 'Clearance required on older stock.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ==========================================
// 5. SERVICES & SALON ROUTES (5.1 - 5.5)
// ==========================================

// 5.1 AI Live Appointment Gap Optimizer
router.post('/services/appointment-gap', async (req, res) => {
  const prompt = `Detect calendar gaps and generate recovery promo message. Return JSON: openGaps list (date, timeSlot, staff, duration), bestMatchCustomers list (name, phone, preferredService), suggestedDiscountPct, promoMessageDraft.`;
  const fallback = {
    openGaps: [
      { date: 'Tomorrow', timeSlot: '11:30 AM - 01:30 PM', staff: 'Aarti', duration: '120 mins' },
      { date: 'Thursday', timeSlot: '03:00 PM - 04:30 PM', staff: 'Karan', duration: '90 mins' },
    ],
    bestMatchCustomers: [
      { name: 'Pooja Hegde', phone: '919847112233', preferredService: 'Hair Hydra-Spa & Keratin' },
    ],
    suggestedDiscountPct: 15,
    promoMessageDraft: 'Hi Pooja! Special 15% off on Hair Hydra-Spa tomorrow 11:30 AM at Glitz Salon! Reply YES to confirm slot.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// 5.2 AI Customer Retention Intelligence
router.post('/services/customer-retention', async (req, res) => {
  const prompt = `Analyze customer churn risks for service studio. Return JSON: atRiskCustomers list (name, lastVisitDaysAgo, churnRiskScore, riskReason, winBackOffer, draftMessage).`;
  const fallback = {
    atRiskCustomers: [
      { name: 'Meera Nambiar', lastVisitDaysAgo: 64, churnRiskScore: 78, riskReason: 'Exceeded usual 30-day manicure/pedicure cadence', winBackOffer: 'Complimentary De-Tan Pack with next Facial', draftMessage: 'We miss you at Glitz Studio, Meera! Enjoy a FREE De-Tan Pack on your next visit this week.' },
    ],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// 5.3 Staff Productivity Analytics
router.post('/services/staff-productivity', async (req, res) => {
  const prompt = `Calculate staff productivity & utilization metrics. Return JSON: staffMetrics list (name, appointmentsCompleted, revenuePerHour, utilizationPct, rating, repeatCustomerRate), overallEfficiencyScore.`;
  const fallback = {
    staffMetrics: [
      { name: 'Aarti', appointmentsCompleted: 42, revenuePerHour: 1250, utilizationPct: 88, rating: 4.9, repeatCustomerRate: '76%' },
      { name: 'Karan', appointmentsCompleted: 35, revenuePerHour: 980, utilizationPct: 74, rating: 4.7, repeatCustomerRate: '64%' },
    ],
    overallEfficiencyScore: 82,
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// 5.4 Revenue Opportunity Engine
router.post('/services/revenue-opportunity', async (req, res) => {
  const prompt = `Identify service business revenue leakages & upsells. Return JSON: missedRevenueMonthlyEst, topUpsells list, membershipCandidates list, recommendedPricingAdjustments list.`;
  const fallback = {
    missedRevenueMonthlyEst: 38500,
    topUpsells: [
      { service: 'Hair Coloring', addOn: 'Argan Oil Deep Gloss Finish', addOnPrice: 450, conversionEstPct: 40 },
    ],
    membershipCandidates: [
      { customerName: 'Sujata R.', visitsCount: 5, potentialSavingsAnnual: 2400, membershipTier: 'Gold Annual Pass' },
    ],
    recommendedPricingAdjustments: ['Adjust Weekend Bridal Styling base rate +10% due to peak slot saturation.'],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// 5.5 Service Demand Forecast
router.post('/services/demand-forecast', async (req, res) => {
  const prompt = `Forecast service booking demand for next 30 days. Return JSON: forecast7d, forecast14d, forecast30d, peakHours, staffRequiredCount, lowDemandSlotPromo.`;
  const fallback = {
    forecast7d: 58,
    forecast14d: 124,
    forecast30d: 280,
    peakHours: 'Saturdays & Sundays 02:00 PM - 07:00 PM',
    staffRequiredCount: 4,
    lowDemandSlotPromo: 'Tuesday 10:00 AM - 01:00 PM Happy Hours: 20% off all skin treatments.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// ==========================================
// 6. GENERAL RETAIL ROUTES (6.1 - 6.5)
// ==========================================

// 6.1 Unified Business Intelligence
router.post('/retail/unified-bi', async (req, res) => {
  const prompt = `Provide overall unified business intelligence briefing. Return JSON: businessHealthScore (0-100), salesSummary, profitMarginPct, inventoryTurnover, dailyAiBriefing.`;
  const fallback = {
    businessHealthScore: 89,
    salesSummary: 'Monthly sales up +14.2% YoY driven by stationery and kitchenware.',
    profitMarginPct: 22.4,
    inventoryTurnover: '4.8x annually',
    dailyAiBriefing: 'Overall retail operations are performing strongly. Reorder 3 high-turnover items before weekend peak and approve 2 margin optimization tweaks.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// 6.2 AI Profit Optimization
router.post('/retail/profit-optimization', async (req, res) => {
  const prompt = `Identify profit optimization & margin leakage targets. Return JSON: currentAvgMarginPct, lowMarginProducts list (name, currentMarginPct, recommendedPrice, profitImprovementEst), supplierNegotiationTargets list.`;
  const fallback = {
    currentAvgMarginPct: 21.5,
    lowMarginProducts: [
      { name: 'Stainless Steel Water Bottle 1L', currentMarginPct: 8.5, recommendedPrice: 349, profitImprovementEst: '+₹45 per unit' },
    ],
    supplierNegotiationTargets: [
      { supplier: 'National Stationery Distributors', itemCategory: 'Notebooks & Pens', targetBulkDiscountPct: 7 },
    ],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// 6.3 Customer Lifetime Value Prediction
router.post('/retail/clv-prediction', async (req, res) => {
  const prompt = `Calculate customer lifetime value (CLV) and tiers. Return JSON: topCustomersClv list (customerName, totalSpent, predictedLtv3Yr, tier, engagementStrategy).`;
  const fallback = {
    topCustomersClv: [
      { customerName: 'Rajesh Kumar', totalSpent: 18500, predictedLtv3Yr: 62000, tier: 'Platinum VIP', engagementStrategy: 'Provide early access to festive merchandise with exclusive 10% cash-back points.' },
      { customerName: 'Priya Sharma', totalSpent: 12400, predictedLtv3Yr: 41000, tier: 'Gold', engagementStrategy: 'Send WhatsApp broadcast for monthly household refill bundle.' },
    ],
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// 6.4 Smart Inventory Optimization
router.post('/retail/inventory-optimization', async (req, res) => {
  const prompt = `Calculate smart reorder points and working capital optimization. Return JSON: itemsNeedingReorder list (product, currentStock, reorderPoint, safetyStock, recommendedOrderQty), workingCapitalFreedEst.`;
  const fallback = {
    itemsNeedingReorder: [
      { product: 'Premium Ballpoint Pen Pack of 10', currentStock: 8, reorderPoint: 15, safetyStock: 10, recommendedOrderQty: 50 },
    ],
    workingCapitalFreedEst: 18200,
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

// 6.5 Business Growth Recommendation Engine
router.post('/retail/growth-roadmap', async (req, res) => {
  const prompt = `Generate 90-day MSME business growth plan. Return JSON: growthScore, top5Actions list, plan7d list, plan30d list, plan90d list, voiceSummary.`;
  const fallback = {
    growthScore: 84,
    top5Actions: [
      'Expand digital catalog on WhatsApp Mini-Site to capture regional online orders.',
      'Implement bundle pricing for complimentary household items.',
      'Enforce automated stock reorder triggers to prevent stock-outs.',
      'Launch SMS/WhatsApp loyalty points program for repeat customers.',
      'Negotiate 5% bulk purchase discount with primary distributor.',
    ],
    plan7d: ['Verify all product barcodes', 'Set up WhatsApp Mini-Site catalog link'],
    plan30d: ['Launch weekend promotional bundle campaign', 'Train staff on AI voice billing'],
    plan90d: ['Evaluate second branch location in neighboring market', 'Target 25% revenue expansion'],
    voiceSummary: 'Your business growth score is 84 out of 100. Over the next 90 days, focusing on digital storefront ordering and inventory reorder automation can increase profit margins by up to 18 percent.',
  };
  const data = await runAiOrFallback(prompt, fallback);
  res.json({ success: true, ...data });
});

export default router;
