import React from 'react';
import { useStore } from '../context/StoreContext';
import { Users, Ban, CheckCircle } from 'lucide-react';

export const AdminCustomers: React.FC = () => {
  const { users } = useStore();

  const customers = users.filter(u => u.role === 'customer');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Customer Management</h1>
        <p className="text-xs text-slate-500">View registered customers and lifetime order metrics.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="p-4 font-semibold">Customer Name</th>
                <th className="p-4 font-semibold">Email</th>
                <th className="p-4 font-semibold">Phone</th>
                <th className="p-4 font-semibold">Total Spent</th>
                <th className="p-4 font-semibold">Joined Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {customers.map(c => (
                <tr key={c.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="p-4 font-bold text-slate-900 dark:text-white">{c.name}</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400">{c.email}</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400">{c.phone || 'N/A'}</td>
                  <td className="p-4 font-bold text-sky-600">₹{(c.totalSpent || 0).toLocaleString('en-IN')}</td>
                  <td className="p-4 text-slate-400">{new Date(c.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
