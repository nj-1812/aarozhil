import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { t } from '../data/translations';
import { ALL_LANGUAGES } from '../data/languages';
import { VentureCategory } from '../types';
import { Settings, Save, Check, Globe, Moon, Sun, Building2, Sparkles } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';

export const SettingsPage: React.FC = () => {
  const { currentBusiness, updateBusiness, venture, setVenture, language, setLanguage, theme, setTheme } = useApp();

  const [bizName, setBizName] = useState(currentBusiness.name);
  const [ownerName, setOwnerName] = useState(currentBusiness.ownerName);
  const [phone, setPhone] = useState(currentBusiness.phone);
  const [location, setLocation] = useState(currentBusiness.location);
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateBusiness({
      name: bizName,
      ownerName,
      phone,
      location,
      venture,
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
          <Settings className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-white">{t('nav.settings', language)}</h1>
          <p className="text-xs text-slate-400">Platform preferences, Venture Category & Business profile</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-5 shadow-xl">
        <h2 className="text-base font-bold text-purple-300 flex items-center gap-2">
          <Building2 className="w-4 h-4" />
          Business Profile
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-slate-400 mb-1">Business Name</label>
            <input
              type="text"
              required
              value={bizName}
              onChange={(e) => setBizName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Active Venture Category</label>
            <select
              value={venture}
              onChange={(e) => setVenture(e.target.value as VentureCategory)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white capitalize"
            >
              <option value="grocery">Grocery & Food</option>
              <option value="pharmacy">Pharmacy & Healthcare</option>
              <option value="apparel">Apparel & Fashion</option>
              <option value="electronics">Electronics & Hardware</option>
              <option value="services">Services & Salon</option>
              <option value="retail">General Retail</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Owner Name</label>
            <input
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 space-y-3">
          <h2 className="text-base font-bold text-purple-300 flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Language & Interface Theme
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 mb-1">{t('lang.title', language)}</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white font-semibold cursor-pointer"
              >
                {ALL_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName} — {l.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Theme Mode</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  id="theme-btn-light"
                  onClick={() => setTheme('light')}
                  className={`py-2 px-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    theme === 'light'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-500 font-bold shadow-sm'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>Light</span>
                </button>

                <button
                  type="button"
                  id="theme-btn-dark"
                  onClick={() => setTheme('dark')}
                  className={`py-2 px-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    theme === 'dark'
                      ? 'bg-purple-600/30 border-purple-500 text-purple-300 font-bold shadow-sm'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5 text-purple-400" />
                  <span>Dark</span>
                </button>

                <button
                  type="button"
                  id="theme-btn-system"
                  onClick={() => setTheme('system')}
                  className={`py-2 px-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    theme === 'system'
                      ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300 font-bold shadow-sm'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>System</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 flex items-center gap-2"
        >
          {saved ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
          <span>{saved ? 'Settings Saved!' : 'Save Settings'}</span>
        </button>
      </form>
    </div>
  );
};
