import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';

export const Cart: React.FC = () => {
  const { cart, updateCartQty, removeFromCart, appliedCoupon, applyCoupon, removeCoupon, settings } = useStore();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percentage') {
      discount = (subtotal * appliedCoupon.value) / 100;
    } else {
      discount = appliedCoupon.value;
    }
  }

  const deliveryCharge = subtotal === 0 ? 0 : subtotal >= settings.freeDeliveryThreshold ? 0 : settings.standardDeliveryCharge;
  const gst = Math.round(((subtotal - discount) * settings.gstPercentage) / 100);
  const total = Math.max(0, subtotal - discount + deliveryCharge + gst);

  const amountNeededForFreeDelivery = Math.max(0, settings.freeDeliveryThreshold - subtotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    applyCoupon(couponInput);
    setCouponInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-sky-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-sky-600 shadow-inner">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Your Cart is Empty</h2>
          <p className="text-xs text-slate-500">Explore our wide range of products and add your favorite items to cart.</p>
        </div>
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs rounded-2xl shadow-lg transition-colors"
          >
            <span>Start Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Shopping Cart ({cart.length})</h1>

      {/* Free delivery progress bar */}
      {subtotal < settings.freeDeliveryThreshold && (
        <div className="bg-sky-50 dark:bg-sky-950/40 p-4 rounded-2xl border border-sky-200 dark:border-sky-800 text-xs font-semibold text-sky-800 dark:text-sky-300 flex items-center justify-between">
          <span>Add items worth <strong className="text-sky-600">₹{amountNeededForFreeDelivery.toLocaleString('en-IN')}</strong> more to unlock <strong className="underline">FREE DELIVERY</strong>!</span>
          <span className="bg-sky-600 text-white px-2.5 py-1 rounded-md">{Math.round((subtotal / settings.freeDeliveryThreshold) * 100)}%</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Cart Items list */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item, idx) => (
            <div key={`${item.product.id}-${item.variantId || idx}`} className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4 shadow-xs">
              <img src={item.product.images[0]} alt={item.product.name} className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl shrink-0 bg-slate-100" />
              <div className="flex-1 min-w-0 space-y-1">
                <p className="text-[11px] font-semibold text-sky-600 uppercase">{item.product.brand}</p>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">{item.product.name}</h3>
                {item.variantName && <p className="text-xs text-slate-400">Variant: {item.variantName}</p>}
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-base font-bold text-slate-900 dark:text-white">₹{item.price.toLocaleString('en-IN')}</span>
                  {item.mrp > item.price && <span className="text-xs text-slate-400 line-through">₹{item.mrp.toLocaleString('en-IN')}</span>}
                </div>
              </div>

              <div className="flex flex-col items-end gap-3">
                <button
                  onClick={() => removeFromCart(item.product.id, item.variantId)}
                  className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-800">
                  <button
                    onClick={() => updateCartQty(item.product.id, item.variantId, item.quantity - 1)}
                    className="px-2.5 py-1 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-slate-700"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 text-xs font-bold text-slate-900 dark:text-white">{item.quantity}</span>
                  <button
                    onClick={() => updateCartQty(item.product.id, item.variantId, item.quantity + 1)}
                    className="px-2.5 py-1 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-slate-700"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Price Breakdown & Coupon */}
        <div className="space-y-6">
          
          {/* Coupon Box */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Tag className="w-4 h-4 text-sky-600" />
              <span>Apply Coupon</span>
            </h3>

            {appliedCoupon ? (
              <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300">
                <span>Coupon <strong>{appliedCoupon.code}</strong> applied!</span>
                <button onClick={removeCoupon} className="font-bold text-rose-600 hover:underline">Remove</button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value)}
                  placeholder="e.g. WELCOME10"
                  className="flex-1 px-4 py-2 text-xs uppercase bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                />
                <button type="submit" className="px-4 py-2 bg-sky-600 text-white text-xs font-semibold rounded-xl hover:bg-sky-700">
                  Apply
                </button>
              </form>
            )}
            <div className="text-[11px] text-slate-400">
              Try code: <span className="font-mono text-sky-600 font-bold">WELCOME10</span> or <span className="font-mono text-sky-600 font-bold">SAVE200</span>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Price Details
            </h3>

            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Bag Subtotal</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Coupon Discount</span>
                  <span className="font-bold">-₹{Math.round(discount).toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery Charges</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {deliveryCharge === 0 ? <strong className="text-emerald-600 uppercase">FREE</strong> : `₹${deliveryCharge}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated GST ({settings.gstPercentage}%)</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{gst.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-between text-base font-extrabold text-slate-900 dark:text-white">
              <span>Total Amount</span>
              <span className="text-sky-600">₹{total.toLocaleString('en-IN')}</span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2 text-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
