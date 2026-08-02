/**
 * AAROZHIL - Business Growth Operating System Types
 */

export type VentureCategory =
  | 'grocery'
  | 'pharmacy'
  | 'apparel'
  | 'electronics'
  | 'services'
  | 'retail';

export type LanguageCode =
  | 'en'
  | 'as'
  | 'bn'
  | 'brx'
  | 'doi'
  | 'gu'
  | 'hi'
  | 'kn'
  | 'ks'
  | 'kok'
  | 'mai'
  | 'ml'
  | 'mni'
  | 'mr'
  | 'ne'
  | 'or'
  | 'pa'
  | 'sa'
  | 'sat'
  | 'sd'
  | 'ta'
  | 'te'
  | 'ur';

export type ThemeMode = 'dark' | 'light' | 'system';

export interface Business {
  id: string;
  name: string;
  ownerName: string;
  phone: string;
  email?: string;
  location: string;
  venture: VentureCategory;
  logoUrl?: string;
  tagline?: string;
  description?: string;
  isMultiBusinessOwner: boolean;
  createdAt: string;
  currency: string;
  whatsappNumber: string;
  slug: string;
  miniSiteSlogan?: string;
  miniSitePublished?: boolean;
}

export interface ProductItem {
  id: string;
  businessId: string;
  name: string;
  category: string;
  price: number;
  costPrice: number;
  stockQty: number;
  minStockAlert: number;
  sku?: string;
  imageUrl?: string;
  venture: VentureCategory;
  unit: string; // e.g. 'kg', 'grams', 'units', 'boxes', 'tablets', 'meters', 'hrs'
  
  // Venture-Specific Fields
  // Grocery & Food
  batchNo?: string;
  expiryDate?: string; // YYYY-MM-DD
  perishabilityLevel?: 'high' | 'medium' | 'low';
  spoilageRisk?: 'low' | 'moderate' | 'high';
  discountSuggestion?: number; // %

  // Pharmacy
  saltComposition?: string;
  complianceVerified?: boolean;
  substituteStockId?: string;

  // Apparel
  styleCode?: string;
  color?: string;
  size?: string;
  fabric?: string;
  variant?: string;
  seasonalTag?: 'summer' | 'winter' | 'festive' | 'all_season';
  deadstockRisk?: 'low' | 'medium' | 'high';
  virtualTryOnUrl?: string;

  // Electronics
  brand?: string;
  model?: string;
  serialNumber?: string;
  warrantyMonths?: number;
  repairStatus?: 'none' | 'under_repair' | 'repaired' | 'replaced';
  compatibilityList?: string[];

  // Services
  serviceDurationMinutes?: number;
  staffAssigned?: string;

  // General Retail
  barcode?: string;
  supplierName?: string;
}

export interface Customer {
  id: string;
  businessId: string;
  name: string;
  phone: string;
  email?: string;
  totalPurchases: number;
  pendingDues: number;
  lastVisit: string;
  notes?: string;
}

export interface SaleItem {
  productId: string;
  productName: string;
  qty: number;
  unitPrice: number;
  total: number;
}

export interface Sale {
  id: string;
  businessId: string;
  date: string;
  items: SaleItem[];
  totalAmount: number;
  paymentStatus: 'paid' | 'pending' | 'partial';
  paymentMethod: 'cash' | 'upi' | 'card' | 'credit';
  customerName?: string;
  customerPhone?: string;
  notes?: string;
}

export interface Expense {
  id: string;
  businessId: string;
  date: string;
  category: string;
  description: string;
  amount: number;
  status: 'paid' | 'pending';
}

export interface Appointment {
  id: string;
  businessId: string;
  customerName: string;
  customerPhone: string;
  serviceName: string;
  staffName?: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  durationMinutes: number;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}

export interface MiniSiteData {
  businessId: string;
  slug: string;
  bannerUrl: string;
  story: string;
  address: string;
  googleMapsUrl?: string;
  businessHours: string;
  featuredProductIds: string[];
  customMessage?: string;
  reviews: { name: string; rating: number; text: string; date: string }[];
}

export interface FashionScanResult {
  clothingType: string;
  primaryColor: string;
  pattern: string;
  fabricType: string;
  styleCategory: string;
  fitObservations: string;
  occasionSuitability: string[];
  stylingTips: string[];
  recommendedAccessories: string[];
  estimatedPriceRange: string;
  confidenceScore: number;
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  actionableText: string;
  type: 'alert' | 'opportunity' | 'forecast' | 'recommendation';
  venture: VentureCategory;
}

export interface VoiceCommandParseResult {
  intent:
    | 'navigate'
    | 'add_product'
    | 'record_expense'
    | 'add_customer'
    | 'book_appointment'
    | 'query_sales'
    | 'query_stock'
    | 'query_dues'
    | 'ai_action'
    | 'unknown';
  targetRoute?: string;
  data?: Record<string, any>;
  confirmationRequired?: boolean;
  confirmationPrompt?: string;
  responseSpeech?: string;
}
