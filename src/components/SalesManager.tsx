import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { t } from '../data/translations';
import { SaleItem } from '../types';
import { ShoppingCart, Plus, Trash2, CheckCircle, Share2, Receipt } from 'lucide-react';

export const SalesManager: React.FC = () => {
  const { products, sales, recordSale, language, currentBusiness } = useApp();

  const [cart, setCart] = useState<SaleItem[]>([]);
  const [selectedProdId, setSelectedProdId] = useState('');
  const [qty, setQty] = useState(1);
  const [custName, setCustName] = useState('Walk-in Customer');
  const [custPhone, setCustPhone] = useState('');

  const handleAddToCart = () => {
    const prod = products.find((p) => p.id === selectedProdId);
    if (!prod) return;

    setCart((prev) => [
      ...prev,
      {
        productId: prod.id,
        productName: prod.name,
        qty: Number(qty) || 1,
        unitPrice: prod.price,
        total: prod.price * (Number(qty) || 1),
      },
    ]);

    setSelectedProdId('');
    setQty(1);
  };

  const handleRemoveFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const totalCartAmount = cart.reduce((sum, item) => sum + item.total, 0);

  const handleCompleteSale = async () => {
    if (cart.length === 0) return;

    await recordSale({
      items: cart,
      totalAmount: totalCartAmount,
      customerName: custName,
      customerPhone: custPhone,
      paymentMethod: 'upi',
      paymentStatus: 'paid',
    });

    setCart([]);
    setCustName('Walk-in Customer');
    setCustPhone('');
    alert('Sale completed successfully! Receipt generated.');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* POS Billing Station */}
      <div className="lg:col-span-2 space-y-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white shadow-xl space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Receipt className="w-5 h-5 text-purple-400" />
            {t('nav.sales', language)} - POS Station
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1">Select Product</label>
              <select
                value={selectedProdId}
                onChange={(e) => setSelectedProdId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
              >
                <option value="">-- Choose item to add --</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} - ₹{p.price} (Stock: {p.stockQty})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Quantity</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                />
                <button
                  onClick={handleAddToCart}
                  disabled={!selectedProdId}
                  className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* Cart Table */}
          <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900 text-slate-400 font-semibold uppercase">
                <tr>
                  <th className="p-3">Item</th>
                  <th className="p-3">Qty</th>
                  <th className="p-3">Unit Price</th>
                  <th className="p-3">Total</th>
                  <th className="p-3 text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {cart.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-slate-500">
                      Cart is empty. Add products above.
                    </td>
                  </tr>
                ) : (
                  cart.map((item, idx) => (
                    <tr key={idx}>
                      <td className="p-3 font-semibold text-slate-100">{item.productName}</td>
                      <td className="p-3">{item.qty}</td>
                      <td className="p-3">₹{item.unitPrice}</td>
                      <td className="p-3 font-bold text-emerald-400">₹{item.total}</td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => handleRemoveFromCart(idx)}
                          className="text-slate-500 hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* History */}
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white shadow-xl space-y-4">
          <h3 className="text-base font-bold">Recent Billing History</h3>
          <div className="space-y-3">
            {sales.map((sale) => (
              <div key={sale.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-100">{sale.customerName || 'Walk-in'}</div>
                  <div className="text-slate-400">{sale.date} • {sale.items.length} items</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-emerald-400 text-sm">₹{sale.totalAmount}</div>
                  <span className="text-[10px] text-purple-300 uppercase font-semibold">{sale.paymentMethod}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Checkout Summary Card */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl text-white shadow-xl h-fit space-y-4">
        <h3 className="text-base font-bold">Checkout Summary</h3>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block text-slate-400 mb-1">Customer Name</label>
            <input
              type="text"
              value={custName}
              onChange={(e) => setCustName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Phone Number (for WhatsApp Receipt)</label>
            <input
              type="tel"
              placeholder="9876543210"
              value={custPhone}
              onChange={(e) => setCustPhone(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
            />
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span>
              <span>₹{totalCartAmount}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>GST / Tax</span>
              <span>₹0.00</span>
            </div>
            <div className="flex justify-between text-base font-black text-emerald-400 pt-2 border-t border-slate-800">
              <span>Total Payable</span>
              <span>₹{totalCartAmount}</span>
            </div>
          </div>

          <button
            onClick={handleCompleteSale}
            disabled={cart.length === 0}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <CheckCircle className="w-4 h-4" />
            Complete Sale & Issue Bill
          </button>
        </div>
      </div>
    </div>
  );
};
