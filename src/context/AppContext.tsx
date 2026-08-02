import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Business,
  Customer,
  Expense,
  LanguageCode,
  MiniSiteData,
  ProductItem,
  Sale,
  ThemeMode,
  VentureCategory,
  Appointment,
} from '../types';
import {
  INITIAL_BUSINESSES,
  INITIAL_PRODUCTS,
  INITIAL_CUSTOMERS,
  INITIAL_SALES,
  INITIAL_EXPENSES,
  INITIAL_APPOINTMENTS,
  INITIAL_MINISITES,
} from '../data/mockDatabase';

interface AppContextType {
  businesses: Business[];
  currentBusiness: Business;
  setCurrentBusiness: (biz: Business) => void;
  venture: VentureCategory;
  setVenture: (venture: VentureCategory) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  currentRoute: string;
  setCurrentRoute: (route: string) => void;

  products: ProductItem[];
  customers: Customer[];
  sales: Sale[];
  expenses: Expense[];
  appointments: Appointment[];
  miniSite: MiniSiteData | null;

  // Actions
  refreshData: () => Promise<void>;
  switchBusiness: (bizId: string) => void;
  addBusiness: (biz: Partial<Business>) => Promise<Business>;
  updateBusiness: (updated: Partial<Business>) => Promise<void>;
  addProduct: (product: Partial<ProductItem>) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  recordSale: (sale: Partial<Sale>) => Promise<void>;
  recordExpense: (expense: Partial<Expense>) => Promise<void>;
  addCustomer: (customer: Partial<Customer>) => Promise<void>;
  bookAppointment: (appointment: Partial<Appointment>) => Promise<void>;
  saveMiniSite: (siteData: MiniSiteData) => Promise<void>;

