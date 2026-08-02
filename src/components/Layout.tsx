import React from 'react';
import { useApp } from '../context/AppContext';
import { t } from '../data/translations';
import { Navbar } from './Navbar';
import { VoiceAssistant } from './VoiceAssistant';
import { CameraModal } from './CameraModal';
import { FashionScanModal } from './FashionScanModal';
import { OnboardingLanguageModal } from './OnboardingLanguageModal';

// Views
import { GroceryDashboard } from './ventures/GroceryDashboard';
import { PharmacyDashboard } from './ventures/PharmacyDashboard';
import { ApparelDashboard } from './ventures/ApparelDashboard';
import { ElectronicsDashboard } from './ventures/ElectronicsDashboard';
import { ServicesDashboard } from './ventures/ServicesDashboard';
import { RetailDashboard } from './ventures/RetailDashboard';
import { PortfolioDashboard } from './PortfolioDashboard';
import { InventoryManager } from './InventoryManager';
import { SalesManager } from './SalesManager';
import { CustomerManager } from './CustomerManager';
import { MarketingStudio } from './MarketingStudio';
import { ReportsAnalytics } from './ReportsAnalytics';
import { MiniSiteEditor } from './MiniSiteEditor';
import { MiniSiteViewer } from './MiniSiteViewer';
import { SettingsPage } from './SettingsPage';

import {
  LayoutDashboard,
  Layers,
  Package,
  Receipt,
  Users,
  Sparkles,
  BarChart2,
  Globe,
  Settings,
  Mic,
  Camera,
} from 'lucide-react';

export const Layout: React.FC = () => {
  const { currentRoute, setCurrentRoute, venture, language, setIsVoiceOpen, setIsCameraOpen } = useApp();

  // If viewing public mini-site viewer, render isolated
  if (currentRoute === 'minisite-view') {
    return <MiniSiteViewer />;
  }

  const renderDashboardView = () => {
    switch (venture) {
      case 'grocery':
        return <GroceryDashboard />;
      case 'pharmacy':
        return <PharmacyDashboard />;
      case 'apparel':
        return <ApparelDashboard />;
      case 'electronics':
        return <ElectronicsDashboard />;
      case 'services':
        return <ServicesDashboard />;
      case 'retail':
        return <RetailDashboard />;
      default:
        return <GroceryDashboard />;
    }
  };

  const renderMainContent = () => {
    switch (currentRoute) {
      case 'dashboard':
        return renderDashboardView();
      case 'portfolio':
        return <PortfolioDashboard />;
      case 'inventory':
        return <InventoryManager />;
      case 'sales':
        return <SalesManager />;
      case 'customers':
        return <CustomerManager />;
      case 'marketing':
        return <MarketingStudio />;
      case 'reports':
        return <ReportsAnalytics />;
      case 'minisite':
        return <MiniSiteEditor />;
      case 'settings':
        return <SettingsPage />;
      default:
        return renderDashboardView();
    }
  };

  const navItems = [
    { route: 'dashboard', label: t('nav.dashboard', language), icon: LayoutDashboard },
    { route: 'portfolio', label: t('nav.portfolio', language), icon: Layers },
    { route: 'inventory', label: t('nav.inventory', language), icon: Package },
    { route: 'sales', label: t('nav.sales', language), icon: Receipt },
    { route: 'customers', label: t('nav.customers', language), icon: Users },
    { route: 'marketing', label: t('nav.marketing', language), icon: Sparkles },
    { route: 'reports', label: t('nav.reports', language), icon: BarChart2 },
    { route: 'minisite', label: t('nav.minisite', language), icon: Globe },
    { route: 'settings', label: t('nav.settings', language), icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased">
      {/* Top Navbar */}
      <Navbar />

      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row gap-6 p-4 md:p-6">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 shrink-0 bg-slate-900/90 backdrop-blur-md border border-slate-800/80 rounded-2xl p-3 shadow-xl h-fit sticky top-20 z-30">
          <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  onClick={() => setCurrentRoute(item.route as any)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/80'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-purple-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Primary Viewport Area */}
        <main className="flex-1 min-w-0">{renderMainContent()}</main>
      </div>

      {/* Floating Action Triggers (Microphone & Camera) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <button
          onClick={() => setIsCameraOpen(true)}
          className="p-3.5 rounded-full bg-slate-900 border border-slate-700 text-cyan-400 shadow-xl hover:scale-105 transition-transform"
          title="Open Camera Scanner"
        >
          <Camera className="w-5 h-5" />
        </button>

        <button
          onClick={() => setIsVoiceOpen(true)}
          className="p-4 rounded-full bg-gradient-to-tr from-purple-600 via-pink-600 to-indigo-600 text-white shadow-2xl shadow-purple-600/50 hover:scale-110 active:scale-95 transition-all animate-bounce"
          title="Open AI Voice Assistant"
        >
          <Mic className="w-6 h-6" />
        </button>
      </div>

      {/* Modals */}
      <VoiceAssistant />
      <CameraModal />
      <FashionScanModal />
      <OnboardingLanguageModal />
    </div>
  );
};
