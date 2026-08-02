import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { t } from '../../data/translations';
import {
  Utensils,
  Sparkles,
  AlertTriangle,
  TrendingUp,
  Tag,
  ShieldAlert,
  ShoppingBag,
  RefreshCw,
  CheckCircle,
  Plus,
  ArrowRight,
  Send,
  Sliders,
  DollarSign,
  PieChart as PieIcon,
  Layers,
} from 'lucide-react';

export const GroceryDashboard: React.FC = () => {
  const { products, language, currentBusiness, recordSale } = useApp();
  const groceryProds = products.filter((p) => p.venture === 'grocery');

  const [activeTab, setActiveTab] = useState<'twin' | 'forecast' | 'pricing' | 'loss' | 'basket'>('twin');

  // --- Feature 1.1 Freshness Digital Twin State ---
  const [selectedProdId, setSelectedProdId] = useState(groceryProds[0]?.id || '');
  const [temp, setTemp] = useState('4.5');
  const [humidity, setHumidity] = useState('65');
  const [refrigerated, setRefrigerated] = useState(true);
  const [twinLoading, setTwinLoading] = useState(false);
  const [twinResult, setTwinResult] = useState<any>(null);

  // --- Feature 1.2 Demand Forecast State ---
  const [forecastCat, setForecastCat] = useState('Dairy');
  const [forecastLoading, setForecastLoading] = useState(false);
  const [forecastResult, setForecastResult] = useState<any>(null);

  // --- Feature 1.3 Dynamic Pricing State ---
  const [pricingProdId, setPricingProdId] = useState(groceryProds[0]?.id || '');
  const [pricingLoading, setPricingLoading] = useState(false);
  const [pricingResult, setPricingResult] = useState<any>(null);
  const [showPricingConfirmModal, setShowPricingConfirmModal] = useState(false);

  // --- Feature 1.4 Loss Prevention State ---
  const [lossLoading, setLossLoading] = useState(false);
  const [lossResult, setLossResult] = useState<any>(null);

  // --- Feature 1.5 Basket Intelligence State ---
  const [basketLoading, setBasketLoading] = useState(false);
  const [basketResult, setBasketResult] = useState<any>(null);

  // Handlers
  const handleRunTwin = async () => {
    setTwinLoading(true);
    const selectedProd = groceryProds.find((p) => p.id === selectedProdId) || groceryProds[0];
    try {
      const res = await fetch('/api/ventures/grocery/freshness-twin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          batchId: selectedProd?.batchNo || 'BATCH-MK-902',
          productName: selectedProd?.name || 'Fresh Milk',
          procDate: '2026-07-28',
          expDate: selectedProd?.expiryDate || '2026-08-04',
          temp: parseFloat(temp),
          humidity: parseFloat(humidity),
          stock: selectedProd?.stockQty || 30,
        }),
      });
      const data = await res.json();
      setTwinResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setTwinLoading(false);
    }
  };

  const handleRunForecast = async () => {
    setForecastLoading(true);
    try {
      const res = await fetch('/api/ventures/grocery/demand-forecast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: forecastCat }),
      });
      const data = await res.json();
      setForecastResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setForecastLoading(false);
    }
  };

  const handleRunPricing = async () => {
    setPricingLoading(true);
    const p = groceryProds.find((prod) => prod.id === pricingProdId) || groceryProds[0];
    try {
      const res = await fetch('/api/ventures/grocery/dynamic-pricing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productCost: p?.costPrice || 50,
          currentPrice: p?.price || 68,
          expiryProximityDays: 3,
          currentStock: p?.stockQty || 40,
        }),
      });
      const data = await res.json();
      setPricingResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setPricingLoading(false);
    }
  };

  const handleRunLoss = async () => {
    setLossLoading(true);
    try {
      const res = await fetch('/api/ventures/grocery/loss-prevention', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: currentBusiness.id }),
      });
      const data = await res.json();
      setLossResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLossLoading(false);
    }
  };

  const handleRunBasket = async () => {
    setBasketLoading(true);
    try {
      const res = await fetch('/api/ventures/grocery/basket-intelligence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: currentBusiness.id }),
      });
      const data = await res.json();
      setBasketResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setBasketLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-900 border border-emerald-500/30 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Utensils className="w-5 h-5 text-emerald-400" />
            <span className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">
              Grocery & Food Intelligence
            </span>
          </div>
          <h2 className="text-2xl font-black text-white">{currentBusiness.name}</h2>
          <p className="text-xs text-slate-300 mt-1">
            5 Core AI Engines: Freshness Digital Twin • Demand Forecast • Dynamic Pricing • Loss Prevention • Basket Intelligence
          </p>
        </div>

        <div className="flex gap-2">
          <div className="px-4 py-2 bg-emerald-900/60 border border-emerald-500/30 rounded-xl text-center">
            <div className="text-lg font-bold text-emerald-400">{groceryProds.length}</div>
            <div className="text-[10px] text-slate-300">Catalog Items</div>
          </div>
        </div>
      </div>

      {/* Venture Features Navigation Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 border-b border-slate-800">
        <button
          onClick={() => setActiveTab('twin')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'twin'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4" /> 1.1 Freshness Digital Twin
        </button>

        <button
          onClick={() => setActiveTab('forecast')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'forecast'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <TrendingUp className="w-4 h-4" /> 1.2 Demand Forecast
        </button>

        <button
          onClick={() => setActiveTab('pricing')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'pricing'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Tag className="w-4 h-4" /> 1.3 Dynamic Pricing
        </button>

        <button
          onClick={() => setActiveTab('loss')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'loss'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <ShieldAlert className="w-4 h-4" /> 1.4 Loss Prevention
        </button>

        <button
          onClick={() => setActiveTab('basket')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'basket'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <ShoppingBag className="w-4 h-4" /> 1.5 Basket Intelligence
        </button>
      </div>

      {/* TAB 1.1: Freshness Digital Twin */}
      {activeTab === 'twin' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
            <h3 className="font-bold text-base flex items-center gap-2 text-emerald-400">
              <Sparkles className="w-5 h-5" /> Digital Twin Batch Controls
            </h3>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Select Batch / Product</label>
              <select
                value={selectedProdId}
                onChange={(e) => setSelectedProdId(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100"
              >
                {groceryProds.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.batchNo || 'BATCH-MK'})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Storage Temp (°C)</label>
                <input
                  type="number"
                  value={temp}
                  onChange={(e) => setTemp(e.target.value)}
                  className="w-full p-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Humidity (%)</label>
                <input
                  type="number"
                  value={humidity}
                  onChange={(e) => setHumidity(e.target.value)}
                  className="w-full p-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="ref"
                checked={refrigerated}
                onChange={(e) => setRefrigerated(e.target.checked)}
                className="accent-emerald-500 w-4 h-4"
              />
              <label htmlFor="ref" className="text-xs text-slate-300">
                Active Cold Storage / Refrigeration
              </label>
            </div>

            <button
              onClick={handleRunTwin}
              disabled={twinLoading}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              {twinLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Simulate Freshness Model'}
            </button>
          </div>

          <div className="lg:col-span-2 p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
            <h3 className="font-bold text-base text-slate-100">Freshness Twin Digital Model Output</h3>

            {twinResult ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Freshness Score</span>
                    <span className="text-2xl font-black text-emerald-400">{twinResult.freshnessScore}/100</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Spoilage Risk</span>
                    <span className="text-2xl font-black text-amber-400">{twinResult.spoilageRiskPct}%</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Days Remaining</span>
                    <span className="text-2xl font-black text-slate-100">{twinResult.daysRemaining} days</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Financial Loss Risk</span>
                    <span className="text-2xl font-black text-red-400">₹{twinResult.financialLossEst}</span>
                  </div>
                </div>

                <div className="p-4 bg-emerald-950/40 border border-emerald-500/40 rounded-xl">
                  <h4 className="text-xs font-bold text-emerald-300 uppercase mb-1">Recommended Action Plan</h4>
                  <p className="text-sm text-slate-200">{twinResult.recommendedAction}</p>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => alert('Batch marked as sold!')}
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-xs text-slate-100 rounded-lg font-semibold"
                  >
                    Mark Sold
                  </button>
                  <button
                    onClick={() => alert('Damaged quantity recorded in audit log')}
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-xs text-slate-100 rounded-lg font-semibold"
                  >
                    Record Damage
                  </button>
                  <button
                    onClick={() => alert('Published discount offer to WhatsApp Mini-Site!')}
                    className="px-3 py-2 bg-emerald-500 text-slate-950 text-xs font-bold rounded-lg"
                  >
                    Publish Clearance Offer
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
                Click "Simulate Freshness Model" to run real-time deterioration estimation.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 1.2: Demand Forecast */}
      {activeTab === 'forecast' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-base text-emerald-400 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" /> Smart Demand Forecast Engine
              </h3>
              <p className="text-xs text-slate-400">Time-series forecasting with festival & weather correlations</p>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={forecastCat}
                onChange={(e) => setForecastCat(e.target.value)}
                className="p-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              >
                <option value="Dairy">Category: Dairy</option>
                <option value="Fruits">Category: Fruits</option>
                <option value="Grains & Pulses">Category: Grains & Pulses</option>
              </select>
              <button
                onClick={handleRunForecast}
                disabled={forecastLoading}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl"
              >
                {forecastLoading ? 'Calculating...' : 'Generate Forecast'}
              </button>
            </div>
          </div>

          {forecastResult && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400 block">7-Day Forecast</span>
                  <span className="text-xl font-bold text-emerald-400">{forecastResult.forecast7d} units</span>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400 block">14-Day Forecast</span>
                  <span className="text-xl font-bold text-emerald-400">{forecastResult.forecast14d} units</span>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400 block">30-Day Forecast</span>
                  <span className="text-xl font-bold text-emerald-400">{forecastResult.forecast30d} units</span>
                </div>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex flex-col md:flex-row justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-400 block">Recommended Reorder Qty</span>
                  <span className="text-lg font-bold text-slate-100">{forecastResult.reorderQty} units</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block">Stockout Risk Date</span>
                  <span className="text-lg font-bold text-amber-400">{forecastResult.expectedStockoutDate}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block">Forecast Confidence</span>
                  <span className="text-lg font-bold text-emerald-400">{forecastResult.forecastConfidence}%</span>
                </div>
              </div>

              <div className="p-4 bg-amber-950/30 border border-amber-500/30 rounded-xl">
                <h4 className="text-xs font-bold text-amber-300 uppercase mb-1">Festival & Seasonal Preparation Tip</h4>
                <p className="text-xs text-slate-200">{forecastResult.festivalRecommendation}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 1.3: Dynamic Pricing */}
      {activeTab === 'pricing' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <h3 className="font-bold text-base text-emerald-400 flex items-center gap-2">
            <Tag className="w-5 h-5" /> AI Dynamic Pricing Engine
          </h3>

          <div className="flex items-center gap-3">
            <select
              value={pricingProdId}
              onChange={(e) => setPricingProdId(e.target.value)}
              className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 w-full max-w-xs"
            >
              {groceryProds.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (Current: ₹{p.price})
                </option>
              ))}
            </select>
            <button
              onClick={handleRunPricing}
              disabled={pricingLoading}
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {pricingLoading ? 'Analyzing...' : 'Calculate Optimal Price'}
            </button>
          </div>

          {pricingResult && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Recommended Price</span>
                  <span className="text-xl font-bold text-emerald-400">₹{pricingResult.recommendedPrice}</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Recommended Discount</span>
                  <span className="text-xl font-bold text-amber-400">{pricingResult.discountPct}%</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Sales Volume Boost</span>
                  <span className="text-xl font-bold text-emerald-300">+{pricingResult.expectedSalesBoostPct}%</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Safe Min Price</span>
                  <span className="text-xl font-bold text-slate-300">₹{pricingResult.minSafePrice}</span>
                </div>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                <h4 className="text-xs font-bold text-slate-300 uppercase mb-1">Pricing Rationale</h4>
                <p className="text-xs text-slate-300">{pricingResult.pricingExplanation}</p>
              </div>

              <button
                onClick={() => setShowPricingConfirmModal(true)}
                className="px-5 py-2.5 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg"
              >
                Apply Price Change (Requires Confirmation)
              </button>
            </div>
          )}

          {/* User Confirmation Modal */}
          {showPricingConfirmModal && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-white space-y-4">
                <h4 className="text-lg font-bold">Confirm Price Change</h4>
                <p className="text-xs text-slate-300">
                  Are you sure you want to update the selling price from original to{' '}
                  <span className="font-bold text-emerald-400">₹{pricingResult?.recommendedPrice}</span>? This will sync to POS and Mini-Site.
                </p>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setShowPricingConfirmModal(false)}
                    className="px-4 py-2 bg-slate-800 text-xs rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      setShowPricingConfirmModal(false);
                      alert('Price updated successfully in POS & Storefront!');
                    }}
                    className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl"
                  >
                    Confirm & Publish
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 1.4: Loss Prevention */}
      {activeTab === 'loss' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-emerald-400 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" /> Inventory Loss Prevention AI
            </h3>
            <button
              onClick={handleRunLoss}
              disabled={lossLoading}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {lossLoading ? 'Reconciling...' : 'Run Loss Reconciliation Audit'}
            </button>
          </div>

          {lossResult ? (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400 block">Total Unexplained Loss</span>
                  <span className="text-2xl font-bold text-red-400">₹{lossResult.totalLossValue}</span>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400 block">Variance Percentage</span>
                  <span className="text-2xl font-bold text-amber-400">{lossResult.variancePct}%</span>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400 block">Flagged POS Adjustments</span>
                  <span className="text-2xl font-bold text-slate-100">{lossResult.suspiciousTransactionsCount}</span>
                </div>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                <h4 className="text-xs font-bold text-slate-300 uppercase mb-2">Primary Detected Causes</h4>
                <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                  {lossResult.primaryLossCauses?.map((cause: string, i: number) => (
                    <li key={i}>{cause}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
              Click "Run Loss Reconciliation Audit" to analyze shrinkage, theft and spillage.
            </div>
          )}
        </div>
      )}

      {/* TAB 1.5: Customer Basket Intelligence */}
      {activeTab === 'basket' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-emerald-400 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" /> Customer Basket Intelligence
            </h3>
            <button
              onClick={handleRunBasket}
              disabled={basketLoading}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {basketLoading ? 'Analyzing Baskets...' : 'Mine Basket Associations'}
            </button>
          </div>

          {basketResult ? (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold text-slate-300 uppercase">Suggested Product Bundles</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {basketResult.suggestedBundles?.map((b: any, idx: number) => (
                  <div key={idx} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex justify-between items-start">
                      <h5 className="font-bold text-sm text-emerald-300">{b.name}</h5>
                      <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded">
                        {b.revenueImpact} Revenue Impact
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">Items: {b.items?.join(', ')}</p>
                    <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                      <span className="text-xs font-bold text-slate-100">Bundle Price: ₹{b.bundlePrice}</span>
                      <button
                        onClick={() => alert(`Bundle "${b.name}" created for Mini-Site!`)}
                        className="px-3 py-1 bg-emerald-500 text-slate-950 font-bold text-xs rounded-lg"
                      >
                        Publish Bundle
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
              Click "Mine Basket Associations" to generate cross-sell and high-margin product bundles.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