  // Voice & Modals
  isVoiceOpen: boolean;
  setIsVoiceOpen: (open: boolean) => void;
  isFashionScanOpen: boolean;
  setIsFashionScanOpen: (open: boolean) => void;
  isCameraOpen: boolean;
  setIsCameraOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [businesses, setBusinesses] = useState<Business[]>(INITIAL_BUSINESSES);
  const [currentBusiness, setCurrentBusinessState] = useState<Business>(INITIAL_BUSINESSES[0]);
  const [venture, setVentureState] = useState<VentureCategory>(INITIAL_BUSINESSES[0].venture);
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('aarozhil_language');
      if (saved) return saved as LanguageCode;
    }
    return 'en';
  });

  // Sync language with i18n, DOM attributes, RTL direction, and persistence
  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('aarozhil_language', lang);
      document.documentElement.lang = lang;
      const isRTL = lang === 'ur' || lang === 'ks' || lang === 'sd';
      document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
      
      // Persist to backend user preferences
      fetch('/api/user/preferences/language', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preferredLanguage: lang, businessId: currentBusiness.id }),
      }).catch(() => {});
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
    const isRTL = language === 'ur' || language === 'ks' || language === 'sd';
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  }, [language]);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('aarozhil_theme');
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        return saved as ThemeMode;
      }
    }
    return 'dark';
  });
  const [currentRoute, setCurrentRoute] = useState<string>('dashboard');

  const [products, setProducts] = useState<ProductItem[]>(
    INITIAL_PRODUCTS.filter((p) => p.businessId === INITIAL_BUSINESSES[0].id)
  );
  const [customers, setCustomers] = useState<Customer[]>(
    INITIAL_CUSTOMERS.filter((c) => c.businessId === INITIAL_BUSINESSES[0].id)
  );
  const [sales, setSales] = useState<Sale[]>(
    INITIAL_SALES.filter((s) => s.businessId === INITIAL_BUSINESSES[0].id)
  );
  const [expenses, setExpenses] = useState<Expense[]>(
    INITIAL_EXPENSES.filter((e) => e.businessId === INITIAL_BUSINESSES[0].id)
  );
  const [appointments, setAppointments] = useState<Appointment[]>(
    INITIAL_APPOINTMENTS.filter((a) => a.businessId === INITIAL_BUSINESSES[0].id)
  );
  const [miniSite, setMiniSite] = useState<MiniSiteData | null>(
    INITIAL_MINISITES[INITIAL_BUSINESSES[0].slug] || null
  );

  const [isVoiceOpen, setIsVoiceOpen] = useState<boolean>(false);
  const [isFashionScanOpen, setIsFashionScanOpen] = useState<boolean>(false);
  const [isCameraOpen, setIsCameraOpen] = useState<boolean>(false);

  // Sync theme with body class & attributes
  useEffect(() => {
    const root = document.documentElement;

    const applyTheme = (mode: ThemeMode) => {
      let isDark = mode === 'dark';
      if (mode === 'system') {
        isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      }

      if (isDark) {
        root.classList.add('dark');
        root.classList.remove('light');
        root.setAttribute('data-theme', 'dark');
      } else {
        root.classList.remove('dark');
        root.classList.add('light');
        root.setAttribute('data-theme', 'light');
      }
    };

    applyTheme(theme);
    localStorage.setItem('aarozhil_theme', theme);

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = () => applyTheme('system');
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, [theme]);

  const setVenture = (v: VentureCategory) => {
    setVentureState(v);
    const match = businesses.find((b) => b.venture === v);
    if (match && match.id !== currentBusiness.id) {
      switchBusiness(match.id);
    }
  };

  const fetchBusinessData = async (bizId: string) => {
    try {
      const pRes = await fetch(`/api/businesses/${bizId}/products`);
      const pData = await pRes.json();
      if (pData.success) setProducts(pData.products);

      const sRes = await fetch(`/api/businesses/${bizId}/sales`);
      const sData = await sRes.json();
      if (sData.success) setSales(sData.sales);

      const eRes = await fetch(`/api/businesses/${bizId}/expenses`);
      const eData = await eRes.json();
      if (eData.success) setExpenses(eData.expenses);

      const cRes = await fetch(`/api/businesses/${bizId}/customers`);
      const cData = await cRes.json();
      if (cData.success) setCustomers(cData.customers);

      const aRes = await fetch(`/api/businesses/${bizId}/appointments`);
      const aData = await aRes.json();
      if (aData.success) setAppointments(aData.appointments);

      const bizObj = businesses.find((b) => b.id === bizId) || currentBusiness;
      if (bizObj.slug) {
        const mRes = await fetch(`/api/minisite/${bizObj.slug}`);
        const mData = await mRes.json();
        if (mData.success) setMiniSite(mData.siteData);
      }
    } catch (err) {
      console.warn('Backend API fetch error, fallback to local memory state', err);
    }
  };

  const switchBusiness = (bizId: string) => {
    const found = businesses.find((b) => b.id === bizId);
    if (found) {
      setCurrentBusinessState(found);
      setVentureState(found.venture);
      fetchBusinessData(found.id);
    }
  };

  const setCurrentBusiness = (biz: Business) => {
    setCurrentBusinessState(biz);
    setVentureState(biz.venture);
    fetchBusinessData(biz.id);
  };

  const updateBusiness = async (updated: Partial<Business>) => {
    const merged = { ...currentBusiness, ...updated };
    setCurrentBusinessState(merged);
    setBusinesses((prev) => prev.map((b) => (b.id === merged.id ? merged : b)));
  };

  const addBusiness = async (biz: Partial<Business>): Promise<Business> => {
    try {
      const res = await fetch('/api/businesses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(biz),
      });
      const data = await res.json();
      if (data.success) {
        const newBiz = data.business;
        setBusinesses((prev) => [...prev, newBiz]);
        setCurrentBusinessState(newBiz);
        setVentureState(newBiz.venture);
        fetchBusinessData(newBiz.id);
        return newBiz;
      }
    } catch (err) {
      console.error(err);
    }

    const fallbackBiz: Business = {
      id: `biz-${Date.now()}`,
      name: biz.name || 'New Business',
      ownerName: biz.ownerName || 'Business Owner',
      phone: biz.phone || '9999999999',
      location: biz.location || 'India',
      venture: biz.venture || 'grocery',
      isMultiBusinessOwner: true,
      createdAt: new Date().toISOString().split('T')[0],
      currency: '₹',
      whatsappNumber: '919999999999',
      slug: (biz.name || 'new-business').toLowerCase().replace(/\s+/g, '-'),
    };
    setBusinesses((prev) => [...prev, fallbackBiz]);
    setCurrentBusinessState(fallbackBiz);
    setVentureState(fallbackBiz.venture);
    return fallbackBiz;
  };

  const addProduct = async (product: Partial<ProductItem>) => {
    try {
      const res = await fetch(`/api/businesses/${currentBusiness.id}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
      });
      const data = await res.json();
      if (data.success) {
        if (product.id) {
          setProducts((prev) => prev.map((p) => (p.id === product.id ? data.product : p)));
        } else {
          setProducts((prev) => [...prev, data.product]);
        }
        return;
      }
    } catch (err) {
      console.error(err);
    }

    const newP: ProductItem = {
      id: product.id || `prod-${Date.now()}`,
      businessId: currentBusiness.id,
      name: product.name || 'New Item',
      category: product.category || 'General',
      price: product.price || 100,
      costPrice: product.costPrice || 70,
      stockQty: product.stockQty || 10,
      minStockAlert: product.minStockAlert || 5,
      venture: currentBusiness.venture,
      unit: product.unit || 'units',
      imageUrl: product.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
      ...product,
    };
    setProducts((prev) => (product.id ? prev.map((p) => (p.id === product.id ? newP : p)) : [...prev, newP]));
  };

  const deleteProduct = async (productId: string) => {
    try {
      await fetch(`/api/businesses/${currentBusiness.id}/products/${productId}`, {
        method: 'DELETE',
      });
    } catch (err) {
      console.error(err);
    }
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const recordSale = async (sale: Partial<Sale>) => {
    try {
      const res = await fetch(`/api/businesses/${currentBusiness.id}/sales`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sale),
      });
      const data = await res.json();
      if (data.success) {
        setSales((prev) => [data.sale, ...prev]);
        fetchBusinessData(currentBusiness.id);
        return;
      }
    } catch (err) {
      console.error(err);
    }

    const newSale: Sale = {
      id: `sale-${Date.now()}`,
      businessId: currentBusiness.id,
      date: new Date().toISOString().split('T')[0],
      items: sale.items || [],
      totalAmount: sale.totalAmount || 0,
      paymentStatus: sale.paymentStatus || 'paid',
      paymentMethod: sale.paymentMethod || 'cash',
      customerName: sale.customerName || 'Walk-in Customer',
    };
    setSales((prev) => [newSale, ...prev]);
  };

  const recordExpense = async (expense: Partial<Expense>) => {
    try {
      const res = await fetch(`/api/businesses/${currentBusiness.id}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense),
      });
      const data = await res.json();
      if (data.success) {
        setExpenses((prev) => [data.expense, ...prev]);
        return;
      }
    } catch (err) {
      console.error(err);
    }

    const newExp: Expense = {
      id: `exp-${Date.now()}`,
      businessId: currentBusiness.id,
      date: new Date().toISOString().split('T')[0],
      category: expense.category || 'General',
      description: expense.description || '',
      amount: expense.amount || 0,
      status: expense.status || 'paid',
    };
    setExpenses((prev) => [newExp, ...prev]);
  };

  const addCustomer = async (customer: Partial<Customer>) => {
    try {
      const res = await fetch(`/api/businesses/${currentBusiness.id}/customers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customer),
      });
      const data = await res.json();
      if (data.success) {
        setCustomers((prev) => [data.customer, ...prev]);
        return;
      }
    } catch (err) {
      console.error(err);
    }

    const newCust: Customer = {
      id: `cust-${Date.now()}`,
      businessId: currentBusiness.id,
      name: customer.name || 'New Customer',
      phone: customer.phone || '9999999999',
      totalPurchases: 0,
      pendingDues: customer.pendingDues || 0,
      lastVisit: new Date().toISOString().split('T')[0],
    };
    setCustomers((prev) => [newCust, ...prev]);
  };

  const bookAppointment = async (appointment: Partial<Appointment>) => {
    try {
      const res = await fetch(`/api/businesses/${currentBusiness.id}/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(appointment),
      });
      const data = await res.json();
      if (data.success) {
        setAppointments((prev) => [data.appointment, ...prev]);
        return;
      }
    } catch (err) {
      console.error(err);
    }

    const newApp: Appointment = {
      id: `app-${Date.now()}`,
      businessId: currentBusiness.id,
      customerName: appointment.customerName || 'Guest',
      customerPhone: appointment.customerPhone || '9999999999',
      serviceName: appointment.serviceName || 'Standard Service',
      date: appointment.date || new Date().toISOString().split('T')[0],
      time: appointment.time || '10:00',
      durationMinutes: appointment.durationMinutes || 60,
      status: 'scheduled',
    };
    setAppointments((prev) => [newApp, ...prev]);
  };

  const saveMiniSite = async (siteData: MiniSiteData) => {
    try {
      await fetch('/api/minisite/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: currentBusiness.slug, siteData }),
      });
      setMiniSite(siteData);
    } catch (err) {
      setMiniSite(siteData);
    }
  };

  const refreshData = async () => {
    await fetchBusinessData(currentBusiness.id);
  };

  return (
    <AppContext.Provider
      value={{
        businesses,
        currentBusiness,
        setCurrentBusiness,
        venture,
        setVenture,
        language,
        setLanguage,
        theme,
        setTheme,
        currentRoute,
        setCurrentRoute,
        products,
        customers,
        sales,
        expenses,
        appointments,
        miniSite,
        refreshData,
        switchBusiness,
        addBusiness,
        updateBusiness,
        addProduct,
        deleteProduct,
        recordSale,
        recordExpense,
        addCustomer,
        bookAppointment,
        saveMiniSite,
        isVoiceOpen,
        setIsVoiceOpen,
        isFashionScanOpen,
        setIsFashionScanOpen,
        isCameraOpen,
        setIsCameraOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
