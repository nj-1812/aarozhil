import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { VentureCategory } from '../types';
import {
  Store,
  Phone,
  MapPin,
  MessageSquare,
  ArrowLeft,
  Share2,
  Check,
  ShoppingBag,
  Sparkles,
  Utensils,
  Pill,
  Shirt,
  Cpu,
  Scissors,
} from 'lucide-react';

const VENTURE_ICONS: Record<VentureCategory, React.ReactNode> = {
  grocery: <Utensils className="w-4 h-4 text-emerald-600" />,
  pharmacy: <Pill className="w-4 h-4 text-cyan-600" />,
  apparel: <Shirt className="w-4 h-4 text-pink-600" />,
  electronics: <Cpu className="w-4 h-4 text-blue-600" />,
  services: <Scissors className="w-4 h-4 text-amber-600" />,
  retail: <ShoppingBag className="w-4 h-4 text-purple-600" />,
};

export const MiniSiteViewer: React.FC = () => {
  const { currentBusiness, products, setCurrentRoute } = useApp();
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const getWhatsAppOrderUrl = (item: any) => {
    const text = `Hello ${currentBusiness.name}, I would like to order: ${item.name} (Price: ₹${item.price})`;
    const cleanPhone = (currentBusiness.phone || '9876543210').replace(/\D/g, '');
    return `https://wa.me/91${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-16">
      {/* Top Admin Return Bar */}
      <div className="bg-slate-900 text-white px-4 py-2 flex items-center justify-between text-xs sticky top-0 z-50">
        <button
          onClick={() => setCurrentRoute('minisite')}
          className="flex items-center gap-1.5 text-purple-300 hover:text-white font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to OS Editor</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-slate-400 hidden sm:inline">Public Storefront Preview</span>
          <button
            onClick={handleShare}
            className="px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-bold flex items-center gap-1"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copied!' : 'Share Store Link'}</span>
          </button>
        </div>
      </div>

      {/* Storefront Hero */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white py-12 px-4 border-b border-purple-800">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="w-20 h-20 rounded-2xl bg-white/10 border border-white/20 p-2 overflow-hidden flex items-center justify-center shrink-0 shadow-2xl">
            <img src={currentBusiness.logoUrl} alt={currentBusiness.name} className="w-full h-full object-cover rounded-xl" />
          </div>

          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-bold uppercase tracking-wide flex items-center gap-1">
                {VENTURE_ICONS[currentBusiness.venture]}
                {currentBusiness.venture}
              </span>
            </div>
            <h1 className="text-3xl font-black">{currentBusiness.name}</h1>
            <p className="text-sm text-purple-200 mt-1">{currentBusiness.miniSiteSlogan || 'Your Trusted Local Store'}</p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-3 text-xs text-slate-300">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-purple-400" />
                <span>{currentBusiness.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>+91 {currentBusiness.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Catalog */}
      <main className="max-w-4xl mx-auto px-4 mt-8 space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-purple-600" />
            Featured Products & Services
          </h2>
          <span className="text-xs text-slate-500">{products.length} Items Available</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="aspect-video bg-slate-100 overflow-hidden">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-bold text-slate-900 text-base">{item.name}</h3>
                  <p className="text-xs text-slate-500 capitalize">{item.category}</p>
                  <div className="text-lg font-black text-emerald-600">₹{item.price}</div>
                </div>
              </div>

              <div className="p-4 pt-0">
                <a
                  href={getWhatsAppOrderUrl(item)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Order via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
