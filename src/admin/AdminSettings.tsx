import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Settings, Check, Image as ImageIcon } from 'lucide-react';
import { ImageUploadPicker } from '../components/ImageUploadPicker';

export const AdminSettings: React.FC = () => {
  const { settings, updateSettings } = useStore();

  const [storeName, setStoreName] = useState(settings.storeName);
  const [supportEmail, setSupportEmail] = useState(settings.supportEmail);
  const [supportPhone, setSupportPhone] = useState(settings.supportPhone);
  const [logoUrl, setLogoUrl] = useState(settings.logoUrl || '');
  const [freeDeliveryThreshold, setFreeDeliveryThreshold] = useState(settings.freeDeliveryThreshold);
  const [standardDeliveryCharge, setStandardDeliveryCharge] = useState(settings.standardDeliveryCharge);
  const [codFee, setCodFee] = useState(settings.codFee);
  const [gstPercentage, setGstPercentage] = useState(settings.gstPercentage);
  const [adminUpiId, setAdminUpiId] = useState(settings.adminUpiId);
  const [adminMerchantName, setAdminMerchantName] = useState(settings.adminMerchantName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      storeName,
      supportEmail,
      supportPhone,
      logoUrl,
      freeDeliveryThreshold,
      standardDeliveryCharge,
      codFee,
      gstPercentage,
      adminUpiId,
      adminMerchantName
    });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Store Settings & Branding</h1>
        <p className="text-xs text-slate-500">Upload store logo file from device or URL, configure delivery charges, GST, and admin UPI merchant details.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 text-xs">
        
        {/* Branding section */}
        <div className="space-y-4 pb-6 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-sky-500" />
            Store Logo & Branding
          </h3>
          <div className="space-y-4">
            <ImageUploadPicker
              value={logoUrl}
              onChange={setLogoUrl}
              label="Store Logo (Upload File or URL)"
              placeholder="Upload from device file or paste image URL"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-semibold mb-1">Store Name</label>
            <input type="text" value={storeName} onChange={e => setStoreName(e.target.value)} className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Support Email</label>
            <input type="email" value={supportEmail} onChange={e => setSupportEmail(e.target.value)} className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Support Phone</label>
            <input type="text" value={supportPhone} onChange={e => setSupportPhone(e.target.value)} className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Free Delivery Threshold (₹)</label>
            <input type="number" value={freeDeliveryThreshold} onChange={e => setFreeDeliveryThreshold(Number(e.target.value))} className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Standard Delivery Charge (₹)</label>
            <input type="number" value={standardDeliveryCharge} onChange={e => setStandardDeliveryCharge(Number(e.target.value))} className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl" />
          </div>
          <div>
            <label className="block font-semibold mb-1">COD Fee (₹)</label>
            <input type="number" value={codFee} onChange={e => setCodFee(Number(e.target.value))} className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl" />
          </div>
          <div>
            <label className="block font-semibold mb-1">GST Percentage (%)</label>
            <input type="number" value={gstPercentage} onChange={e => setGstPercentage(Number(e.target.value))} className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Admin UPI ID (for QR generation)</label>
            <input type="text" value={adminUpiId} onChange={e => setAdminUpiId(e.target.value)} className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl" />
          </div>
        </div>

        <div>
          <label className="block font-semibold mb-1">Merchant Name (displayed on UPI QR)</label>
          <input type="text" value={adminMerchantName} onChange={e => setAdminMerchantName(e.target.value)} className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl" />
        </div>

        <button type="submit" className="px-8 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-lg transition-colors flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>Save Store Settings & Branding</span>
        </button>
      </form>
    </div>
  );
};
