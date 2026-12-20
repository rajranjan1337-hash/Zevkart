import React from 'react';
import { useStore } from '../context/StoreContext';
import { CreditCard, CheckCircle, XCircle } from 'lucide-react';

export const AdminPayments: React.FC = () => {
  const { transactions, verifyUpiPayment } = useStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Payments & UPI Transactions</h1>
        <p className="text-xs text-slate-500">Track and verify UPI transactions and online settlements.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="p-4 font-semibold">Order Number</th>
                <th className="p-4 font-semibold">Customer</th>
                <th className="p-4 font-semibold">Amount</th>
                <th className="p-4 font-semibold">Method</th>
                <th className="p-4 font-semibold">UPI ID / UTR</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {transactions.map(tx => (
                <tr key={tx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="p-4 font-bold text-sky-600">{tx.orderNumber}</td>
                  <td className="p-4 font-medium">{tx.customerName}</td>
                  <td className="p-4 font-bold">₹{tx.amount.toLocaleString('en-IN')}</td>
                  <td className="p-4">{tx.method}</td>
                  <td className="p-4 font-mono text-[11px] text-slate-500">
                    {tx.upiId ? `${tx.upiId} (${tx.utrNumber || 'No UTR'})` : 'N/A'}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      tx.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    {tx.method === 'UPI' && tx.status !== 'Paid' && (
                      <>
                        <button
                          onClick={() => verifyUpiPayment(tx.orderId, true)}
                          className="px-3 py-1 bg-emerald-600 text-white font-bold rounded-lg text-[10px]"
                        >
                          Verify & Approve
                        </button>
                        <button
                          onClick={() => verifyUpiPayment(tx.orderId, false)}
                          className="px-3 py-1 bg-rose-600 text-white font-bold rounded-lg text-[10px]"
                        >
                          Reject
                        </button>
                      </>
                    )}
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
