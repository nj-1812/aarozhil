import React from 'react';
import { useApp } from '../context/AppContext';
import { t } from '../data/translations';
import { TrendingUp, DollarSign, Download, BarChart2 } from 'lucide-react';

export const ReportsAnalytics: React.FC = () => {
  const { sales, expenses, language, currentBusiness } = useApp();

  const totalSalesAmount = sales.reduce((acc, s) => acc + s.totalAmount, 0);
  const totalExpenseAmount = expenses.reduce((acc, e) => acc + e.amount, 0);
  const netProfit = totalSalesAmount - totalExpenseAmount;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <BarChart2 className="w-6 h-6 text-purple-400" />
            {t('nav.reports', language)}
          </h1>
          <p className="text-xs text-slate-400 mt-1">Financial summary for {currentBusiness.name}</p>
        </div>

        <button
          onClick={() => alert('Exporting PDF/Excel summary report...')}
          className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs rounded-xl flex items-center gap-2"
        >
          <Download className="w-4 h-4 text-purple-400" />
          {t('action.export', language)}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-1 shadow-xl">
          <span className="text-xs text-slate-400 uppercase font-semibold">Total Revenue</span>
          <div className="text-3xl font-black text-emerald-400">₹{totalSalesAmount}</div>
          <span className="text-[11px] text-slate-500">{sales.length} transactions</span>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-1 shadow-xl">
          <span className="text-xs text-slate-400 uppercase font-semibold">Total Expenses</span>
          <div className="text-3xl font-black text-red-400">₹{totalExpenseAmount}</div>
          <span className="text-[11px] text-slate-500">{expenses.length} expense logs</span>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-1 shadow-xl">
          <span className="text-xs text-slate-400 uppercase font-semibold">Net Profit Margin</span>
          <div className="text-3xl font-black text-purple-400">₹{netProfit}</div>
          <span className="text-[11px] text-emerald-400 font-semibold">Positive Margin</span>
        </div>
      </div>
    </div>
  );
};
