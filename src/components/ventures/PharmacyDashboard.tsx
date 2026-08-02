import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Pill,
  ShieldAlert,
  CloudRain,
  Search,
  ShoppingCart,
  Mic,
  Volume2,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Sparkles,
  Building2,
  Calendar,
  Layers,
  ArrowRight,
} from 'lucide-react';

export const PharmacyDashboard: React.FC = () => {
  const { products, currentBusiness, language } = useApp();
  const pharmProds = products.filter((p) => p.venture === 'pharmacy');

  const [activeEngine, setActiveEngine] = useState<'expiry' | 'radar' | 'alternative' | 'restock' | 'voice'>('expiry');

  // --- ENGINE 1: BATCH-LEVEL EXPIRY STATE ---
  const [batchNoInput, setBatchNoInput] = useState('PH-2024-12C');
  const [expiryDateInput, setExpiryDateInput] = useState('2026-08-25');
  const [batchStockInput, setBatchStockInput] = useState('120');
  const [dispensingRateInput, setDispensingRateInput] = useState('3');
  const [returnWindowInput, setReturnWindowInput] = useState('30');
  const [engine1Loading, setEngine1Loading] = useState(false);
  const [engine1Data, setEngine1Data] = useState<any>(null);

  // --- ENGINE 2: SEASONAL DEMAND RADAR STATE ---
  const [locationInput, setLocationInput] = useState('Chennai, Tamil Nadu');
  const [seasonInput, setSeasonInput] = useState('Monsoon / Flu Onset');
  const [weatherInput, setWeatherInput] = useState('High Humidity & Rainfall');
  const [engine2Loading, setEngine2Loading] = useState(false);
  const [engine2Data, setEngine2Data] = useState<any>(null);

  // --- ENGINE 3: AI ALTERNATIVE FINDER STATE ---
  const [moleculeSaltInput, setMoleculeSaltInput] = useState('Paracetamol 650mg');
  const [dosageFormInput, setDosageFormInput] = useState('Tablet');
  const [requestedBrandInput, setRequestedBrandInput] = useState('Calpol 650');
  const [engine3Loading, setEngine3Loading] = useState(false);
  const [engine3Data, setEngine3Data] = useState<any>(null);

  // --- ENGINE 4: SMART RESTOCKING STATE ---
  const [medicineNameInput, setMedicineNameInput] = useState('Amoxicillin 500mg Capsules');
  const [restockStockInput, setRestockStockInput] = useState('40');
  const [leadTimeInput, setLeadTimeInput] = useState('3');
  const [dailyVelocityInput, setDailyVelocityInput] = useState('15');
  const [engine4Loading, setEngine4Loading] = useState(false);
  const [engine4Data, setEngine4Data] = useState<any>(null);

  // --- ENGINE 5: VOICE OPERATIONS STATE ---
  const [voiceQueryInput, setVoiceQueryInput] = useState('Show expiring medicines, low stock warnings, and distributor returns pending');
  const [engine5Loading, setEngine5Loading] = useState(false);
  const [engine5Data, setEngine5Data] = useState<any>(null);

  // --- HANDLERS ---
  const handleRunEngine1 = async () => {
    setEngine1Loading(true);
    try {
      const res = await fetch('/api/ventures/pharmacy/batch-expiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          batchNo: batchNoInput,
          expiryDate: expiryDateInput,
          stockQty: parseInt(batchStockInput),
          dispensingRate: parseFloat(dispensingRateInput),
          returnWindowDays: parseInt(returnWindowInput),
        }),
      });
      const data = await res.json();
      setEngine1Data(data);
    } catch (e) {
      console.error(e);
    } finally {
      setEngine1Loading(false);
    }
  };

  const handleRunEngine2 = async () => {
    setEngine2Loading(true);
    try {
      const res = await fetch('/api/ventures/pharmacy/seasonal-demand', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: locationInput,
          season: seasonInput,
          weatherCondition: weatherInput,
        }),
      });
      const data = await res.json();
      setEngine2Data(data);
    } catch (e) {
      console.error(e);
    } finally {
      setEngine2Loading(false);
    }
  };

  const handleRunEngine3 = async () => {
    setEngine3Loading(true);
    try {
      const res = await fetch('/api/ventures/pharmacy/alternative-finder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          moleculeSalt: moleculeSaltInput,
          dosageForm: dosageFormInput,
          requestedBrand: requestedBrandInput,
        }),
      });
      const data = await res.json();
      setEngine3Data(data);
    } catch (e) {
      console.error(e);
    } finally {
      setEngine3Loading(false);
    }
  };

  const handleRunEngine4 = async () => {
    setEngine4Loading(true);
    try {
      const res = await fetch('/api/ventures/pharmacy/smart-restock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          medicineName: medicineNameInput,
          currentStock: parseInt(restockStockInput),
          leadTimeDays: parseInt(leadTimeInput),
          dailyVelocity: parseFloat(dailyVelocityInput),
        }),
      });
      const data = await res.json();
      setEngine4Data(data);
    } catch (e) {
      console.error(e);
    } finally {
      setEngine4Loading(false);
    }
  };

  const handleRunEngine5 = async () => {
    setEngine5Loading(true);
    try {
      const res = await fetch('/api/ventures/pharmacy/voice-ops', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commandText: voiceQueryInput }),
      });
      const data = await res.json();
      setEngine5Data(data);
      if (data.voice_response_text) {
        speakText(data.voice_response_text);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setEngine5Loading(false);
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
      <div className="p-6 rounded-2xl bg-gradient-to-r from-teal-950 via-slate-900 to-cyan-950 border border-teal-500/30 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Pill className="w-5 h-5 text-teal-400" />
            <span className="text-xs font-semibold text-teal-300 uppercase tracking-wider">
              AAROZHIL - Pharmacy & Healthcare Venture Architecture
            </span>
          </div>
          <h2 className="text-2xl font-black text-white">{currentBusiness.name}</h2>
          <p className="text-xs text-slate-300 mt-1">
            Batch-Level Expiry Intelligence • Seasonal Demand Radar • AI Alternative Finder • Smart Restocking • Voice Operations
          </p>
        </div>

        <div className="flex gap-2">
          <div className="px-4 py-2 bg-teal-900/60 border border-teal-500/30 rounded-xl text-center">
            <div className="text-lg font-bold text-teal-400">{pharmProds.length || 18}</div>
            <div className="text-[10px] text-slate-300">Monitored Drugs</div>
          </div>
        </div>
      </div>

      {/* Engine Selection Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 border-b border-slate-800">
        <button
          onClick={() => setActiveEngine('expiry')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'expiry'
              ? 'bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <ShieldAlert className="w-4 h-4" /> Engine 1: Batch-Level Expiry
        </button>

        <button
          onClick={() => setActiveEngine('radar')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'radar'
              ? 'bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <CloudRain className="w-4 h-4" /> Engine 2: Seasonal Demand Radar
        </button>

        <button
          onClick={() => setActiveEngine('alternative')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'alternative'
              ? 'bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Search className="w-4 h-4" /> Engine 3: Alternative Finder
        </button>

        <button
          onClick={() => setActiveEngine('restock')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'restock'
              ? 'bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <ShoppingCart className="w-4 h-4" /> Engine 4: Smart Restocking
        </button>

        <button
          onClick={() => setActiveEngine('voice')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'voice'
              ? 'bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Mic className="w-4 h-4" /> Engine 5: Voice Operations
        </button>
      </div>

      {/* ENGINE 1: BATCH-LEVEL EXPIRY INTELLIGENCE */}
      {activeEngine === 'expiry' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-teal-400 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5" /> Engine 1: Batch-Level Expiry Intelligence
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Depletion rate estimation vs. shelf-life countdown and multi-tier distributor return evaluation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Batch Number</label>
              <input
                type="text"
                value={batchNoInput}
                onChange={(e) => setBatchNoInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Expiry Date</label>
              <input
                type="date"
                value={expiryDateInput}
                onChange={(e) => setExpiryDateInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Stock Qty</label>
              <input
                type="number"
                value={batchStockInput}
                onChange={(e) => setBatchStockInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Daily Dispensing Rate</label>
              <input
                type="number"
                value={dispensingRateInput}
                onChange={(e) => setDispensingRateInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Vendor Return Window (Days)</label>
              <input
                type="number"
                value={returnWindowInput}
                onChange={(e) => setReturnWindowInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine1}
            disabled={engine1Loading}
            className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-teal-500/20 flex items-center gap-2"
          >
            {engine1Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldAlert className="w-4 h-4" />}
            {engine1Loading ? 'Evaluating Batch Risk...' : 'Run Batch Expiry Evaluation'}
          </button>

          {engine1Data && (
            <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-4 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Risk Level</span>
                  <span
                    className={`text-xl font-extrabold ${
                      engine1Data.batch_expiry_risk_level === 'CRITICAL'
                        ? 'text-red-400'
                        : engine1Data.batch_expiry_risk_level === 'HIGH'
                        ? 'text-amber-400'
                        : 'text-teal-400'
                    }`}
                  >
                    {engine1Data.batch_expiry_risk_level}
                  </span>
                </div>

                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Distributor Recommendation</span>
                  <span className="text-sm font-bold text-teal-300 block mt-1">
                    {engine1Data.distributor_return_recommendation}
                  </span>
                </div>

                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Projected Financial Loss</span>
                  <span className="text-xl font-extrabold text-red-400">
                    ₹{engine1Data.projected_financial_loss}
                  </span>
                </div>
              </div>

              {engine1Data.batch_expiry_timeline && (
                <div className="p-4 bg-teal-950/30 border border-teal-500/30 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-teal-300 uppercase">Batch Expiry Timeline Analysis</h4>
                  <div className="grid grid-cols-3 gap-3 text-xs text-slate-300">
                    <div>
                      <span className="text-slate-400 block">Days to Expiry:</span>
                      <span className="font-bold text-slate-100">{engine1Data.batch_expiry_timeline.days_to_expiry} Days</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Days to Return Deadline:</span>
                      <span className="font-bold text-amber-300">{engine1Data.batch_expiry_timeline.days_to_return_deadline} Days</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Stock Depletion Timeline:</span>
                      <span className="font-bold text-slate-100">{engine1Data.batch_expiry_timeline.depletion_run_rate_days} Days</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ENGINE 2: SEASONAL MEDICINE DEMAND RADAR */}
      {activeEngine === 'radar' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-teal-400 flex items-center gap-2">
                <CloudRain className="w-5 h-5" /> Engine 2: Seasonal Medicine Demand Radar
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Disease-vector & weather-correlated time-series forecasting with epidemic surge buffers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Pharmacy Location</label>
              <input
                type="text"
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Season Index</label>
              <input
                type="text"
                value={seasonInput}
                onChange={(e) => setSeasonInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Micro-Climate Weather</label>
              <input
                type="text"
                value={weatherInput}
                onChange={(e) => setWeatherInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine2}
            disabled={engine2Loading}
            className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-teal-500/20 flex items-center gap-2"
          >
            {engine2Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CloudRain className="w-4 h-4" />}
            {engine2Loading ? 'Running Demand Radar...' : 'Calculate Seasonal Procurement Radar'}
          </button>

          {engine2Data && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="p-4 bg-teal-950/40 border border-teal-500/30 rounded-xl">
                <span className="text-[10px] text-teal-400 uppercase font-bold block mb-1">
                  Critical Restocking Target Date: {engine2Data.critical_restocking_date}
                </span>
                <p className="text-xs text-slate-200">{engine2Data.demand_explanation}</p>
              </div>

              <h4 className="text-xs font-bold text-slate-300 uppercase">Medicine Demand Forecast (7/30/90 Days)</h4>
              <div className="space-y-2">
                {engine2Data.medicine_demand_forecast?.map((item: any, idx: number) => (
                  <div key={idx} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <h5 className="font-bold text-slate-100">{item.medicineName} ({item.category})</h5>
                      <p className="text-slate-400">Demand Projections: 7D: {item.projected_7d} | 30D: {item.projected_30d} | 90D: {item.projected_90d}</p>
                    </div>
                    <span className="px-2.5 py-1 bg-amber-500/20 text-amber-400 font-bold text-xs rounded">
                      Surge: {item.demand_surge_pct}
                    </span>
                  </div>
                ))}
              </div>

              <h4 className="text-xs font-bold text-slate-300 uppercase pt-2">Optimized Procurement Plan</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {engine2Data.optimized_procurement_plan?.map((plan: any, idx: number) => (
                  <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-1">
                    <h5 className="font-bold text-teal-300">{plan.saltName}</h5>
                    <p className="text-slate-300">Reorder Qty: {plan.recommendedOrderQty} units</p>
                    <p className="text-slate-400">Est. Unit Cost: ₹{plan.unitCostEstimate} | SLA: {plan.supplierSla}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ENGINE 3: AI INVENTORY ALTERNATIVE FINDER */}
      {activeEngine === 'alternative' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-teal-400 flex items-center gap-2">
                <Search className="w-5 h-5" /> Engine 3: AI Inventory Alternative Finder
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Bioequivalent molecule matching, strict in-stock filtering, and exact shelf rack positioning.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Active Generic Molecule / Salt</label>
              <input
                type="text"
                value={moleculeSaltInput}
                onChange={(e) => setMoleculeSaltInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Dosage Form & Strength</label>
              <input
                type="text"
                value={dosageFormInput}
                onChange={(e) => setDosageFormInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Requested Brand Preference</label>
              <input
                type="text"
                value={requestedBrandInput}
                onChange={(e) => setRequestedBrandInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine3}
            disabled={engine3Loading}
            className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-teal-500/20 flex items-center gap-2"
          >
            {engine3Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            {engine3Loading ? 'Searching In-Stock Alternatives...' : 'Find Bioequivalent In-Stock Substitutes'}
          </button>

          {engine3Data && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Total Realtime Stock</span>
                  <span className="text-xl font-bold text-teal-400">{engine3Data.realtime_stock_quantity} Units</span>
                </div>
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Primary Shelf Location</span>
                  <span className="text-xs font-bold text-slate-200">{engine3Data.shelf_location}</span>
                </div>
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Max Patient Savings</span>
                  <span className="text-xl font-bold text-emerald-400">
                    {engine3Data.price_comparison?.maxPatientSavingsPct}
                  </span>
                </div>
              </div>

              <h4 className="text-xs font-bold text-slate-300 uppercase">Available In-Stock Equivalent Brands</h4>
              <div className="space-y-2">
                {engine3Data.available_equivalents?.map((eq: any, idx: number) => (
                  <div key={idx} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <h5 className="font-bold text-teal-300">{eq.brandName} ({eq.manufacturer})</h5>
                      <p className="text-slate-400">Shelf Position: {eq.shelf_location}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-emerald-400 font-bold block mb-1">₹{eq.unitPrice} / unit</span>
                      <span className="px-2 py-0.5 bg-teal-500/20 text-teal-300 font-bold text-[10px] rounded">
                        Stock: {eq.stockQty} Units
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ENGINE 4: SMART RESTOCKING ENGINE */}
      {activeEngine === 'restock' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-teal-400 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" /> Engine 4: Smart Restocking Engine
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Dynamic Reorder Point (ROP) calculation accounting for vendor SLA variance and expiry constraints.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Medicine Name</label>
              <input
                type="text"
                value={medicineNameInput}
                onChange={(e) => setMedicineNameInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Current Stock On-Hand</label>
              <input
                type="number"
                value={restockStockInput}
                onChange={(e) => setRestockStockInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Vendor Lead Time (Days)</label>
              <input
                type="number"
                value={leadTimeInput}
                onChange={(e) => setLeadTimeInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Daily Dispensing Velocity</label>
              <input
                type="number"
                value={dailyVelocityInput}
                onChange={(e) => setDailyVelocityInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine4}
            disabled={engine4Loading}
            className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-teal-500/20 flex items-center gap-2"
          >
            {engine4Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShoppingCart className="w-4 h-4" />}
            {engine4Loading ? 'Calculating Reorder Triggers...' : 'Calculate Optimal Restocking Plan'}
          </button>

          {engine4Data && (
            <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-4 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Recommended Reorder Quantity</span>
                  <span className="text-2xl font-extrabold text-teal-400">
                    {engine4Data.recommended_reorder_quantity} Units
                  </span>
                </div>

                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Stockout Prediction Window</span>
                  <span className="text-2xl font-extrabold text-amber-400">
                    {engine4Data.stockout_prediction_window}
                  </span>
                </div>
              </div>

              {engine4Data.optimal_supplier_recommendation && (
                <div className="p-4 bg-teal-950/30 border border-teal-500/30 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-teal-300 uppercase">Optimal Distributor Recommendation</h4>
                  <p className="text-xs font-bold text-slate-100">
                    {engine4Data.optimal_supplier_recommendation.supplierName}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-300">
                    <div>Price/Unit: ₹{engine4Data.optimal_supplier_recommendation.pricePerUnit}</div>
                    <div>Lead Time: {engine4Data.optimal_supplier_recommendation.leadTimeHours} Hours</div>
                    <div>Rating: {engine4Data.optimal_supplier_recommendation.returnPolicyRating}</div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ENGINE 5: PHARMACY VOICE OPERATIONS CENTER */}
      {activeEngine === 'voice' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-teal-400 flex items-center gap-2">
                <Mic className="w-5 h-5" /> Engine 5: Pharmacy Voice Operations Center
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Intent recognition & entity extraction returning concise audio feedback alongside structured telemetry.
              </p>
            </div>
          </div>

          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Voice Command / Natural Query</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={voiceQueryInput}
                onChange={(e) => setVoiceQueryInput(e.target.value)}
                className="flex-1 p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
              <button
                onClick={handleRunEngine5}
                disabled={engine5Loading}
                className="px-5 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2"
              >
                {engine5Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Mic className="w-4 h-4" />}
                {engine5Loading ? 'Processing Query...' : 'Execute Query'}
              </button>
            </div>
          </div>

          {engine5Data && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              {/* Spoken Voice Response Card */}
              <div className="p-4 bg-teal-950/50 border border-teal-500/40 rounded-xl flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-teal-400 uppercase font-bold">Voice Synthesis Feedback</span>
                  <p className="text-xs text-slate-100 italic">"{engine5Data.voice_response_text}"</p>
                </div>
                <button
                  onClick={() => speakText(engine5Data.voice_response_text)}
                  className="p-2.5 bg-teal-500 text-slate-950 hover:bg-teal-400 rounded-xl shadow-lg shadow-teal-500/20"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Structured Telemetry Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Expiring Alerts */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-red-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" /> Expiring Medicines Alerts
                  </h4>
                  {engine5Data.expiring_medicines_alert?.map((exp: any, i: number) => (
                    <div key={i} className="text-xs p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">
                      <span>{exp.medicine} ({exp.batchNo})</span>
                      <span className="text-red-400 font-bold">{exp.daysToExpiry} Days Left</span>
                    </div>
                  ))}
                </div>

                {/* Low Stock Warnings */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" /> Low Stock Warnings
                  </h4>
                  {engine5Data.low_stock_warnings?.map((ls: any, i: number) => (
                    <div key={i} className="text-xs p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">
                      <span>{ls.medicine}</span>
                      <span className="text-amber-400 font-bold">Stock: {ls.currentStock} / Min {ls.minThreshold}</span>
                    </div>
                  ))}
                </div>

                {/* Pending Distributor Returns */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                    <Building2 className="w-4 h-4" /> Distributor Returns Pending
                  </h4>
                  {engine5Data.distributor_returns_pending?.map((ret: any, i: number) => (
                    <div key={i} className="text-xs p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">
                      <span>{ret.distributorName} ({ret.batchCount} batches)</span>
                      <span className="text-emerald-400 font-bold">₹{ret.totalValue}</span>
                    </div>
                  ))}
                </div>

                {/* Daily Sales Summary */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" /> Daily Sales Summary
                  </h4>
                  {engine5Data.daily_sales_summary && (
                    <div className="text-xs text-slate-300 space-y-1">
                      <p>Revenue: <span className="font-bold text-emerald-400">₹{engine5Data.daily_sales_summary.totalRevenue}</span></p>
                      <p>Prescriptions Filled: <span className="font-bold text-teal-300">{engine5Data.daily_sales_summary.prescriptionsFilled}</span></p>
                      <p>Top Category: {engine5Data.daily_sales_summary.topCategory}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
