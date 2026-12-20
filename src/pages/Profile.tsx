import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { User, MapPin, Phone, Mail, Plus, Trash2, Shield } from 'lucide-react';

export const Profile: React.FC = () => {
  const { currentUser, updateProfile, addAddress, deleteAddress } = useStore();

  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');

  // New address state
  const [showNewAddr, setShowNewAddr] = useState(false);
  const [fullName, setFullName] = useState('');
  const [addrPhone, setAddrPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');

  if (!currentUser) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Please sign in to view your profile.</h2>
      </div>
    );
  }

  const handleUpdateUser = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, phone });
  };

  const handleAddAddrSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({
      fullName,
      phone: addrPhone,
      street,
      city,
      state: state || 'Karnataka',
      pincode,
      isDefault: currentUser.addresses.length === 0
    });
    setShowNewAddr(false);
    setFullName('');
    setAddrPhone('');
    setStreet('');
    setCity('');
    setState('');
    setPincode('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">My Account Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Personal Details */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-sky-600 text-white rounded-2xl flex items-center justify-center font-bold text-xl">
              {currentUser.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">{currentUser.name}</h3>
              <p className="text-xs text-slate-400 capitalize">{currentUser.role}</p>
            </div>
          </div>

          <form onSubmit={handleUpdateUser} className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Email (Cannot change)</label>
              <input
                type="email"
                disabled
                value={currentUser.email}
                className="w-full px-4 py-2 text-xs bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-400 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full px-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <button type="submit" className="w-full py-2 bg-sky-600 text-white font-semibold text-xs rounded-xl shadow-md">
              Update Profile
            </button>
          </form>
        </div>

        {/* Saved Addresses */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-sky-600" />
              <span>Saved Delivery Addresses</span>
            </h3>
            <button
              onClick={() => setShowNewAddr(!showNewAddr)}
              className="flex items-center gap-1 text-xs font-semibold text-sky-600 hover:underline"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Address</span>
            </button>
          </div>

          {showNewAddr && (
            <form onSubmit={handleAddAddrSubmit} className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">New Address Details</h4>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" required placeholder="Full Name" value={fullName} onChange={e => setFullName(e.target.value)} className="px-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
                <input type="tel" required placeholder="Phone Number" value={addrPhone} onChange={e => setAddrPhone(e.target.value)} className="px-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
              </div>
              <input type="text" required placeholder="Street Address" value={street} onChange={e => setStreet(e.target.value)} className="w-full px-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
              <div className="grid grid-cols-3 gap-4">
                <input type="text" required placeholder="City" value={city} onChange={e => setCity(e.target.value)} className="px-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
                <input type="text" required placeholder="State" value={state} onChange={e => setState(e.target.value)} className="px-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
                <input type="text" required maxLength={6} placeholder="Pincode" value={pincode} onChange={e => setPincode(e.target.value)} className="px-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="px-6 py-2 bg-sky-600 text-white font-semibold text-xs rounded-xl">Save</button>
                <button type="button" onClick={() => setShowNewAddr(false)} className="px-4 py-2 bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancel</button>
              </div>
            </form>
          )}

          <div className="space-y-4">
            {currentUser.addresses.length === 0 ? (
              <p className="text-xs text-slate-400">No saved addresses yet.</p>
            ) : (
              currentUser.addresses.map(addr => (
                <div key={addr.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-start justify-between gap-4">
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-slate-900 dark:text-white">{addr.fullName}</p>
                      {addr.isDefault && <span className="bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 px-2 py-0.5 rounded text-[10px] font-bold">Default</span>}
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">{addr.street}, {addr.city}, {addr.state} - <strong className="text-slate-900 dark:text-white">{addr.pincode}</strong></p>
                    <p className="text-slate-400">Phone: {addr.phone}</p>
                  </div>
                  <button
                    onClick={() => deleteAddress(addr.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
