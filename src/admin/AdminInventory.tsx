import React from 'react';
import { useStore } from '../context/StoreContext';
import { Database, AlertTriangle } from 'lucide-react';

export const AdminInventory: React.FC = () => {
  const { products } = useStore();

  const lowStockProducts = products.filter(p => p.stock < 15);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Inventory & Stock Alerts</h1>
        <p className="text-xs text-slate-500">Monitor stock levels and low-stock items requiring replenishment.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="p-4 font-semibold">Product Name</th>
                <th className="p-4 font-semibold">SKU</th>
                <th className="p-4 font-semibold">Category</th>
                <th className="p-4 font-semibold">Current Stock</th>
                <th className="p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="p-4 font-bold text-slate-900 dark:text-white flex items-center gap-3">
                    <img src={p.images[0]} alt="" className="w-8 h-8 object-cover rounded-lg bg-slate-100" />
                    <span>{p.name}</span>
                  </td>
                  <td className="p-4 font-mono text-slate-500">{p.sku}</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400">{p.category}</td>
                  <td className="p-4 font-bold">{p.stock} units</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      p.stock < 15 ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {p.stock < 15 ? 'Low Stock' : 'In Stock'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
