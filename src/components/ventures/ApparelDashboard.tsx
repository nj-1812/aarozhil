import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Shirt,
  Sparkles,
  Camera,
  TrendingUp,
  Layers,
  ShoppingBag,
  AlertTriangle,
  RefreshCw,
  CheckCircle,
  Eye,
  Tag,
  Share2,
  Compass,
  UserCheck,
  Zap,
  ArrowRight,
  Palette,
} from 'lucide-react';

export const ApparelDashboard: React.FC = () => {
  const { products, setIsFashionScanOpen, currentBusiness } = useApp();
  const apparelProds = products.filter((p) => p.venture === 'apparel');

  const [activeEngine, setActiveEngine] = useState<'ar' | 'trend' | 'outfit' | 'deadstock' | 'shopper'>('ar');

  // --- ENGINE 1: AI AR STYLE STUDIO STATE ---
  const [selectedGarment, setSelectedGarment] = useState(apparelProds[0]?.name || 'Royal Kanjivaram Pure Silk Saree');
  const [userSize, setUserSize] = useState('L');
  const [skinTone, setSkinTone] = useState('Warm Wheatish');
  const [bodyShape, setBodyShape] = useState('Hourglass / Balanced');
  const [engine1Loading, setEngine1Loading] = useState(false);
  const [engine1Data, setEngine1Data] = useState<any>(null);

  // --- ENGINE 2: HYPERLOCAL FASHION TREND RADAR STATE ---
  const [regionInput, setRegionInput] = useState('South India / Tamil Nadu');
  const [seasonInput, setSeasonInput] = useState('Festive Autumn');
  const [festivalInput, setFestivalInput] = useState('Diwali & Wedding Season');
  const [engine2Loading, setEngine2Loading] = useState(false);
  const [engine2Data, setEngine2Data] = useState<any>(null);

  // --- ENGINE 3: SMART OUTFIT CREATOR STATE ---
  const [occasionInput, setOccasionInput] = useState('Diwali Family Gathering');
  const [budgetInput, setBudgetInput] = useState('15000');
  const [weatherInput, setWeatherInput] = useState('Warm Evening');
  const [styleProfileInput, setStyleProfileInput] = useState('Traditional Elegant');
  const [engine3Loading, setEngine3Loading] = useState(false);
  const [engine3Data, setEngine3Data] = useState<any>(null);

  // --- ENGINE 4: AI DEADSTOCK RECOVERY AUTOPILOT STATE ---
  const [categoryFilterInput, setCategoryFilterInput] = useState('Ethnic & Festive');
  const [agingDaysInput, setAgingDaysInput] = useState('90');
  const [engine4Loading, setEngine4Loading] = useState(false);
  const [engine4Data, setEngine4Data] = useState<any>(null);

  // --- ENGINE 5: AI PERSONAL SHOPPER STATE ---
  const [customerNameInput, setCustomerNameInput] = useState('Priya Sundaram');
  const [prefCategoryInput, setPrefCategoryInput] = useState('Ethnic Silk & Festive');
  const [budgetTierInput, setBudgetTierInput] = useState('Mid-Premium (₹5k-₹15k)');
  const [engine5Loading, setEngine5Loading] = useState(false);
  const [engine5Data, setEngine5Data] = useState<any>(null);

  // --- HANDLERS ---
  const handleRunEngine1 = async () => {
    setEngine1Loading(true);
    try {
      const res = await fetch('/api/ventures/apparel/ar-style-studio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          garmentName: selectedGarment,
          userSize,
          skinTone,
          bodyShape,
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
      const res = await fetch('/api/ventures/apparel/trend-radar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          region: regionInput,
          season: seasonInput,
          festival: festivalInput,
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
      const res = await fetch('/api/ventures/apparel/outfit-creator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          occasion: occasionInput,
          budgetLimit: parseFloat(budgetInput),
          weatherCondition: weatherInput,
          styleProfile: styleProfileInput,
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
      const res = await fetch('/api/ventures/apparel/deadstock-autopilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          categoryFilter: categoryFilterInput,
          agingThresholdDays: parseInt(agingDaysInput),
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
      const res = await fetch('/api/ventures/apparel/personal-shopper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerNameInput,
          preferredCategory: prefCategoryInput,
          budgetTier: budgetTierInput,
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
      <div className="p-6 rounded-2xl bg-gradient-to-r from-pink-950 via-slate-900 to-purple-950 border border-pink-500/30 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shirt className="w-5 h-5 text-pink-400" />
            <span className="text-xs font-semibold text-pink-300 uppercase tracking-wider">
              AAROZHIL - Apparel & Fashion Venture Architecture
            </span>
          </div>
          <h2 className="text-2xl font-black text-white">{currentBusiness.name}</h2>
          <p className="text-xs text-slate-300 mt-1">
            AI AR Style Studio • Hyperlocal Trend Radar • Smart Outfit Creator • Deadstock Autopilot • AI Personal Shopper
          </p>
        </div>

        <button
          onClick={() => setIsFashionScanOpen(true)}
          className="px-5 py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-pink-600/30 flex items-center gap-2"
        >
          <Camera className="w-4 h-4" />
          Launch AI Fashion Fabric Scanner
        </button>
      </div>

      {/* Engine Selection Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 border-b border-slate-800">
        <button
          onClick={() => setActiveEngine('ar')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'ar'
              ? 'bg-pink-500 text-slate-950 shadow-lg shadow-pink-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Eye className="w-4 h-4" /> Engine 1: AI AR Style Studio
        </button>

        <button
          onClick={() => setActiveEngine('trend')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'trend'
              ? 'bg-pink-500 text-slate-950 shadow-lg shadow-pink-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <TrendingUp className="w-4 h-4" /> Engine 2: Trend Radar
        </button>

        <button
          onClick={() => setActiveEngine('outfit')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'outfit'
              ? 'bg-pink-500 text-slate-950 shadow-lg shadow-pink-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4" /> Engine 3: Smart Outfit Creator
        </button>

        <button
          onClick={() => setActiveEngine('deadstock')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'deadstock'
              ? 'bg-pink-500 text-slate-950 shadow-lg shadow-pink-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Zap className="w-4 h-4" /> Engine 4: Deadstock Autopilot
        </button>

        <button
          onClick={() => setActiveEngine('shopper')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeEngine === 'shopper'
              ? 'bg-pink-500 text-slate-950 shadow-lg shadow-pink-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <UserCheck className="w-4 h-4" /> Engine 5: AI Personal Shopper
        </button>
      </div>

      {/* ENGINE 1: AI AR STYLE STUDIO */}
      {activeEngine === 'ar' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-pink-400 flex items-center gap-2">
                <Eye className="w-5 h-5" /> Engine 1: AI AR Style Studio
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Virtual try-on pose estimation, skin-tone color harmony scoring & instant shareable look cards.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Select Garment</label>
              <select
                value={selectedGarment}
                onChange={(e) => setSelectedGarment(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              >
                {apparelProds.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
                {!apparelProds.length && <option value="Royal Kanjivaram Pure Silk Saree">Royal Kanjivaram Pure Silk Saree</option>}
              </select>
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Size</label>
              <select
                value={userSize}
                onChange={(e) => setUserSize(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              >
                <option value="S">Small (S)</option>
                <option value="M">Medium (M)</option>
                <option value="L">Large (L)</option>
                <option value="XL">Extra Large (XL)</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Skin Tone Tone Profile</label>
              <input
                type="text"
                value={skinTone}
                onChange={(e) => setSkinTone(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Body Shape Classification</label>
              <input
                type="text"
                value={bodyShape}
                onChange={(e) => setBodyShape(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine1}
            disabled={engine1Loading}
            className="px-5 py-2.5 bg-pink-500 hover:bg-pink-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-pink-500/20 flex items-center gap-2"
          >
            {engine1Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Eye className="w-4 h-4" />}
            {engine1Loading ? 'Executing Pose Mesh & Try-On Simulation...' : 'Simulate AR Virtual Try-On & Harmony Score'}
          </button>

          {engine1Data && (
            <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-4 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Color Harmony Score</span>
                  <span className="text-2xl font-extrabold text-emerald-400">{engine1Data.color_harmony_score}/100</span>
                </div>

                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Style & Aesthetic Score</span>
                  <span className="text-2xl font-extrabold text-pink-400">{engine1Data.style_score}/100</span>
                </div>

                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <span className="text-[11px] text-slate-400 block">Shareable Look Card</span>
                  <a
                    href={engine1Data.shareable_look_link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-pink-300 hover:underline flex items-center gap-1 mt-1"
                  >
                    <Share2 className="w-3.5 h-3.5" /> Share Look Payload
                  </a>
                </div>
              </div>

              {engine1Data.virtual_tryon_render_config && (
                <div className="p-4 bg-pink-950/30 border border-pink-500/30 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-pink-300 uppercase">Computer Vision Pose Config</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-300">
                    <div>
                      <span className="text-slate-400 block">Keypoint Alignment:</span>
                      <span className="font-bold">{engine1Data.virtual_tryon_render_config.pose_keypoint_alignment}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Mesh Warp:</span>
                      <span className="font-bold">{engine1Data.virtual_tryon_render_config.mesh_warp_parameters}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Overlay Confidence:</span>
                      <span className="font-bold">{engine1Data.virtual_tryon_render_config.camera_overlay_confidence}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Fabric Physics:</span>
                      <span className="font-bold text-pink-300">{engine1Data.virtual_tryon_render_config.fabric_drape_tension}</span>
                    </div>
                  </div>
                </div>
              )}

              <h4 className="text-xs font-bold text-slate-300 uppercase pt-2">Complementary Outfit Suggestions in Stock</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {engine1Data.outfit_suggestions?.map((sug: any, idx: number) => (
                  <div key={idx} className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs space-y-1">
                    <span className="text-[10px] text-pink-400 uppercase font-bold">{sug.category}</span>
                    <h5 className="font-bold text-slate-100">{sug.itemName}</h5>
                    <div className="flex justify-between items-center text-slate-300 pt-1">
                      <span className="font-bold text-emerald-400">₹{sug.price}</span>
                      <span className="text-[10px] text-slate-400">In Stock</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ENGINE 2: HYPERLOCAL FASHION TREND RADAR */}
      {activeEngine === 'trend' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-pink-400 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" /> Engine 2: Hyperlocal Fashion Trend Radar
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Regional POS sales + trend feed computer vision extraction cross-referenced with festival calendars.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Target Region / Store</label>
              <input
                type="text"
                value={regionInput}
                onChange={(e) => setRegionInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Current Season</label>
              <input
                type="text"
                value={seasonInput}
                onChange={(e) => setSeasonInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Upcoming Festival / Event</label>
              <input
                type="text"
                value={festivalInput}
                onChange={(e) => setFestivalInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine2}
            disabled={engine2Loading}
            className="px-5 py-2.5 bg-pink-500 hover:bg-pink-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-pink-500/20 flex items-center gap-2"
          >
            {engine2Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <TrendingUp className="w-4 h-4" />}
            {engine2Loading ? 'Extracting Trend Micro-Signals...' : 'Scan Fashion Trend Radar'}
          </button>

          {engine2Data && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold text-slate-300 uppercase">Trending Colors (HEX & Demand Velocity)</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {engine2Data.trending_colors?.map((col: any, idx: number) => (
                  <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg border border-slate-700 shadow" style={{ backgroundColor: col.hexCode || '#ccc' }} />
                    <div className="text-xs">
                      <h5 className="font-bold text-slate-100">{col.colorName}</h5>
                      <span className="text-pink-400 font-bold">{col.momentum_score_pct}</span> • <span className="text-slate-400">{col.demand_velocity}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-pink-300 uppercase">Trending Fabrics</h4>
                  <div className="flex flex-wrap gap-2">
                    {engine2Data.trending_fabrics?.map((fab: string, idx: number) => (
                      <span key={idx} className="px-3 py-1 bg-pink-950/60 border border-pink-500/30 text-pink-300 font-medium text-xs rounded-lg">
                        {fab}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-pink-300 uppercase">Trending Silhouettes & Cuts</h4>
                  <div className="flex flex-wrap gap-2">
                    {engine2Data.trending_styles?.map((sty: string, idx: number) => (
                      <span key={idx} className="px-3 py-1 bg-purple-950/60 border border-purple-500/30 text-purple-300 font-medium text-xs rounded-lg">
                        {sty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {engine2Data.collection_forecast && (
                <div className="p-4 bg-pink-950/40 border border-pink-500/30 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-pink-300 uppercase">Collection Procurement Guidance</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-200">
                    <div>
                      <span className="text-slate-400 block">Recommended Units:</span>
                      <span className="font-bold text-emerald-400">{engine2Data.collection_forecast.recommended_procurement_units} Units</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Price Sweetspot:</span>
                      <span className="font-bold">{engine2Data.collection_forecast.price_sweetspot_range}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Stocking Leadtime:</span>
                      <span className="font-bold">{engine2Data.collection_forecast.stocking_leadtime_days} Days</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ENGINE 3: SMART OUTFIT CREATOR */}
      {activeEngine === 'outfit' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-pink-400 flex items-center gap-2">
                <Sparkles className="w-5 h-5" /> Engine 3: Smart Outfit Creator
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Multi-category head-to-toe ensemble graph matching (Apparel + Accessories + Footwear + Jewelry).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Target Occasion</label>
              <input
                type="text"
                value={occasionInput}
                onChange={(e) => setOccasionInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Budget Limit (₹)</label>
              <input
                type="number"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Weather Context</label>
              <input
                type="text"
                value={weatherInput}
                onChange={(e) => setWeatherInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Style Profile</label>
              <input
                type="text"
                value={styleProfileInput}
                onChange={(e) => setStyleProfileInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine3}
            disabled={engine3Loading}
            className="px-5 py-2.5 bg-pink-500 hover:bg-pink-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-pink-500/20 flex items-center gap-2"
          >
            {engine3Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {engine3Loading ? 'Generating Complete Outfit Bundle...' : 'Build Head-to-Toe Ensemble'}
          </button>

          {engine3Data && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              {/* Shopping List Total Bar */}
              <div className="p-4 bg-pink-950/50 border border-pink-500/40 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-pink-400 uppercase font-bold block">Ensemble Total Breakdown</span>
                  <div className="text-xl font-extrabold text-emerald-400">
                    ₹{engine3Data.total_price_shopping_list?.itemized_sum} / ₹{engine3Data.total_price_shopping_list?.budget_limit}
                  </div>
                </div>
                <div className="text-right text-xs">
                  <span className="text-emerald-300 font-bold block">Saved ₹{engine3Data.total_price_shopping_list?.savings_discount} (Bundle Price)</span>
                  <span className="text-slate-400">Remaining Budget: ₹{engine3Data.total_price_shopping_list?.remaining_balance}</span>
                </div>
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {/* Primary Garment */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-[10px] text-pink-400 uppercase font-bold">Primary Garment</span>
                  <h5 className="font-bold text-slate-100 text-xs">{engine3Data.complete_outfit?.primaryGarment}</h5>
                  <p className="text-[11px] text-slate-400">{engine3Data.complete_outfit?.fabric} ({engine3Data.complete_outfit?.color})</p>
                  <span className="text-emerald-400 font-bold text-xs block">₹{engine3Data.complete_outfit?.price}</span>
                </div>

                {/* Jewelry */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-[10px] text-pink-400 uppercase font-bold">Matching Jewelry</span>
                  <h5 className="font-bold text-slate-100 text-xs">{engine3Data.recommended_jewelry?.itemName}</h5>
                  <p className="text-[11px] text-slate-400">{engine3Data.recommended_jewelry?.material}</p>
                  <span className="text-emerald-400 font-bold text-xs block">₹{engine3Data.recommended_jewelry?.price}</span>
                </div>

                {/* Footwear */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-[10px] text-pink-400 uppercase font-bold">Recommended Footwear</span>
                  <h5 className="font-bold text-slate-100 text-xs">{engine3Data.recommended_footwear?.itemName}</h5>
                  <p className="text-[11px] text-slate-400">Color: {engine3Data.recommended_footwear?.color}</p>
                  <span className="text-emerald-400 font-bold text-xs block">₹{engine3Data.recommended_footwear?.price}</span>
                </div>

                {/* Accessories */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-[10px] text-pink-400 uppercase font-bold">Accessories</span>
                  <h5 className="font-bold text-slate-100 text-xs">{engine3Data.recommended_accessories?.itemName}</h5>
                  <span className="text-emerald-400 font-bold text-xs block pt-4">₹{engine3Data.recommended_accessories?.price}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ENGINE 4: AI DEADSTOCK RECOVERY AUTOPILOT */}
      {activeEngine === 'deadstock' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-pink-400 flex items-center gap-2">
                <Zap className="w-5 h-5" /> Engine 4: AI Deadstock Recovery Autopilot
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Dynamic bundle creation & social marketing prompt generation to maximize gross margin recovery.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Category Filter</label>
              <input
                type="text"
                value={categoryFilterInput}
                onChange={(e) => setCategoryFilterInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Aging Threshold (Days on Shelf)</label>
              <input
                type="number"
                value={agingDaysInput}
                onChange={(e) => setAgingDaysInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine4}
            disabled={engine4Loading}
            className="px-5 py-2.5 bg-pink-500 hover:bg-pink-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-pink-500/20 flex items-center gap-2"
          >
            {engine4Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
            {engine4Loading ? 'Generating Liquidation Campaign...' : 'Run Deadstock Liquidation Autopilot'}
          </button>

          {engine4Data && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Campaign Strategy</span>
                  <span className="text-xs font-bold text-pink-300">{engine4Data.recovery_campaign_strategy}</span>
                </div>
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Dynamic Markdown Discount</span>
                  <span className="text-xl font-bold text-amber-400">{engine4Data.dynamic_discount_percentage}% OFF</span>
                </div>
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Projected Revenue Recovery</span>
                  <span className="text-xl font-bold text-emerald-400">{engine4Data.projected_revenue_recovery_percentage}%</span>
                </div>
              </div>

              <h4 className="text-xs font-bold text-slate-300 uppercase">Automated Deadstock + Top Seller Pairings</h4>
              <div className="space-y-2">
                {engine4Data.bundle_pairings?.map((bnd: any, idx: number) => (
                  <div key={idx} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <h5 className="font-bold text-pink-300">Bundle Pair #{idx + 1}</h5>
                      <p className="text-slate-200">Deadstock: {bnd.deadstockItem}</p>
                      <p className="text-slate-400">Paired Top Seller: {bnd.pairedTopSeller}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-emerald-400 font-bold block mb-1">Bundle: ₹{bnd.bundlePrice}</span>
                      <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 font-bold text-[10px] rounded">
                        {bnd.marginRetainedPct}% Margin Retained
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-purple-950/40 border border-purple-500/30 rounded-xl space-y-1">
                <span className="text-[10px] text-purple-300 uppercase font-bold">Instagram Poster Creative & Copy Prompt</span>
                <p className="text-xs text-slate-200 italic">"{engine4Data.instagram_poster_creative_prompt}"</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ENGINE 5: AI PERSONAL SHOPPER */}
      {activeEngine === 'shopper' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-pink-400 flex items-center gap-2">
                <UserCheck className="w-5 h-5" /> Engine 5: AI Personal Shopper & Clienteling
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Collaborative filtering combined with deep visual similarity scoring for high-affinity recommendations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Customer Profile Name</label>
              <input
                type="text"
                value={customerNameInput}
                onChange={(e) => setCustomerNameInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Preferred Category</label>
              <input
                type="text"
                value={prefCategoryInput}
                onChange={(e) => setPrefCategoryInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Budget Tier</label>
              <input
                type="text"
                value={budgetTierInput}
                onChange={(e) => setBudgetTierInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleRunEngine5}
            disabled={engine5Loading}
            className="px-5 py-2.5 bg-pink-500 hover:bg-pink-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-pink-500/20 flex items-center gap-2"
          >
            {engine5Loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <UserCheck className="w-4 h-4" />}
            {engine5Loading ? 'Generating Personalized Clienteling Stream...' : 'Fetch Personalized Recommendations'}
          </button>

          {engine5Data && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold text-slate-300 uppercase">Personalized High-Affinity Feed</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {engine5Data.personalized_feed?.map((item: any, idx: number) => (
                  <div key={idx} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex gap-3 items-center">
                    <img src={item.imageUrl} alt={item.styleName} className="w-16 h-20 object-cover rounded-lg border border-slate-700" />
                    <div className="text-xs space-y-1">
                      <h5 className="font-bold text-slate-100">{item.styleName}</h5>
                      <p className="text-slate-400">Category: {item.category}</p>
                      <div className="flex gap-2 items-center">
                        <span className="text-emerald-400 font-bold">₹{item.price}</span>
                        <span className="px-2 py-0.5 bg-pink-500/20 text-pink-300 font-bold text-[10px] rounded">
                          {item.matchAffinityScore}% Affinity Match
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-pink-300 uppercase">Upsell Opportunities</h4>
                  {engine5Data.upsell_opportunities?.map((up: any, i: number) => (
                    <div key={i} className="text-xs p-2.5 bg-slate-900 rounded border border-slate-800 space-y-1">
                      <div className="font-bold text-slate-100">{up.premiumItem}</div>
                      <p className="text-slate-300">{up.elevatedValueProp}</p>
                      <span className="text-emerald-400 font-bold block">+₹{up.priceDiff} Difference</span>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-pink-300 uppercase">Automated Repeat Purchase Nudges</h4>
                  <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                    {engine5Data.repeat_purchase_nudges?.map((nudge: string, i: number) => (
                      <li key={i}>{nudge}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
