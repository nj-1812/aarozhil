import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { t } from '../data/translations';
import { LanguageSelector } from './LanguageSelector';
import { VentureCategory } from '../types';
import {
  Mic,
  Camera,
  Store,
  Globe,
  Sun,
  Moon,
  Building2,
  ChevronDown,
  Sparkles,
  Layers,
  PlusCircle,
  Briefcase,
  Utensils,
  Pill,
  Shirt,
  Cpu,
  Scissors,
  ShoppingBag,
} from 'lucide-react';

const VENTURE_ICONS: Record<VentureCategory, React.ReactNode> = {
  grocery: <Utensils className="w-4 h-4 text-emerald-400" />,
  pharmacy: <Pill className="w-4 h-4 text-cyan-400" />,
  apparel: <Shirt className="w-4 h-4 text-pink-400" />,
  electronics: <Cpu className="w-4 h-4 text-blue-400" />,
  services: <Scissors className="w-4 h-4 text-amber-400" />,
  retail: <ShoppingBag className="w-4 h-4 text-purple-400" />,
};

export const Navbar: React.FC = () => {
  const {
    currentBusiness,
    businesses,
    switchBusiness,
    venture,
    setVenture,
    language,
    setLanguage,
    theme,
    setTheme,
    setIsVoiceOpen,
    setIsCameraOpen,
    setIsFashionScanOpen,
    setCurrentRoute,
    currentRoute,
  } = useApp();

  const [isBizMenuOpen, setIsBizMenuOpen] = useState(false);
  const [isVentureMenuOpen, setIsVentureMenuOpen] = useState(false);

  const ventures: VentureCategory[] = [
    'grocery',
    'pharmacy',
    'apparel',
    'electronics',
    'services',
    'retail',
  ];

  return (
    <header id="main-navbar" className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-purple-900/30 px-4 py-3 text-white shadow-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left: Logo & Brand */}
        <div className="flex items-center gap-3">
          <button
            id="brand-home-btn"
            onClick={() => setCurrentRoute('dashboard')}
            className="flex items-center gap-2 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 flex items-center justify-center font-black text-xl text-white shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform">
              Ā
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold tracking-wide text-lg text-white">
                {t('app.title', language)}
                <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-purple-500/20 text-purple-300 rounded border border-purple-500/30 uppercase">
                  AI OS
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block line-clamp-1">
                {t('app.subtitle', language)}
              </p>
            </div>
          </button>

          {/* Active Venture Badge & Selector */}
          <div className="relative ml-2">
            <button
              id="venture-switcher-btn"
              onClick={() => setIsVentureMenuOpen(!isVentureMenuOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 text-xs font-medium text-slate-200 transition-colors"
            >
              {VENTURE_ICONS[venture]}
              <span className="capitalize">{t(`venture.${venture}`, language)}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {isVentureMenuOpen && (
              <div id="venture-dropdown" className="absolute left-0 mt-2 w-56 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="text-[11px] font-semibold text-slate-400 px-2 py-1 uppercase tracking-wider">
                  Select Venture Context
                </div>
                {ventures.map((v) => (
                  <button
                    key={v}
                    onClick={() => {
                      setVenture(v);
                      setIsVentureMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      venture === v
                        ? 'bg-purple-600/30 text-purple-300 border border-purple-500/30'
                        : 'text-slate-300 hover:bg-slate-800/80'
                    }`}
                  >
                    {VENTURE_ICONS[v]}
                    <span>{t(`venture.${v}`, language)}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center/Right Actions */}
        <div className="flex items-center gap-2">
          {/* Multi-Business Switcher */}
          <div className="relative hidden md:block">
            <button
              id="business-switcher-btn"
              onClick={() => setIsBizMenuOpen(!isBizMenuOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-800 border border-purple-500/20 text-xs text-slate-200 font-medium transition-all"
            >
              <Building2 className="w-4 h-4 text-purple-400" />
              <span className="max-w-[140px] truncate">{currentBusiness.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {isBizMenuOpen && (
              <div id="business-dropdown" className="absolute right-0 mt-2 w-64 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-2 z-50">
                <div className="flex items-center justify-between px-2 py-1 mb-1">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">My Ventures</span>
                  <button
                    onClick={() => {
                      setIsBizMenuOpen(false);
                      setCurrentRoute('portfolio');
                    }}
                    className="text-[11px] text-purple-400 hover:underline flex items-center gap-1"
                  >
                    <Layers className="w-3 h-3" />
                    Portfolio
                  </button>
                </div>
                {businesses.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => {
                      switchBusiness(b.id);
                      setIsBizMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors mb-1 ${
                      currentBusiness.id === b.id
                        ? 'bg-purple-600/30 text-purple-200 border border-purple-500/30 font-semibold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="font-medium truncate">{b.name}</div>
                    <div className="text-[10px] text-slate-400 capitalize">{b.venture} • {b.location}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Portfolio Dashboard Shortcut */}
          <button
            id="portfolio-shortcut-btn"
            onClick={() => setCurrentRoute('portfolio')}
            className={`p-2 rounded-lg border text-xs font-medium transition-colors hidden sm:flex items-center gap-1.5 ${
              currentRoute === 'portfolio'
                ? 'bg-purple-600/30 border-purple-500/50 text-purple-300'
                : 'bg-slate-800/80 border-slate-700/60 text-slate-300 hover:bg-slate-800'
            }`}
            title="Portfolio Overview"
          >
            <Layers className="w-4 h-4 text-purple-400" />
            <span className="hidden lg:inline">{t('nav.portfolio', language)}</span>
          </button>

          {/* Camera / Fashion Scan Launcher */}
          {venture === 'apparel' ? (
            <button
              id="fashion-scan-nav-btn"
              onClick={() => setIsFashionScanOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white text-xs font-semibold shadow-md shadow-pink-500/20 transition-all animate-pulse"
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">{t('fashionScan.title', language)}</span>
            </button>
          ) : (
            <button
              id="camera-nav-btn"
              onClick={() => setIsCameraOpen(true)}
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 text-slate-300 hover:text-white transition-colors"
              title="Camera Scanner"
            >
              <Camera className="w-4 h-4 text-cyan-400" />
            </button>
          )}

          {/* Voice Assistant Microphone Trigger */}
          <button
            id="voice-assistant-trigger-btn"
            onClick={() => setIsVoiceOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-purple-600/30 transition-transform active:scale-95"
            title="Voice Assistant"
          >
            <Mic className="w-4 h-4 animate-bounce text-pink-300" />
            <span className="hidden sm:inline font-bold">{t('action.voice', language)}</span>
          </button>

          {/* Language Selector */}
          <LanguageSelector />

          {/* Theme Mode Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-amber-300 transition-colors flex items-center gap-1.5"
            title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            aria-label="Toggle theme mode"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-purple-400" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
