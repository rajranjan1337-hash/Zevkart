import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Tag, Plus, Edit2, Trash2, CheckCircle2, XCircle } from 'lucide-react';
import { Coupon } from '../types';

export const AdminCoupons: React.FC = () => {
  const { coupons, addCoupon, updateCoupon, deleteCoupon } = useStore();
  const [code, setCode] = useState('');
  const [value, setValue] = useState(10);
  const [minOrder, setMinOrder] = useState(499);
  const [expiryDate, setExpiryDate] = useState('2026-12-31');
  const [usageLimit, setUsageLimit] = useState(500);

  // Editing state
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;
    addCoupon({
      code: code.toUpperCase(),
      type: 'percentage',
      value,
      minOrder,
      expiryDate,
      usageLimit,
      isActive: true
    });
    setCode('');
    setValue(10);
    setMinOrder(499);
  };

  const handleUpdateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCoupon) return;
    updateCoupon({
      ...editingCoupon,
      code: editingCoupon.code.toUpperCase()
    });
    setEditingCoupon(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Coupons & Offers Management</h1>
        <p className="text-xs text-slate-500">Create, edit, and manage discount codes and promotional campaigns.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Create coupon form */}
        <form onSubmit={handleCreateCoupon} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Plus className="w-4 h-4 text-sky-500" />
            Create New Coupon
          </h3>
          <div>
            <label className="block text-xs font-semibold mb-1">Coupon Code</label>
            <input
              type="text"
              required
              placeholder="SUMMER20"
              value={code}
              onChange={e => setCode(e.target.value)}
              className="w-full p-2.5 text-xs uppercase bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Discount Percentage (%)</label>
            <input
              type="number"
              required
              min="1"
              max="100"
              value={value}
              onChange={e => setValue(Number(e.target.value))}
              className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Minimum Order (₹)</label>
            <input
              type="number"
              required
              min="0"
              value={minOrder}
              onChange={e => setMinOrder(Number(e.target.value))}
              className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Expiry Date</label>
            <input
              type="date"
              required
              value={expiryDate}
              onChange={e => setExpiryDate(e.target.value)}
              className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Usage Limit</label>
            <input
              type="number"
              required
              min="1"
              value={usageLimit}
              onChange={e => setUsageLimit(Number(e.target.value))}
              className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            />
          </div>
          <button type="submit" className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors">
            Create Coupon
          </button>
        </form>

        {/* Existing Coupons list */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Tag className="w-4 h-4 text-sky-500" />
              Active Coupons ({coupons.length})
            </h3>
          </div>

          <div className="space-y-3">
            {coupons.map(c => (
              <div key={c.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-xs border border-slate-100 dark:border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sky-600 dark:text-sky-400 text-sm">{c.code}</span>
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${c.isActive ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400'}`}>
                      {c.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400">
                    {c.type === 'percentage' ? `${c.value}% OFF` : `₹${c.value} OFF`} • Min order ₹{c.minOrder} • Expires: {c.expiryDate}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Used {c.usedCount} / {c.usageLimit} times
                  </p>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    onClick={() => setEditingCoupon(c)}
                    className="p-2 bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 rounded-xl hover:bg-sky-200 transition-colors"
                    title="Edit Coupon"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Are you sure you want to delete coupon ${c.code}?`)) {
                        deleteCoupon(c.id);
                      }
                    }}
                    className="p-2 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-xl hover:bg-rose-200 transition-colors"
                    title="Delete Coupon"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {coupons.length === 0 && (
              <p className="text-center py-8 text-slate-400 text-xs">No coupons created yet.</p>
            )}
          </div>
        </div>

      </div>

      {/* Edit Coupon Modal */}
      {editingCoupon && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Edit Coupon: {editingCoupon.code}</h3>
              <button
                onClick={() => setEditingCoupon(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateCoupon} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Coupon Code</label>
                <input
                  type="text"
                  required
                  value={editingCoupon.code}
                  onChange={e => setEditingCoupon({ ...editingCoupon, code: e.target.value })}
                  className="w-full p-2.5 text-xs uppercase bg-slate-50 dark:bg-slate-800 border rounded-xl text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Discount Value (%)</label>
                <input
                  type="number"
                  required
                  value={editingCoupon.value}
                  onChange={e => setEditingCoupon({ ...editingCoupon, value: Number(e.target.value) })}
                  className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border rounded-xl text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Minimum Order (₹)</label>
                <input
                  type="number"
                  required
                  value={editingCoupon.minOrder}
                  onChange={e => setEditingCoupon({ ...editingCoupon, minOrder: Number(e.target.value) })}
                  className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border rounded-xl text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Expiry Date</label>
                <input
                  type="date"
                  required
                  value={editingCoupon.expiryDate}
                  onChange={e => setEditingCoupon({ ...editingCoupon, expiryDate: e.target.value })}
                  className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border rounded-xl text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Usage Limit</label>
                <input
                  type="number"
                  required
                  value={editingCoupon.usageLimit}
                  onChange={e => setEditingCoupon({ ...editingCoupon, usageLimit: Number(e.target.value) })}
                  className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border rounded-xl text-slate-900 dark:text-white"
                />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isActiveCoupon"
                  checked={editingCoupon.isActive}
                  onChange={e => setEditingCoupon({ ...editingCoupon, isActive: e.target.checked })}
                  className="w-4 h-4 text-sky-600 rounded"
                />
                <label htmlFor="isActiveCoupon" className="text-xs font-semibold cursor-pointer">Active Status</label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingCoupon(null)}
                  className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold text-xs rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
