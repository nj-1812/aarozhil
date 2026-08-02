import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Cpu,
  ShieldCheck,
  Wrench,
  Sparkles,
  Layers,
  ShoppingBag,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Search,
  HardDrive,
  Zap,
  Award,
  DollarSign,
  TrendingUp,
  FileText,
  Share2,
} from 'lucide-react';

export const ElectronicsDashboard: React.FC = () => {
  const { products, currentBusiness } = useApp();
  const elecProds = products.filter((p) => p.venture === 'electronics');

  const [activeEngine, setActiveEngine] = useState<'warranty' | 'repair' | 'compat' | 'attachment' | 'comparison'>('warranty');

  // --- ENGINE 1: AI WARRANTY GUARDIAN STATE ---
  const [serialNum, setSerialNum] = useState('SN-789012-PRO');
  const [termsMonths, setTermsMonths] = useState('12');
  const [customerProfile, setCustomerProfile] = useState('Suresh Raina');
  const [engine1Loading, setEngine1Loading] = useState(false);
  const [engine1Data, setEngine1Data] = useState<any>(null);

  // --- ENGINE 2: MULTIMODAL REPAIR DIAGNOSIS STATE ---
  const [modelNumber, setModelNumber] = useState('Ultrabook Pro 15 PG-V2');
  const [issueDescription, setIssueDescription] = useState('Screen flickering with artifacts and fan buzzing loudly under heavy graphics load');
  const [mediaUrl, setMediaUrl] = useState('https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=400&q=80');
  const [engine2Loading, setEngine2Loading] = useState(false);
  const [engine2Data, setEngine2Data] = useState<any>(null);

  // --- ENGINE 3: COMPATIBILITY KNOWLEDGE GRAPH STATE ---
  const [baseSpecs, setBaseSpecs] = useState('Intel Core i7 13th Gen, PCIe 4.0, DDR5 4800MHz, 65W USB-C PD');
  const [socketInterface, setSocketInterface] = useState('Socket LGA1700 / DDR5 SODIMM');
  const [powerWattage, setPowerWattage] = useState('65W');
  const [engine3Loading, setEngine3Loading] = useState(false);
  const [engine3Data, setEngine3Data] = useState<any>(null);

  // --- ENGINE 4: SMART ACCESSORY ATTACHMENT STATE ---
  const [primaryProd, setPrimaryProd] = useState('Ultrabook Pro 15 Laptop');
  const [buyerPersona, setBuyerPersona] = useState('Enterprise IT / Remote Worker');
  const [engine4Loading, setEngine4Loading] = useState(false);
  const [engine4Data, setEngine4Data] = useState<any>(null);

  // --- ENGINE 5: PRODUCT COMPARISON EXPERT STATE ---
  const [prodA, setProdA] = useState('Ultrabook Pro 15 (i7/16GB/OLED)');
  const [prodB, setProdB] = useState('Gaming Beast G16 (i7/RTX4060/165Hz)');
  const [budgetLimit, setBudgetLimit] = useState('75000');
  const [userPriority, setUserPriority] = useState('Balanced Work & High Performance');
  const [engine5Loading, setEngine5Loading] = useState(false);
  const [engine5Data, setEngine5Data] = useState<any>(null);

  // --- HANDLERS ---
  const handleRunEngine1 = async () => {
    setEngine1Loading(true);
    try {
      const res = await fetch('/api/ventures/electronics/warranty-guardian', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serialNumber: serialNum,
          termsMonths: parseInt(termsMonths),
          customerProfile,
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
      const res = await fetch('/api/ventures/electronics/repair-diagnosis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          modelNumber,
          issueDescription,
          mediaUrl,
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
      const res = await fetch('/api/ventures/electronics/compatibility-graph', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          baseDeviceSpecs: baseSpecs,
          socketInterface,
          powerWattage,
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
      const res = await fetch('/api/ventures/electronics/accessory-attachment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          primaryProduct: primaryProd,
          buyerPersona,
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
      const res = await fetch('/api/ventures/electronics/product-comparison', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productA: prodA,
          productB: prodB,
          budgetLimit: parseFloat(budgetLimit),
          userPriority,
        }),
      });
      const data = await res.json();
      setEngine5Data(data);
    } catch (e) {
      console.error(e);
    } finally {
      setEngine5Loading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950 via-slate-900 to-blue-950 border border-cyan-500/30 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider">
              AAROZHIL - Electronics & Hardware Venture Architecture
            </span>
          </div>
          <h2 className="text-2xl font-black text-white">{currentBusiness.name}</h2>
          <p className="text-xs text-slate-300 mt-1">
            Warranty Guardian • Multimodal Repair Diagnosis • Compatibility Knowledge Graph • Accessory Attachment • Product Comparison Expert
          </p>
        </div>

        <div className="flex gap-2">
          <div className="px-4 py-2 bg-cyan-900/60 border border-cyan-500/30 rounded-xl text-center">
            <div className="text-lg font-bold text-cyan-400">{elecProds.length}</div>
            <div className="text-[10px] text-slate-300">Registered Devices</div>
          </div>
        </div>
      </div>

      {/* Engine Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 border-b border-slate-800">
        <button
          onClick={() => setActiveEngine('warranty')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'warranty'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" /> Engine 1: AI Warranty Guardian
        </button>

        <button
          onClick={() => setActiveEngine('repair')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'repair'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Wrench className="w-4 h-4" /> Engine 2: Repair Diagnosis
        </button>

        <button
          onClick={() => setActiveEngine('compat')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'compat'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" /> Engine 3: Compatibility Graph
        </button>

        <button
          onClick={() => setActiveEngine('attachment')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'attachment'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Zap className="w-4 h-4" /> Engine 4: Accessory Attachment
        </button>

        <button
          onClick={() => setActiveEngine('comparison')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'comparison'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Award className="w-4 h-4" /> Engine 5: Product Comparison
        </button>
      </div>

      {/* ENGINE 1: AI WARRANTY GUARDIAN */}
      {activeEngine === 'warranty' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-cyan-400 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" /> Engine 1: AI Warranty Guardian
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Serial/IMEI tracking, predictive AMC contract triggers, and automated customer retention telemetry.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Device Serial / IMEI Number</label>
              <input
                type="text"
                value={serialNum}
                onChange={(e) => setSerialNum(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Standard Warranty Period (Months)</label>
              <input
                type="number"
                value={termsMonths}
                onChange={(e) => setTermsMonths(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Customer Profile Name</label>
              <input
                type="text"
                value={customerProfile}
                onChange={(e) => setCustomerProfile(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine1}
            disabled={engine1Loading}
            className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/20 flex items-center gap-2"
          >
            {engine1Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            {engine1Loading ? 'Evaluating Serial Warranty Record...' : 'Run Warranty Tracking & AMC Pitch Engine'}
          </button>

          {engine1Data && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Warranty Status</span>
                  <span className={`text-lg font-bold block mt-1 ${
                    engine1Data.warranty_status === 'ACTIVE' ? 'text-emerald-400' : 'text-amber-400'
                  }`}>
                    {engine1Data.warranty_status}
                  </span>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Days Until Expiration</span>
                  <span className="text-2xl font-black text-cyan-400">{engine1Data.days_until_expiration} Days</span>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">AMC Renewal Opportunity Value</span>
                  <span className="text-2xl font-black text-emerald-400">₹{engine1Data.renewal_opportunity_value}</span>
                </div>
              </div>

              {engine1Data.expiry_reminder_trigger && (
                <div className="p-4 bg-cyan-950/40 border border-cyan-500/30 rounded-xl space-y-1">
                  <span className="text-[10px] text-cyan-300 uppercase font-bold">Scheduled Expiry Reminder Payload</span>
                  <p className="text-xs text-slate-200">"{engine1Data.expiry_reminder_trigger.payload_message}"</p>
                  <span className="text-[10px] text-slate-400 block pt-1">
                    Channel: {engine1Data.expiry_reminder_trigger.channel} • Scheduled: {engine1Data.expiry_reminder_trigger.scheduled_date}
                  </span>
                </div>
              )}

              <h4 className="text-xs font-bold text-slate-300 uppercase pt-2">Tailored AMC Plan Recommendations</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {engine1Data.amc_suggestion?.map((plan: any, idx: number) => (
                  <div key={idx} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex justify-between items-start">
                      <h5 className="font-bold text-slate-100 text-xs">{plan.planName}</h5>
                      {plan.recommended && (
                        <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 font-bold text-[10px] rounded">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400">{plan.coverageScope}</p>
                    <span className="text-cyan-400 font-bold text-xs block">Annual Price: ₹{plan.annualPrice}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ENGINE 2: MULTIMODAL REPAIR DIAGNOSIS */}
      {activeEngine === 'repair' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-cyan-400 flex items-center gap-2">
                <Wrench className="w-5 h-5" /> Engine 2: Multimodal Repair Diagnosis Engine
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Computer vision visual fault detection combined with diagnostic symptom parsing & itemized labor/parts estimates.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Model / Hardware Variant</label>
              <input
                type="text"
                value={modelNumber}
                onChange={(e) => setModelNumber(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Diagnostic Media Sample URL</label>
              <input
                type="text"
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-[11px] text-slate-400 block mb-1">Customer Reported Issue Description</label>
              <textarea
                rows={2}
                value={issueDescription}
                onChange={(e) => setIssueDescription(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine2}
            disabled={engine2Loading}
            className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/20 flex items-center gap-2"
          >
            {engine2Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Wrench className="w-4 h-4" />}
            {engine2Loading ? 'Processing Computer Vision & Hardware Diagnostics...' : 'Run Multimodal Fault Analysis'}
          </button>

          {engine2Data && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              {engine2Data.possible_fault_diagnosis && (
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <span className="text-[10px] text-cyan-400 uppercase font-bold">Identified Fault Diagnosis</span>
                  <h4 className="text-sm font-bold text-slate-100">{engine2Data.possible_fault_diagnosis.primary_fault}</h4>
                  <div className="flex gap-4 text-xs text-slate-400">
                    <span>Category: <strong className="text-slate-200">{engine2Data.possible_fault_diagnosis.fault_category}</strong></span>
                    <span>Confidence Score: <strong className="text-emerald-400">{engine2Data.possible_fault_diagnosis.confidence_score_pct}%</strong></span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Labor Cost</span>
                  <span className="text-xl font-bold text-slate-100">₹{engine2Data.estimated_repair_cost?.labor_cost}</span>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Component Cost</span>
                  <span className="text-xl font-bold text-slate-100">₹{engine2Data.estimated_repair_cost?.component_cost}</span>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Total Estimated Cost & Time</span>
                  <span className="text-xl font-bold text-emerald-400">₹{engine2Data.estimated_repair_cost?.total_estimated_cost}</span>
                  <span className="text-[10px] text-cyan-300 block">Turnaround: {engine2Data.estimated_repair_time}</span>
                </div>
              </div>

              <h4 className="text-xs font-bold text-slate-300 uppercase">Parts Required & SKU Stock Availability</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {engine2Data.parts_required_list?.map((pt: any, i: number) => (
                  <div key={i} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <h5 className="font-bold text-slate-100">{pt.partName}</h5>
                      <span className="text-[10px] text-slate-400">SKU: {pt.sku}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-emerald-400 font-bold block">₹{pt.unitPrice}</span>
                      <span className={`text-[10px] font-bold ${pt.inStock ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {pt.inStock ? 'In Stock' : 'Pre-order Required'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ENGINE 3: COMPATIBILITY KNOWLEDGE GRAPH */}
      {activeEngine === 'compat' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-cyan-400 flex items-center gap-2">
                <Layers className="w-5 h-5" /> Engine 3: Hardware Compatibility Knowledge Graph
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Zero-conflict pinout, thermal, bus protocol, and power clearance verification logic.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Base Device Specs</label>
              <input
                type="text"
                value={baseSpecs}
                onChange={(e) => setBaseSpecs(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Socket / Connector Interface</label>
              <input
                type="text"
                value={socketInterface}
                onChange={(e) => setSocketInterface(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Power Limit (Wattage)</label>
              <input
                type="text"
                value={powerWattage}
                onChange={(e) => setPowerWattage(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine3}
            disabled={engine3Loading}
            className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/20 flex items-center gap-2"
          >
            {engine3Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Layers className="w-4 h-4" />}
            {engine3Loading ? 'Graph Node Traversal in Progress...' : 'Evaluate Compatibility Knowledge Graph'}
          </button>

          {engine3Data && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="p-4 bg-cyan-950/40 border border-cyan-500/30 rounded-xl">
                <span className="text-[10px] text-cyan-300 uppercase font-bold block mb-1">Technical Verification Logic</span>
                <p className="text-xs text-slate-200">{engine3Data.compatibility_explanation}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* RAM */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-cyan-300 uppercase">Compatible RAM Upgrades</h4>
                  {engine3Data.compatible_ram_upgrades?.map((ram: any, i: number) => (
                    <div key={i} className="p-2.5 bg-slate-900 rounded border border-slate-800 text-xs">
                      <div className="font-bold text-slate-100">{ram.specName}</div>
                      <div className="text-[10px] text-slate-400">Freq: {ram.maxFrequency} • Cap: {ram.capacitySupported}</div>
                    </div>
                  ))}
                </div>

                {/* SSD */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-cyan-300 uppercase">Compatible SSD Drives</h4>
                  {engine3Data.compatible_ssd_drives?.map((ssd: any, i: number) => (
                    <div key={i} className="p-2.5 bg-slate-900 rounded border border-slate-800 text-xs flex justify-between items-center">
                      <div>
                        <div className="font-bold text-slate-100">{ssd.driveType}</div>
                        <div className="text-[10px] text-slate-400">Read: {ssd.readSpeed} • {ssd.interfaceMatching}</div>
                      </div>
                      <span className="text-emerald-400 font-bold">₹{ssd.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ENGINE 4: SMART ACCESSORY ATTACHMENT */}
      {activeEngine === 'attachment' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-cyan-400 flex items-center gap-2">
                <Zap className="w-5 h-5" /> Engine 4: Smart Accessory Attachment Engine
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Market basket affinity optimization maximizing high-margin accessory pairs per buyer persona.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Primary Device / Product Selected</label>
              <input
                type="text"
                value={primaryProd}
                onChange={(e) => setPrimaryProd(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Buyer Persona Classification</label>
              <input
                type="text"
                value={buyerPersona}
                onChange={(e) => setBuyerPersona(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine4}
            disabled={engine4Loading}
            className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/20 flex items-center gap-2"
          >
            {engine4Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
            {engine4Loading ? 'Calculating Basket Affinity Matrix...' : 'Generate Attachment Bundles & High-Margin Pairings'}
          </button>

          {engine4Data && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="p-4 bg-emerald-950/40 border border-emerald-500/30 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-emerald-400 uppercase font-bold block">Projected Revenue Lift</span>
                  <span className="text-xl font-bold text-white">+₹{engine4Data.expected_additional_revenue} Additional Basket Value</span>
                </div>
              </div>

              <h4 className="text-xs font-bold text-slate-300 uppercase">Recommended Curated Discount Kits</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {engine4Data.recommended_bundles?.map((bnd: any, i: number) => (
                  <div key={i} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex justify-between items-start">
                      <h5 className="font-bold text-cyan-300 text-xs">{bnd.bundleName}</h5>
                      <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-300 font-bold text-[10px] rounded">
                        {bnd.discountPct}% Bundle Discount
                      </span>
                    </div>
                    <ul className="text-xs text-slate-300 list-disc list-inside space-y-1">
                      {bnd.itemsList?.map((it: string, k: number) => (
                        <li key={k}>{it}</li>
                      ))}
                    </ul>
                    <span className="text-emerald-400 font-bold text-xs block pt-1">Bundle Total: ₹{bnd.bundlePrice}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ENGINE 5: PRODUCT COMPARISON EXPERT */}
      {activeEngine === 'comparison' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-cyan-400 flex items-center gap-2">
                <Award className="w-5 h-5" /> Engine 5: Product Comparison Expert
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Multi-attribute benchmark evaluation tailored across gaming, programming, student, creator, and office personas.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Option A</label>
              <input
                type="text"
                value={prodA}
                onChange={(e) => setProdA(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Option B</label>
              <input
                type="text"
                value={prodB}
                onChange={(e) => setProdB(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Budget Ceiling (₹)</label>
              <input
                type="number"
                value={budgetLimit}
                onChange={(e) => setBudgetLimit(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">User Primary Priority</label>
              <input
                type="text"
                value={userPriority}
                onChange={(e) => setUserPriority(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine5}
            disabled={engine5Loading}
            className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/20 flex items-center gap-2"
          >
            {engine5Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Award className="w-4 h-4" />}
            {engine5Loading ? 'Synthesizing Hardware Benchmarks...' : 'Evaluate Persona Comparison Matrix'}
          </button>

          {engine5Data && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-slate-800">
              {/* Gaming */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-purple-400 uppercase font-bold">Best for Gaming</span>
                <h5 className="font-bold text-slate-100 text-xs">{engine5Data.best_for_gaming?.winnerModel}</h5>
                <span className="text-emerald-400 text-xs font-bold block">Score: {engine5Data.best_for_gaming?.gpuCpuScore}</span>
                <p className="text-[11px] text-slate-400">{engine5Data.best_for_gaming?.reasoning}</p>
              </div>

              {/* Programming */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-cyan-400 uppercase font-bold">Best for Programming</span>
                <h5 className="font-bold text-slate-100 text-xs">{engine5Data.best_for_programming?.winnerModel}</h5>
                <span className="text-emerald-400 text-xs font-bold block">Score: {engine5Data.best_for_programming?.ramMultiCoreScore}</span>
                <p className="text-[11px] text-slate-400">{engine5Data.best_for_programming?.reasoning}</p>
              </div>

              {/* Students */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-pink-400 uppercase font-bold">Best for Students</span>
                <h5 className="font-bold text-slate-100 text-xs">{engine5Data.best_for_students?.winnerModel}</h5>
                <span className="text-emerald-400 text-xs font-bold block">Score: {engine5Data.best_for_students?.batteryPortabilityScore}</span>
                <p className="text-[11px] text-slate-400">{engine5Data.best_for_students?.reasoning}</p>
              </div>

              {/* Creators */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-amber-400 uppercase font-bold">Best for Creators</span>
                <h5 className="font-bold text-slate-100 text-xs">{engine5Data.best_for_creators?.winnerModel}</h5>
                <span className="text-emerald-400 text-xs font-bold block">Score: {engine5Data.best_for_creators?.displayColorVramScore}</span>
                <p className="text-[11px] text-slate-400">{engine5Data.best_for_creators?.reasoning}</p>
              </div>

              {/* Office */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-blue-400 uppercase font-bold">Best for Office</span>
                <h5 className="font-bold text-slate-100 text-xs">{engine5Data.best_for_office?.winnerModel}</h5>
                <span className="text-emerald-400 text-xs font-bold block">Score: {engine5Data.best_for_office?.ergonomicsSecurityScore}</span>
                <p className="text-[11px] text-slate-400">{engine5Data.best_for_office?.reasoning}</p>
              </div>

              {/* Budget */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-emerald-400 uppercase font-bold">Best for Budget Buyers</span>
                <h5 className="font-bold text-slate-100 text-xs">{engine5Data.best_for_budget_buyers?.winnerModel}</h5>
                <span className="text-emerald-400 text-xs font-bold block">Score: {engine5Data.best_for_budget_buyers?.specPerDollarValueScore}</span>
                <p className="text-[11px] text-slate-400">{engine5Data.best_for_budget_buyers?.reasoning}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
