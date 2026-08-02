import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { t } from '../data/translations';
import { Users, Plus, Phone, MessageSquare, AlertCircle } from 'lucide-react';

export const CustomerManager: React.FC = () => {
  const { customers, addCustomer, language } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [dues, setDues] = useState('');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    await addCustomer({
      name,
      phone,
      pendingDues: Number(dues) || 0,
      totalPurchases: 0,
    });

    setShowAddModal(false);
    setName('');
    setPhone('');
    setDues('');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-purple-400" />
            {t('nav.customers', language)}
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage relationships, pending dues & WhatsApp communications</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Customer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {customers.map((c) => (
          <div key={c.id} className="p-5 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-100">{c.name}</h3>
                <p className="text-xs text-slate-400 font-mono">{c.phone}</p>
              </div>
              {c.pendingDues > 0 && (
                <span className="px-2 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-bold rounded">
                  Dues: ₹{c.pendingDues}
                </span>
              )}
            </div>

            <div className="text-xs text-slate-400 space-y-1">
              <div className="flex justify-between">
                <span>Total Purchases:</span>
                <span className="font-bold text-emerald-400">₹{c.totalPurchases}</span>
              </div>
              <div className="flex justify-between">
                <span>Last Visit:</span>
                <span className="text-slate-300">{c.lastVisit}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex gap-2">
              <a
                href={`https://wa.me/91${c.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              <a
                href={`tel:${c.phone}`}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-purple-500/40 rounded-2xl p-6 text-white space-y-4">
            <h3 className="text-base font-bold">Add Customer</h3>
            <form onSubmit={handleAdd} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Customer Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Initial Pending Dues (₹)</label>
                <input
                  type="number"
                  value={dues}
                  onChange={(e) => setDues(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2 rounded-lg bg-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-2 rounded-lg bg-purple-600 text-white font-bold">
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
