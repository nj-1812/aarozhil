import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { t } from '../data/translations';
import { Business, VentureCategory } from '../types';
import {
  Layers,
  Building2,
  Plus,
  ArrowRight,
  TrendingUp,
  DollarSign,
  Users,
  Package,
  Utensils,
  Pill,
  Shirt,
  Cpu,
  Scissors,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';

const VENTURE_ICONS: Record<VentureCategory, React.ReactNode> = {
  grocery: <Utensils className="w-5 h-5 text-emerald-400" />,
  pharmacy: <Pill className="w-5 h-5 text-cyan-400" />,
  apparel: <Shirt className="w-5 h-5 text-pink-400" />,
  electronics: <Cpu className="w-5 h-5 text-blue-400" />,
  services: <Scissors className="w-5 h-5 text-amber-400" />,
  retail: <ShoppingBag className="w-5 h-5 text-purple-400" />,
};

export const PortfolioDashboard: React.FC = () => {
  const { businesses, currentBusiness, switchBusiness, addBusiness, setCurrentRoute, language } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);
  const [newBizName, setNewBizName] = useState('');
  const [owner, setOwner] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [venture, setVenture] = useState<VentureCategory>('grocery');

  const handleCreateBusiness = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBizName) return;

    await addBusiness({
      name: newBizName,
      ownerName: owner || 'Owner',
      phone: phone || '9876543210',
      location: location || 'India',
      venture,
    });

    setShowAddModal(false);
    setNewBizName('');
    setCurrentRoute('dashboard');
  };

  return (
    <div className="space-y-6">
      {/* Portfolio Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-500/30 text-white shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1 text-purple-300 text-xs font-semibold uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Multi-Business Portfolio Operating System</span>
          </div>
          <h1 className="text-2xl font-black">{t('nav.portfolio', language)}</h1>
          <p className="text-xs text-slate-300 mt-1">
            Consolidated analytics across {businesses.length} active MSME ventures
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add New Business Venture
        </button>
      </div>

      {/* Aggregate Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-100">{businesses.length}</div>
            <div className="text-xs text-slate-400">Active Businesses</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-emerald-400">₹88,400</div>
            <div className="text-xs text-slate-400">Consolidated Revenue</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-100">420+</div>
            <div className="text-xs text-slate-400">Total Inventory Items</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-100">1,250+</div>
            <div className="text-xs text-slate-400">Registered Customers</div>
          </div>
        </div>
      </div>

      {/* Business Cards Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          Your Business Ventures
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businesses.map((biz) => {
            const isCurrent = currentBusiness.id === biz.id;
            return (
              <div
                key={biz.id}
                className={`p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-slate-900 border-purple-500 shadow-xl shadow-purple-500/10 ring-1 ring-purple-500'
                    : 'bg-slate-900/80 hover:bg-slate-900 border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 overflow-hidden flex items-center justify-center">
                        <img src={biz.logoUrl} alt={biz.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-slate-100">{biz.name}</h3>
                        <p className="text-xs text-slate-400">{biz.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 capitalize">
                      {VENTURE_ICONS[biz.venture]}
                      <span>{t(`venture.${biz.venture}`, language)}</span>
                    </div>
                    {isCurrent && (
                      <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold border border-purple-500/30">
                        Active Dashboard
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 mb-4">{biz.description}</p>
                </div>

                <button
                  onClick={() => {
                    switchBusiness(biz.id);
                    setCurrentRoute('dashboard');
                  }}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                    isCurrent
                      ? 'bg-purple-600 hover:bg-purple-500 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  <span>Open Business Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add New Business Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-purple-500/40 rounded-2xl p-6 text-white space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold">Add New Business Venture</h3>
            <form onSubmit={handleCreateBusiness} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Business Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mahalakshmi Textiles"
                  value={newBizName}
                  onChange={(e) => setNewBizName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Venture Category</label>
                <select
                  value={venture}
                  onChange={(e) => setVenture(e.target.value as VentureCategory)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white capitalize"
                >
                  <option value="grocery">Grocery & Food</option>
                  <option value="pharmacy">Pharmacy & Healthcare</option>
                  <option value="apparel">Apparel & Fashion</option>
                  <option value="electronics">Electronics & Hardware</option>
                  <option value="services">Services & Salon</option>
                  <option value="retail">General Retail</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 mb-1">Owner Name</label>
                  <input
                    type="text"
                    placeholder="Owner"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">City / Location</label>
                <input
                  type="text"
                  placeholder="e.g. Madurai, Tamil Nadu"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 rounded-lg bg-slate-800 text-slate-300 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold"
                >
                  Create Venture
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
