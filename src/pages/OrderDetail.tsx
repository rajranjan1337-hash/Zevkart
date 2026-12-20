import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Package, Truck, CheckCircle, ArrowLeft, Printer, AlertTriangle } from 'lucide-react';
import { OrderStatus } from '../types';

const statuses: OrderStatus[] = ['Placed', 'Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

export const OrderDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { orders, cancelOrder, requestReturn } = useStore();
  const [returnReason, setReturnReason] = useState('');
  const [showReturnModal, setShowReturnModal] = useState(false);

  const order = orders.find(o => o.id === id);

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Order not found</h2>
        <button onClick={() => navigate('/orders')} className="px-6 py-2 bg-sky-600 text-white rounded-xl text-xs font-semibold">
          Back to Orders
        </button>
      </div>
    );
  }

  const currentStatusIndex = statuses.indexOf(order.status as OrderStatus);

  const handlePrintInvoice = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top back & action */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/orders')}
          className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Orders</span>
        </button>
        <button
          onClick={handlePrintInvoice}
          className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl hover:bg-slate-200"
        >
          <Printer className="w-4 h-4" />
          <span>Print Invoice</span>
        </button>
      </div>

      {/* Header card */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">{order.orderNumber}</h1>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                order.status === 'Cancelled' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' :
                'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
              }`}>
                {order.status}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Placed on {new Date(order.createdAt).toLocaleString()}</p>
          </div>

          <div className="flex gap-2">
            {order.status === 'Placed' && (
              <button
                onClick={() => cancelOrder(order.id)}
                className="px-4 py-2 bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-bold rounded-xl transition-colors"
              >
                Cancel Order
              </button>
            )}
            {order.status === 'Delivered' && (
              <button
                onClick={() => setShowReturnModal(true)}
                className="px-4 py-2 bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-bold rounded-xl transition-colors"
              >
                Request Return / Refund
              </button>
            )}
          </div>
        </div>

        {/* Status Timeline */}
        {order.status !== 'Cancelled' && order.status !== 'Return Requested' && order.status !== 'Returned' && (
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Order Status Timeline</h4>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
              {statuses.map((st, idx) => {
                const isPassed = currentStatusIndex >= idx;
                return (
                  <div key={st} className={`p-3 rounded-2xl border text-center space-y-1 ${isPassed ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/30 text-sky-800 dark:text-sky-300 font-bold' : 'border-slate-200 dark:border-slate-800 text-slate-400'}`}>
                    <div className="w-6 h-6 rounded-full mx-auto flex items-center justify-center text-xs">
                      {isPassed ? <CheckCircle className="w-4 h-4 text-sky-600 fill-sky-100" /> : <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />}
                    </div>
                    <span className="text-[11px] block">{st}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tracking info */}
        {order.trackingId && (
          <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl text-xs space-y-1">
            <p className="font-bold text-slate-900 dark:text-white">Courier: {order.courierName || 'Express Courier'}</p>
            <p className="text-slate-500">Tracking Number: <span className="font-mono text-sky-600 font-bold">{order.trackingId}</span></p>
          </div>
        )}

        {/* Items List */}
        <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-6">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Ordered Items</h4>
          <div className="space-y-3">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40">
                <img src={item.image} alt="" className="w-14 h-14 object-cover rounded-xl" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{item.productName}</p>
                  <p className="text-[11px] text-slate-400">Qty: {item.quantity} · ₹{item.price} each</p>
                </div>
                <span className="text-sm font-bold text-slate-900 dark:text-white">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping & Payment summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 dark:border-slate-800 pt-6 text-xs">
          <div className="space-y-2">
            <h4 className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Shipping Address</h4>
            <p className="font-semibold text-slate-900 dark:text-white">{order.shippingAddress.fullName}</p>
            <p className="text-slate-600 dark:text-slate-400">{order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
            <p className="text-slate-500">Phone: {order.shippingAddress.phone}</p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Payment & Total</h4>
            <p className="text-slate-600 dark:text-slate-400">Method: <strong className="text-slate-900 dark:text-white">{order.paymentMethod}</strong> ({order.paymentStatus})</p>
            <p className="text-slate-600 dark:text-slate-400">Grand Total: <strong className="text-sky-600 text-sm font-extrabold">₹{order.total.toLocaleString('en-IN')}</strong></p>
          </div>
        </div>
      </div>

      {/* Return modal */}
      {showReturnModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl max-w-md w-full space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Request Return / Refund</h3>
            <textarea
              rows={3}
              value={returnReason}
              onChange={e => setReturnReason(e.target.value)}
              placeholder="Reason for return (e.g. Defective item, wrong size)..."
              className="w-full p-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
            />
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (!returnReason) return;
                  requestReturn(order.id, returnReason);
                  setShowReturnModal(false);
                }}
                className="px-6 py-2 bg-sky-600 text-white font-semibold text-xs rounded-xl"
              >
                Submit Return
              </button>
              <button onClick={() => setShowReturnModal(false)} className="px-4 py-2 bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
