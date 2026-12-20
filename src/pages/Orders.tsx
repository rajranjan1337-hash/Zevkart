import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Package, ChevronRight, Clock, CheckCircle, Truck, XCircle } from 'lucide-react';

export const Orders: React.FC = () => {
  const { orders, currentUser } = useStore();

  const userOrders = currentUser?.role === 'admin' ? orders : orders.filter(o => o.userId === currentUser?.id || o.customerEmail === currentUser?.email);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">My Orders ({userOrders.length})</h1>

      {userOrders.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 p-12 rounded-3xl border border-slate-200 dark:border-slate-800 text-center space-y-4">
          <Package className="w-12 h-12 text-slate-400 mx-auto" />
          <p className="text-base font-bold text-slate-700 dark:text-slate-300">No orders placed yet.</p>
          <Link to="/" className="inline-block px-6 py-2.5 bg-sky-600 text-white font-semibold text-xs rounded-xl shadow-md">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {userOrders.map(order => (
            <div key={order.id} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-bold text-sky-600">{order.orderNumber}</span>
                  <p className="text-[11px] text-slate-400">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                    order.status === 'Cancelled' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' :
                    'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                  }`}>
                    {order.status}
                  </span>
                  <Link
                    to={`/orders/${order.id}`}
                    className="flex items-center gap-1 text-xs font-semibold text-sky-600 hover:underline"
                  >
                    <span>View Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex -space-x-3 overflow-hidden">
                  {order.items.map((item, idx) => (
                    <img key={idx} src={item.image} alt="" className="w-12 h-12 object-cover rounded-xl border-2 border-white dark:border-slate-900" />
                  ))}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                    {order.items.map(i => `${i.quantity}x ${i.productName}`).join(', ')}
                  </p>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Total: ₹{order.total.toLocaleString('en-IN')} ({order.paymentMethod})</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
