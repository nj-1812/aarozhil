import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { t } from '../data/translations';
import { Globe, ExternalLink, Save, Share2, Sparkles, Check } from 'lucide-react';

export const MiniSiteEditor: React.FC = () => {
  const { currentBusiness, updateBusiness, setCurrentRoute, language } = useApp();

  const [slogan, setSlogan] = useState(currentBusiness.miniSiteSlogan || 'Quality Products & Personal Service');
  const [description, setDescription] = useState(currentBusiness.description || '');
  const [phone, setPhone] = useState(currentBusiness.phone || '');
  const [address, setAddress] = useState(currentBusiness.location || '');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = async () => {
    await updateBusiness({
      miniSiteSlogan: slogan,
      description,
      phone,
      location: address,
      miniSitePublished: true,
    });

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-500/30 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Globe className="w-5 h-5 text-purple-400" />
            <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider">
              WhatsApp Storefront & Mini-Site Builder
            </span>
          </div>
          <h1 className="text-2xl font-black">{t('nav.minisite', language)}</h1>
          <p className="text-xs text-slate-300 mt-1">
            Publish your live digital catalog for customer WhatsApp orders
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setCurrentRoute('minisite-view')}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4 text-emerald-400" />
            Preview Live Mini-Site
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4 shadow-xl">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Store Tagline / Slogan</label>
          <input
            type="text"
            value={slogan}
            onChange={(e) => setSlogan(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">About Business</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">WhatsApp Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Store Address / Location</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2"
        >
          {isSaved ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? 'Changes Published!' : 'Publish Storefront'}</span>
        </button>
      </div>
    </div>
  );
};
