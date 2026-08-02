import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Scissors,
  Calendar,
  Clock,
  User,
  Sparkles,
  Plus,
  CheckCircle,
  TrendingUp,
  UserCheck,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';

export const ServicesDashboard: React.FC = () => {
  const { appointments, bookAppointment, currentBusiness } = useApp();

  const [activeTab, setActiveTab] = useState<'gap' | 'retention' | 'staff' | 'revenue' | 'forecast'>('gap');

  // Modal State for New Appointment
  const [showAddModal, setShowAddModal] = useState(false);
  const [custName, setCustName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Hair Care & Styling');
  const [staff, setStaff] = useState('Aarti');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('14:00');

  // --- 5.1 Appointment Gap State ---
  const [gapLoading, setGapLoading] = useState(false);
  const [gapResult, setGapResult] = useState<any>(null);

  // --- 5.2 Customer Retention State ---
  const [retLoading, setRetLoading] = useState(false);
  const [retResult, setRetResult] = useState<any>(null);

  // --- 5.3 Staff Productivity State ---
  const [staffLoading, setStaffLoading] = useState(false);
  const [staffResult, setStaffResult] = useState<any>(null);

  // --- 5.4 Revenue Opportunity State ---
  const [revLoading, setRevLoading] = useState(false);
  const [revResult, setRevResult] = useState<any>(null);

  // --- 5.5 Service Demand Forecast State ---
  const [foreLoading, setForeLoading] = useState(false);
  const [foreResult, setForeResult] = useState<any>(null);

  const handleCreateAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName || !phone) return;

    await bookAppointment({
      customerName: custName,
      customerPhone: phone,
      serviceName: service,
      staffName: staff,
      date,
      time,
      durationMinutes: 60,
    });

    setShowAddModal(false);
    setCustName('');
    setPhone('');
  };

  const handleRunGap = async () => {
    setGapLoading(true);
    try {
      const res = await fetch('/api/ventures/services/appointment-gap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: currentBusiness.id }),
      });
      const data = await res.json();
      setGapResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setGapLoading(false);
    }
  };

  const handleRunRetention = async () => {
    setRetLoading(true);
    try {
      const res = await fetch('/api/ventures/services/customer-retention', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: currentBusiness.id }),
      });
      const data = await res.json();
      setRetResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setRetLoading(false);
    }
  };

  const handleRunStaff = async () => {
    setStaffLoading(true);
    try {
      const res = await fetch('/api/ventures/services/staff-productivity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: currentBusiness.id }),
      });
      const data = await res.json();
      setStaffResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setStaffLoading(false);
    }
  };

  const handleRunRev = async () => {
    setRevLoading(true);
    try {
      const res = await fetch('/api/ventures/services/revenue-opportunity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: currentBusiness.id }),
      });
      const data = await res.json();
      setRevResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setRevLoading(false);
    }
  };

  const handleRunFore = async () => {
    setForeLoading(true);
    try {
      const res = await fetch('/api/ventures/services/demand-forecast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: currentBusiness.id }),
      });
      const data = await res.json();
      setForeResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setForeLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-950 via-slate-900 to-amber-900 border border-amber-500/30 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Scissors className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
              Services & Salon Studio Intelligence
            </span>
          </div>
          <h2 className="text-2xl font-black text-white">{currentBusiness.name}</h2>
          <p className="text-xs text-slate-300 mt-1">
            Appointment Gap Optimizer • Customer Retention Radar • Staff Utilization • Revenue Upsells
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-500/20 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Book New Appointment
        </button>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 border-b border-slate-800">
        <button
          onClick={() => setActiveTab('gap')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'gap'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4" /> 5.1 Live Appointment Gap Optimizer
        </button>

        <button
          onClick={() => setActiveTab('retention')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'retention'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <UserCheck className="w-4 h-4" /> 5.2 Customer Retention Radar
        </button>

        <button
          onClick={() => setActiveTab('staff')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'staff'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <User className="w-4 h-4" /> 5.3 Staff Productivity
        </button>

        <button
          onClick={() => setActiveTab('revenue')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'revenue'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <TrendingUp className="w-4 h-4" /> 5.4 Revenue Opportunity
        </button>

        <button
          onClick={() => setActiveTab('forecast')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'forecast'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Calendar className="w-4 h-4" /> 5.5 Booking Forecast
        </button>
      </div>

      {/* TAB 5.1 Gap Optimizer */}
      {activeTab === 'gap' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-amber-400 flex items-center gap-2">
              <Sparkles className="w-5 h-5" /> Live Calendar Gap & Fill Optimizer
            </h3>
            <button
              onClick={handleRunGap}
              disabled={gapLoading}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {gapLoading ? 'Scanning Calendar Gaps...' : 'Detect Open Slot Gaps'}
            </button>
          </div>

          {gapResult ? (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold text-slate-300 uppercase">Open Gaps Detected</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {gapResult.openGaps?.map((g: any, i: number) => (
                  <div key={i} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex justify-between">
                      <span className="font-bold text-amber-300 text-sm">{g.date} - {g.timeSlot}</span>
                      <span className="text-xs text-slate-400">Staff: {g.staff}</span>
                    </div>
                    <p className="text-xs text-slate-300">Duration: {g.duration}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-amber-950/40 border border-amber-500/30 rounded-xl space-y-2">
                <h5 className="text-xs font-bold text-amber-200">WhatsApp Broadcast Draft</h5>
                <p className="text-xs text-slate-200">{gapResult.promoMessageDraft}</p>
                <button
                  onClick={() => alert('WhatsApp offer sent to matched customers!')}
                  className="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl"
                >
                  Confirm & Broadcast Offer
                </button>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
              Click "Detect Open Slot Gaps" to analyze schedule gaps and auto-generate WhatsApp fill offers.
            </div>
          )}
        </div>
      )}

      {/* TAB 5.2 Retention Radar */}
      {activeTab === 'retention' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-amber-400 flex items-center gap-2">
              <UserCheck className="w-5 h-5" /> Customer Retention & Churn Radar
            </h3>
            <button
              onClick={handleRunRetention}
              disabled={retLoading}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {retLoading ? 'Evaluating Churn Risk...' : 'Scan At-Risk Clients'}
            </button>
          </div>

          {retResult ? (
            <div className="space-y-3 pt-4 border-t border-slate-800">
              {retResult.atRiskCustomers?.map((c: any, idx: number) => (
                <div key={idx} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center">
                    <h5 className="font-bold text-sm text-slate-100">{c.name}</h5>
                    <span className="px-2 py-1 bg-red-500/20 text-red-400 font-bold text-xs rounded">
                      Churn Risk: {c.churnRiskScore}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Last visit: {c.lastVisitDaysAgo} days ago • Reason: {c.riskReason}</p>
                  <p className="text-xs text-amber-300">Win-Back Offer: {c.winBackOffer}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
              Click "Scan At-Risk Clients" to identify overdue customers and trigger win-back incentives.
            </div>
          )}
        </div>
      )}

      {/* TAB 5.3 Staff Productivity */}
      {activeTab === 'staff' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-amber-400 flex items-center gap-2">
              <User className="w-5 h-5" /> Staff Utilization & Efficiency
            </h3>
            <button
              onClick={handleRunStaff}
              disabled={staffLoading}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {staffLoading ? 'Calculating Staff Metrics...' : 'Calculate Staff Metrics'}
            </button>
          </div>

          {staffResult && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
              {staffResult.staffMetrics?.map((m: any, i: number) => (
                <div key={i} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between">
                    <h5 className="font-bold text-sm text-amber-300">{m.name}</h5>
                    <span className="text-xs text-slate-400 font-bold">Rating: ⭐ {m.rating}</span>
                  </div>
                  <p className="text-xs text-slate-300">Revenue / Hour: ₹{m.revenuePerHour}</p>
                  <p className="text-xs text-slate-300">Utilization: {m.utilizationPct}%</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5.4 Revenue Opportunity */}
      {activeTab === 'revenue' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-amber-400 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" /> Revenue Opportunity & Upsell Engine
            </h3>
            <button
              onClick={handleRunRev}
              disabled={revLoading}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {revLoading ? 'Analyzing Upsells...' : 'Find Revenue Leakages'}
            </button>
          </div>

          {revResult && (
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2 pt-4">
              <span className="text-xs text-slate-400 block">Missed Monthly Revenue: ₹{revResult.missedRevenueMonthlyEst}</span>
              <h5 className="font-bold text-xs text-amber-300 uppercase">Top Suggested Service Add-Ons</h5>
              {revResult.topUpsells?.map((u: any, idx: number) => (
                <p key={idx} className="text-xs text-slate-200">
                  {u.service} + {u.addOn} (+₹{u.addOnPrice})
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5.5 Booking Forecast */}
      {activeTab === 'forecast' && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-amber-400 flex items-center gap-2">
              <Calendar className="w-5 h-5" /> Service Booking Forecast
            </h3>
            <button
              onClick={handleRunFore}
              disabled={foreLoading}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl"
            >
              {foreLoading ? 'Forecasting...' : 'Forecast 30-Day Bookings'}
            </button>
          </div>

          {foreResult && (
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2 pt-4">
              <span className="text-xs text-slate-400 block">Expected 30-Day Appointments: {foreResult.forecast30d}</span>
              <p className="text-xs text-slate-200">Peak Hours: {foreResult.peakHours}</p>
            </div>
          )}
        </div>
      )}

      {/* Booking Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreateAppointment} className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-white space-y-4">
            <h4 className="text-lg font-bold">Book New Appointment</h4>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Customer Name</label>
              <input
                type="text"
                required
                value={custName}
                onChange={(e) => setCustName(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Phone Number</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-slate-800 text-xs rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl"
              >
                Book Appointment
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
