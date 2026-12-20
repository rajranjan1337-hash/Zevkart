import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Address } from '../types';
import { ShieldCheck, Check, CreditCard, Smartphone, Building, Wallet, Truck, Plus } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, currentUser, addAddress, placeOrder, settings, showToast } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart', { replace: true });
    }
  }, [cart, navigate]);

  const [step, setStep] = useState<number>(1); // 1: Address, 2: Summary, 3: Payment

  // Address selection state
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    currentUser?.addresses.find(a => a.isDefault)?.id || currentUser?.addresses[0]?.id || ''
  );
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [newFullName, setNewFullName] = useState(currentUser?.name || '');
  const [newPhone, setNewPhone] = useState(currentUser?.phone || '');
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newPincode, setNewPincode] = useState('');

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'NetBanking' | 'COD' | 'Wallet'>('UPI');
  const [upiId, setUpiId] = useState('');
  const [utrNumber, setUtrNumber] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  if (cart.length === 0) {
    return null;
  }

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryCharge = subtotal >= settings.freeDeliveryThreshold ? 0 : settings.standardDeliveryCharge;
  const codFee = paymentMethod === 'COD' ? settings.codFee : 0;
  const gst = Math.round((subtotal * settings.gstPercentage) / 100);
  const total = subtotal + deliveryCharge + codFee + gst;

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName || !newPhone || !newStreet || !newCity || !newPincode) {
      showToast('Please fill out all address fields.', 'error');
      return;
    }
    addAddress({
      fullName: newFullName,
      phone: newPhone,
      street: newStreet,
      city: newCity,
      state: newState || 'Karnataka',
      pincode: newPincode,
      isDefault: currentUser?.addresses.length === 0
    });
    setShowNewAddressForm(false);
    showToast('Address added successfully!', 'success');
  };

  const handleFinalCheckout = () => {
    const address = currentUser?.addresses.find(a => a.id === selectedAddressId);
    if (!address) {
      showToast('Please select a delivery address.', 'error');
      return;
    }

    if (paymentMethod === 'UPI' && (!upiId || !utrNumber)) {
      showToast('Please enter your UPI ID and UTR transaction number.', 'error');
      return;
    }

    const newOrder = placeOrder({
      shippingAddress: address,
      paymentMethod,
      upiDetails: paymentMethod === 'UPI' ? { upiId, utrNumber, verified: true } : undefined,
      cardDetails: paymentMethod === 'Card' ? { last4: cardNumber.slice(-4) || '4242', brand: 'Visa' } : undefined
    });

    navigate(`/order-success/${newOrder.id}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Steps indicator */}
      <div className="flex items-center justify-center gap-4">
        <div className={`flex items-center gap-2 text-xs font-bold ${step >= 1 ? 'text-sky-600' : 'text-slate-400'}`}>
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-white ${step >= 1 ? 'bg-sky-600' : 'bg-slate-300'}`}>1</span>
          <span>Delivery Address</span>
        </div>
        <div className="w-12 h-0.5 bg-slate-200 dark:bg-slate-700" />
        <div className={`flex items-center gap-2 text-xs font-bold ${step >= 2 ? 'text-sky-600' : 'text-slate-400'}`}>
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-white ${step >= 2 ? 'bg-sky-600' : 'bg-slate-300'}`}>2</span>
          <span>Order Summary</span>
        </div>
        <div className="w-12 h-0.5 bg-slate-200 dark:bg-slate-700" />
        <div className={`flex items-center gap-2 text-xs font-bold ${step >= 3 ? 'text-sky-600' : 'text-slate-400'}`}>
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-white ${step >= 3 ? 'bg-sky-600' : 'bg-slate-300'}`}>3</span>
          <span>Secure Payment</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Step Content */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Step 1: Address */}
          {step === 1 && (
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Select Delivery Address</h3>

              {currentUser && currentUser.addresses.length > 0 ? (
                <div className="space-y-4">
                  {currentUser.addresses.map(addr => (
                    <label
                      key={addr.id}
                      className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                        selectedAddressId === addr.id ? 'border-sky-600 bg-sky-50/50 dark:bg-sky-950/20 shadow-xs' : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddressId === addr.id}
                        onChange={() => setSelectedAddressId(addr.id)}
                        className="mt-1 text-sky-600 focus:ring-sky-500"
                      />
                      <div className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-slate-900 dark:text-white text-sm">{addr.fullName}</p>
                          {addr.isDefault && <span className="bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 px-2 py-0.5 rounded text-[10px] font-bold">Default</span>}
                        </div>
                        <p>{addr.street}, {addr.city}, {addr.state} - <strong className="text-slate-900 dark:text-white">{addr.pincode}</strong></p>
                        <p className="text-slate-500">Phone: {addr.phone}</p>
                      </div>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500">No saved addresses found. Please add a new address below.</p>
              )}

              {!showNewAddressForm ? (
                <button
                  onClick={() => setShowNewAddressForm(true)}
                  className="flex items-center gap-2 text-xs font-semibold text-sky-600 hover:underline"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Address</span>
                </button>
              ) : (
                <form onSubmit={handleCreateAddress} className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Add New Address</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={newFullName}
                      onChange={e => setNewFullName(e.target.value)}
                      className="px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={newPhone}
                      onChange={e => setNewPhone(e.target.value)}
                      className="px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Street Address, Apartment / Suite"
                    value={newStreet}
                    onChange={e => setNewStreet(e.target.value)}
                    className="w-full px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                  <div className="grid grid-cols-3 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="City"
                      value={newCity}
                      onChange={e => setNewCity(e.target.value)}
                      className="px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                    />
                    <input
                      type="text"
                      required
                      placeholder="State"
                      value={newState}
                      onChange={e => setNewState(e.target.value)}
                      className="px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Pincode"
                      maxLength={6}
                      value={newPincode}
                      onChange={e => setNewPincode(e.target.value)}
                      className="px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button type="submit" className="px-6 py-2 bg-sky-600 text-white font-semibold text-xs rounded-xl shadow-md">
                      Save Address
                    </button>
                    <button type="button" onClick={() => setShowNewAddressForm(false)} className="px-4 py-2 bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <button
                onClick={() => {
                  if (!selectedAddressId) {
                    showToast('Please select an address.', 'error');
                    return;
                  }
                  setStep(2);
                }}
                className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-lg transition-colors"
              >
                Deliver to this Address
              </button>
            </div>
          )}

          {/* Step 2: Summary */}
          {step === 2 && (
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Order Items Summary</h3>
              <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                    <img src={item.product.images[0]} alt="" className="w-14 h-14 object-cover rounded-xl" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{item.product.name}</p>
                      <p className="text-[11px] text-slate-400">Qty: {item.quantity} · ₹{item.price} each</p>
                    </div>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-lg transition-colors"
                >
                  Proceed to Payment
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Choose Payment Method</h3>

              <div className="space-y-3">
                
                {/* UPI Option */}
                <label className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${paymentMethod === 'UPI' ? 'border-sky-600 bg-sky-50/50 dark:bg-sky-950/20' : 'border-slate-200 dark:border-slate-700'}`}>
                  <input type="radio" name="payment" checked={paymentMethod === 'UPI'} onChange={() => setPaymentMethod('UPI')} className="mt-1 text-sky-600" />
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-sky-600" />
                      <span className="text-sm font-bold text-slate-900 dark:text-white">UPI (Google Pay, PhonePe, Paytm, BHIM)</span>
                    </div>
                    {paymentMethod === 'UPI' && (
                      <div className="space-y-4 pt-2">
                        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center text-center space-y-2">
                          <p className="text-xs text-slate-500">Scan QR to pay <strong className="text-slate-900 dark:text-white">₹{total.toLocaleString('en-IN')}</strong> to <span className="text-sky-600 font-bold">{settings.adminUpiId}</span></p>
                          <div className="w-36 h-36 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center p-2">
                            {/* Simulated dynamic UPI QR code */}
                            <div className="w-full h-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-mono text-[9px] flex items-center justify-center p-1 text-center font-bold">
                              UPI://PAY?PA={settings.adminUpiId}&AM={total}&CU=INR
                            </div>
                          </div>
                          <p className="text-[10px] text-slate-400">Merchant: {settings.adminMerchantName}</p>
                        </div>
                        <div className="space-y-2">
                          <input
                            type="text"
                            placeholder="Enter your UPI ID (e.g. rahul@okaxis)"
                            value={upiId}
                            onChange={e => setUpiId(e.target.value)}
                            className="w-full px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                          />
                          <input
                            type="text"
                            placeholder="Enter UTR / Transaction ID (after payment)"
                            value={utrNumber}
                            onChange={e => setUtrNumber(e.target.value)}
                            className="w-full px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </label>

                {/* Credit / Debit Card */}
                <label className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${paymentMethod === 'Card' ? 'border-sky-600 bg-sky-50/50 dark:bg-sky-950/20' : 'border-slate-200 dark:border-slate-700'}`}>
                  <input type="radio" name="payment" checked={paymentMethod === 'Card'} onChange={() => setPaymentMethod('Card')} className="mt-1 text-sky-600" />
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-sky-600" />
                      <span className="text-sm font-bold text-slate-900 dark:text-white">Credit / Debit Card</span>
                    </div>
                    {paymentMethod === 'Card' && (
                      <div className="space-y-3 pt-2">
                        <input
                          type="text"
                          placeholder="Card Number (4242 4242...)"
                          value={cardNumber}
                          onChange={e => setCardNumber(e.target.value)}
                          className="w-full px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="MM / YY"
                            value={cardExpiry}
                            onChange={e => setCardExpiry(e.target.value)}
                            className="px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                          />
                          <input
                            type="password"
                            maxLength={3}
                            placeholder="CVV"
                            value={cardCvv}
                            onChange={e => setCardCvv(e.target.value)}
                            className="px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </label>

                {/* Net Banking */}
                <label className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${paymentMethod === 'NetBanking' ? 'border-sky-600 bg-sky-50/50 dark:bg-sky-950/20' : 'border-slate-200 dark:border-slate-700'}`}>
                  <input type="radio" name="payment" checked={paymentMethod === 'NetBanking'} onChange={() => setPaymentMethod('NetBanking')} className="mt-1 text-sky-600" />
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-sky-600" />
                      <span className="text-sm font-bold text-slate-900 dark:text-white">Net Banking</span>
                    </div>
                    {paymentMethod === 'NetBanking' && (
                      <select
                        value={selectedBank}
                        onChange={e => setSelectedBank(e.target.value)}
                        className="w-full px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                      >
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>State Bank of India (SBI)</option>
                        <option>Axis Bank</option>
                        <option>Kotak Mahindra Bank</option>
                      </select>
                    )}
                  </div>
                </label>

                {/* Cash on Delivery */}
                <label className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${paymentMethod === 'COD' ? 'border-sky-600 bg-sky-50/50 dark:bg-sky-950/20' : 'border-slate-200 dark:border-slate-700'}`}>
                  <input type="radio" name="payment" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} className="mt-1 text-sky-600" />
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-sky-600" />
                    <div>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">Cash on Delivery (COD)</span>
                      <p className="text-[11px] text-slate-400">Extra COD fee of ₹{settings.codFee} applicable.</p>
                    </div>
                  </div>
                </label>

              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
                >
                  Back
                </button>
                <button
                  onClick={handleFinalCheckout}
                  className="flex-1 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>Place Order (₹{total.toLocaleString('en-IN')})</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Right: Order Total Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Order Summary
            </h3>
            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {deliveryCharge === 0 ? <strong className="text-emerald-600">FREE</strong> : `₹${deliveryCharge}`}
                </span>
              </div>
              {codFee > 0 && (
                <div className="flex justify-between">
                  <span>COD Fee</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹{codFee}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>GST ({settings.gstPercentage}%)</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{gst.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-between text-base font-extrabold text-slate-900 dark:text-white">
              <span>Grand Total</span>
              <span className="text-sky-600">₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
