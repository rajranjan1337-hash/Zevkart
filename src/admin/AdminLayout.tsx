import React, { useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import {
  LayoutDashboard, Package, Grid, ShoppingBag, CreditCard, Users,
  Star, Tag, Image as ImageIcon, Database, Settings, BarChart3, FileText, LogOut, ArrowLeft, RefreshCcw, ShieldAlert, Lock, Mail
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { currentUser, login, logout, resetDemoData } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [emailInput, setEmailInput] = useState('');
  const [passInput, setPassInput] = useState('');

  const isAdmin = currentUser && currentUser.email.toLowerCase() === 'rajranjan1337@gmail.com';

  const handleAdminAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = login(emailInput, passInput);
    if (ok && emailInput.toLowerCase() === 'rajranjan1337@gmail.com') {
      navigate('/admin');
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-rose-500/20 text-rose-500 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold text-white">Strict Admin Security</h2>
            <p className="text-xs text-slate-400">
              Only the authorized administrator can access the Zevkart Advanced Admin Panel. Please authenticate with your credentials.
            </p>
          </div>

          <form onSubmit={handleAdminAuthSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Admin Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={e => setEmailInput(e.target.value)}
                  placeholder="Enter admin email"
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-800 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Admin Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  required
                  value={passInput}
                  onChange={e => setPassInput(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-800 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-lg transition-colors"
            >
              Authenticate & Enter Admin Panel
            </button>
          </form>

          <div className="pt-2 border-t border-slate-800">
            <button
              onClick={() => navigate('/')}
              className="w-full py-2 text-slate-400 hover:text-white text-xs font-semibold"
            >
              Return to Storefront
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Products', path: '/admin/products', icon: Package },
    { label: 'Categories & Brands', path: '/admin/categories', icon: Grid },
    { label: 'Orders', path: '/admin/orders', icon: ShoppingBag },
    { label: 'Payments', path: '/admin/payments', icon: CreditCard },
    { label: 'Customers', path: '/admin/customers', icon: Users },
    { label: 'Reviews', path: '/admin/reviews', icon: Star },
    { label: 'Coupons & Offers', path: '/admin/coupons', icon: Tag },
    { label: 'Banners & CMS', path: '/admin/banners', icon: ImageIcon },
    { label: 'Inventory', path: '/admin/inventory', icon: Database },
    { label: 'Settings', path: '/admin/settings', icon: Settings },
    { label: 'Reports', path: '/admin/reports', icon: BarChart3 },
    { label: 'Activity Log', path: '/admin/logs', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col md:flex-row">
      
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-col justify-between shrink-0">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <Link to="/admin" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sky-500 rounded-xl flex items-center justify-center font-bold text-lg">
                R
              </div>
              <span className="text-lg font-bold tracking-tight">Raj Ranjan Admin</span>
            </Link>
          </div>

          <div className="space-y-1 overflow-y-auto max-h-[calc(100vh-220px)] no-scrollbar">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    isActive ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="p-6 border-t border-slate-800 space-y-3">
          <button
            onClick={resetDemoData}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 transition-colors"
          >
            <RefreshCcw className="w-4 h-4" />
            <span>Reset Demo Data</span>
          </button>
          <Link
            to="/"
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-x-hidden">
        <Outlet />
      </main>

    </div>
  );
};
