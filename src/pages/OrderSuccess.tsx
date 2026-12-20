import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';

export const OrderSuccess: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { orders } = useStore();

  const order = orders.find(o => o.id === id);

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6">
      <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/50 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-inner">
        <CheckCircle className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Order Placed Successfully!</h2>
        <p className="text-xs text-slate-500">Thank you for shopping with Zevkart. Your order is confirmed.</p>
        {order && (
          <div className="pt-2">
            <span className="inline-block bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 px-4 py-2 rounded-xl text-xs font-bold border border-sky-200 dark:border-sky-800">
              Order Number: {order.orderNumber}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
        {order && (
          <Link
            to={`/orders/${order.id}`}
            className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs rounded-2xl shadow-lg transition-colors flex items-center justify-center gap-2"
          >
            <Package className="w-4 h-4" />
            <span>View Order Status</span>
          </Link>
        )}
        <Link
          to="/"
          className="px-6 py-3 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-2xl transition-colors flex items-center justify-center gap-2"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
