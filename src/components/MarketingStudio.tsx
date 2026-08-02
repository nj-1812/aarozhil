import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { t } from '../data/translations';
import { Sparkles, MessageSquare, Send, RefreshCw } from 'lucide-react';
import { SocialShareBar } from './SocialShareBar';

export const MarketingStudio: React.FC = () => {
  const { currentBusiness, venture, language } = useApp();

  const [topic, setTopic] = useState('Festive Sale & Free Home Delivery');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedData, setGeneratedData] = useState<any>({
    tagline: 'Authentic Crafts, Unmatched Quality - Brought Directly to Your Doorstep!',
    whatsappBroadcast: '🎉 Festive Special Announcement from ' + currentBusiness.name + '!\n\nGet up to 25% off on all collections + FREE Express Shipping. Order today via our online storefront!',
    instagramCaption: 'Elevate your style with handcrafted elegance. Perfect for festivals, celebrations & special moments. Tap link in bio to shop now!',
  });

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai/marketing-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: currentBusiness.name,
          venture,
          topic,
          targetLanguage: language,
        }),
      });

      const json = await res.json();
      if (json.success && json.marketing) {
        setGeneratedData(json.marketing);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const currentPayload = {
    title: topic || 'Festive Special Offer',
    body: generatedData?.whatsappBroadcast || generatedData?.tagline || 'Special promotional campaign from ' + currentBusiness.name,
    hashtags: [currentBusiness.name.replace(/\s+/g, ''), 'FestiveOffer', 'ShopLocal', 'IndianVenture', 'TrendingNow'],
    ctaUrl: 'https://aarozhil.com',
    businessName: currentBusiness.name,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950 via-slate-900 to-pink-950 border border-purple-500/30 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-5 h-5 text-pink-400" />
            <span className="text-xs font-semibold text-pink-300 uppercase tracking-wider">
              Multilingual AI Marketing Studio
            </span>
          </div>
          <h1 className="text-2xl font-black">{t('nav.marketing', language)}</h1>
          <p className="text-xs text-slate-300 mt-1">
            Generate slogans, social posts & WhatsApp broadcasts with 1-click multi-platform sharing
          </p>
        </div>
      </div>

      {/* Inputs */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4 shadow-xl">
        <label className="block text-xs font-semibold text-slate-400">Campaign / Offer Topic</label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Diwali Festival Offer 20% discount on all items"
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-purple-500"
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-95 text-white font-bold text-xs shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>Generate Marketing</span>
          </button>
        </div>
      </div>

      {/* One-Click Social Media Publisher Section */}
      <div className="p-6 bg-slate-900 border border-purple-500/30 rounded-2xl text-white shadow-xl space-y-4">
        <SocialShareBar payload={currentPayload} />
      </div>

      {/* Generated Content Cards */}
      {generatedData && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in">
          {/* Tagline Card */}
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-3">
            <h3 className="text-base font-bold text-purple-300">Brand Slogan / Tagline</h3>
            <p className="text-lg font-black text-slate-100 p-4 bg-slate-950 rounded-xl border border-slate-800">
              "{generatedData.tagline}"
            </p>
          </div>

          {/* WhatsApp Broadcast */}
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-3">
            <h3 className="text-base font-bold text-emerald-400 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              WhatsApp Customer Broadcast Message
            </h3>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-200 whitespace-pre-wrap">
              {generatedData.whatsappBroadcast}
            </div>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(generatedData.whatsappBroadcast)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors"
            >
              <Send className="w-4 h-4" />
              Send Direct to WhatsApp Contacts
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

