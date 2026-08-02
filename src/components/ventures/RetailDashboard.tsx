import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShoppingBag,
  Barcode,
  TrendingUp,
  Sparkles,
  PieChart,
  UserCheck,
  PackageCheck,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Volume2,
} from 'lucide-react';

export const RetailDashboard: React.FC = () => {
  const { products, sales, currentBusiness, language } = useApp();

  const [activeTab, setActiveTab] = useState<'bi' | 'profit' | 'clv' | 'inventory' | 'growth'>('bi');

  // --- 6.1 Unified BI State ---
  const [biLoading, setBiLoading] = useState(false);
  const [biResult, setBiResult] = useState<any>(null);

  // --- 6.2 Profit Optimization State ---
  const [profitLoading, setProfitLoading] = useState(false);
  const [profitResult, setProfitResult] = useState<any>(null);

  // --- 6.3 Customer Lifetime Value State ---
  const [clvLoading, setClvLoading] = useState(false);
  const [clvResult, setClvResult] = useState<any>(null);

  // --- 6.4 Smart Inventory Optimization State ---
  const [invLoading, setInvLoading] = useState(false);
  const [invResult, setInvResult] = useState<any>(null);

  // --- 6.5 Business Growth Roadmap State ---
  const [growthLoading, setGrowthLoading] = useState(false);
  const [growthResult, setGrowthResult] = useState<any>(null);

  const handleRunBi = async () => {
    setBiLoading(true);
    try {
      const res = await fetch('/api/ventures/retail/unified-bi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: currentBusiness.id }),
      });
      const data = await res.json();
      setBiResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setBiLoading(false);
    }
  };

  const handleRunProfit = async () => {
    setProfitLoading(true);
    try {
      const res = await fetch('/api/ventures/retail/profit-optimization', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: currentBusiness.id }),
      });
      const data = await res.json();
      setProfitResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setProfitLoading(false);
    }
  };

  const handleRunClv = async () => {
    setClvLoading(true);
    try {
      const res = await fetch('/api/ventures/retail/clv-prediction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: currentBusiness.id }),
      });
      const data = await res.json();
      setClvResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setClvLoading(false);
    }
  };

  const handleRunInv = async () => {
    setInvLoading(true);
    try {
      const res = await fetch('/api/ventures/retail/inventory-optimization', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: currentBusiness.id }),
      });
      const data = await res.json();
      setInvResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setInvLoading(false);
    }
  };

  const handleRunGrowth = async () => {
    setGrowthLoading(true);
    try {
      const res = await fetch('/api/ventures/retail/growth-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: currentBusiness.id }),
      });
      const data = await res.json();
      setGrowthResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setGrowthLoading(false);
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : language === 'ta' ? 'ta-IN' : 'en-IN';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-500/30 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShoppingBag className="w-5 h-5 text-purple-400" />
            <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider">
              General Retail Operations & BI
            </span>
          </div>
          <h2 className="text-2xl font-black text-white">{currentBusiness.name}</h2>
          <p className="text-xs text-slate-300 mt-1">
            Unified BI Briefing • Profit Optimization • Customer LTV Prediction • 90-Day Growth Roadmap
          </p>
        </div>

        <div className="flex gap-2">
          <div className="px-4 py-2 bg-purple-900/60 border border-purple-500/30 rounded-xl text-center">
            <div className="text-lg font-bold text-purple-400">{products.length}</div>
            <div className="text-[10px] text-slate-300">Catalog SKUs</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 border-b border-slate-800">
        <button
          onClick={() => setActiveTab('bi')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'bi'
              ? 'bg-purple-500 text-slate-950 shadow-lg shadow-purple-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <PieChart className="w-4 h-4" /> 6.1 Unified BI
        </button>

        <button
          onClick={() => setActiveTab('profit')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'profit'
              ? 'bg-purple-500 text-slate-950 shadow-lg shadow-purple-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4" /> 6.2 Profit Optimization
        </button>

        <button
          onClick={() => setActiveTab('clv')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'clv'
              ? 'bg-purple-500 text-slate-950 shadow-lg shadow-purple-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <UserCheck className="w-4 h-4" /> 6.3 Customer Lifetime Value
        </button>

        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'inventory'
              ? 'bg-purple-500 text-slate-950 shadow-lg shadow-purple-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <PackageCheck className="w-4 h-4" /> 6.4 Smart Reorder Points
        </button>

        <button
          onClick={() => setActiveTab('growth')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'growth'
              ? 'bg-purple-500 text-slate-950 shadow-lg shadow-purple-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <TrendingUp className="w-4 h-4" /> 6.5 Growth Roadmap
        </button>
      </div>

      {/* TAB 6.1 Unified BI */}
      {activeTab === 'bi' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-purple-400 flex items-center gap-2">
              <PieChart className="w-5 h-5" /> Unified Business Intelligence Dashboard
            </h3>
            <button
              onClick={handleRunBi}
              disabled={biLoading}
              className="px-4 py-2 bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {biLoading ? 'Briefing...' : 'Generate Daily AI BI Briefing'}
            </button>
          </div>

          {biResult ? (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400 block">Health Score</span>
                  <span className="text-2xl font-bold text-purple-400">{biResult.businessHealthScore}/100</span>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400 block">Profit Margin</span>
                  <span className="text-2xl font-bold text-emerald-400">{biResult.profitMarginPct}%</span>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400 block">Inventory Turnover</span>
                  <span className="text-2xl font-bold text-slate-200">{biResult.inventoryTurnover}</span>
                </div>
              </div>

              <div className="p-4 bg-purple-950/40 border border-purple-500/30 rounded-xl space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-purple-300 uppercase">Executive AI Daily Briefing</h4>
                  <button
                    onClick={() => speakText(biResult.dailyAiBriefing)}
                    className="p-1.5 bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 rounded-lg"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-200">{biResult.dailyAiBriefing}</p>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
              Click "Generate Daily AI BI Briefing" to consolidate sales, margins and turnover metrics.
            </div>
          )}
        </div>
      )}

      {/* TAB 6.2 Profit Optimization */}
      {activeTab === 'profit' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-purple-400 flex items-center gap-2">
              <Sparkles className="w-5 h-5" /> AI Profit Optimization & Leakage Audit
            </h3>
            <button
              onClick={handleRunProfit}
              disabled={profitLoading}
              className="px-4 py-2 bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {profitLoading ? 'Auditing Margins...' : 'Audit Product Margins'}
            </button>
          </div>

          {profitResult ? (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold text-amber-300 uppercase">Low Margin Products Identified</h4>
              <div className="space-y-2">
                {profitResult.lowMarginProducts?.map((p: any, idx: number) => (
                  <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <h5 className="font-bold text-slate-100">{p.name}</h5>
                      <p className="text-slate-400">Current Margin: {p.currentMarginPct}%</p>
                    </div>
                    <div className="text-right">
                      <span className="text-emerald-400 font-bold block">Rec Price: ₹{p.recommendedPrice}</span>
                      <span className="text-[10px] text-slate-400">{p.profitImprovementEst}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
              Click "Audit Product Margins" to flag sub-optimal pricing and distributor negotiation targets.
            </div>
          )}
        </div>
      )}

      {/* TAB 6.3 Customer Lifetime Value */}
      {activeTab === 'clv' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-purple-400 flex items-center gap-2">
              <UserCheck className="w-5 h-5" /> Customer Lifetime Value (CLV) & Tier Predictor
            </h3>
            <button
              onClick={handleRunClv}
              disabled={clvLoading}
              className="px-4 py-2 bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {clvLoading ? 'Calculating CLV...' : 'Predict Customer LTV'}
            </button>
          </div>

          {clvResult ? (
            <div className="space-y-3 pt-4 border-t border-slate-800">
              {clvResult.topCustomersClv?.map((c: any, i: number) => (
                <div key={i} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex justify-between text-xs">
                  <div>
                    <h5 className="font-bold text-slate-100">{c.customerName} ({c.tier})</h5>
                    <p className="text-slate-400">{c.engagementStrategy}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-purple-300">Spent: ₹{c.totalSpent}</span>
                    <span className="block text-emerald-400 font-bold">Predicted LTV: ₹{c.predictedLtv3Yr}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
              Click "Predict Customer LTV" to tier customers into Platinum, Gold, Silver and assign engagement strategies.
            </div>
          )}
        </div>
      )}

      {/* TAB 6.4 Smart Reorder Points */}
      {activeTab === 'inventory' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-purple-400 flex items-center gap-2">
              <PackageCheck className="w-5 h-5" /> Smart Reorder Points & Working Capital
            </h3>
            <button
              onClick={handleRunInv}
              disabled={invLoading}
              className="px-4 py-2 bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {invLoading ? 'Calculating Safety Stock...' : 'Calculate Reorder Triggers'}
            </button>
          </div>

          {invResult ? (
            <div className="space-y-3 pt-4 border-t border-slate-800">
              {invResult.itemsNeedingReorder?.map((item: any, idx: number) => (
                <div key={idx} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex justify-between text-xs">
                  <div>
                    <h5 className="font-bold text-slate-100">{item.product}</h5>
                    <p className="text-slate-400">Current Stock: {item.currentStock} | Safety Stock: {item.safetyStock}</p>
                  </div>
                  <span className="font-bold text-purple-300">Order Qty: {item.recommendedOrderQty} units</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
              Click "Calculate Reorder Triggers" to optimize stock levels and prevent cash tie-up.
            </div>
          )}
        </div>
      )}

      {/* TAB 6.5 Growth Roadmap */}
      {activeTab === 'growth' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-purple-400 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" /> 90-Day MSME Business Growth Roadmap
            </h3>
            <button
              onClick={handleRunGrowth}
              disabled={growthLoading}
              className="px-4 py-2 bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {growthLoading ? 'Generating Roadmap...' : 'Generate 90-Day Growth Plan'}
            </button>
          </div>

          {growthResult ? (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center">
                <div>
                  <span className="text-xs text-slate-400 block">Growth Potential Index</span>
                  <span className="text-2xl font-bold text-purple-400">{growthResult.growthScore}/100</span>
                </div>
                <button
                  onClick={() => speakText(growthResult.voiceSummary)}
                  className="px-4 py-2 bg-purple-500 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2"
                >
                  <Volume2 className="w-4 h-4" /> Listen Voice Briefing
                </button>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-purple-300 uppercase">Top 5 Growth Actions</h4>
                <ol className="list-decimal list-inside text-xs text-slate-200 space-y-1">
                  {growthResult.top5Actions?.map((act: string, idx: number) => (
                    <li key={idx}>{act}</li>
                  ))}
                </ol>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
              Click "Generate 90-Day Growth Plan" to construct step-by-step MSME revenue expansion strategies.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
