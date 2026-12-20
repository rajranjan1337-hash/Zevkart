import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  TrendingUp, ShoppingBag, Clock, Users, AlertTriangle, RotateCcw, DollarSign
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';

export const AdminDashboard: React.FC = () => {
  const { products, orders, users, transactions } = useStore();

  const totalRevenue = orders.filter(o => o.status !== 'Cancelled').reduce((acc, o) => acc + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'Placed' || o.status === 'Confirmed').length;
  const totalCustomers = users.filter(u => u.role === 'customer').length;
  const lowStockCount = products.filter(p => p.stock < 15).length;
  const returnRequests = orders.filter(o => o.status === 'Return Requested').length;

  const salesData = [
    { day: 'Mon', revenue: 42000 },
    { day: 'Tue', revenue: 68000 },
    { day: 'Wed', revenue: 55000 },
    { day: 'Thu', revenue: 89000 },
    { day: 'Fri', revenue: 112000 },
    { day: 'Sat', revenue: 145000 },
    { day: 'Sun', revenue: 130000 },
  ];

  const categoryRevenue = [
    { name: 'Smartphones', value: 450000 },
    { name: 'Electronics', value: 210000 },
    { name: 'Fashion', value: 95000 },
    { name: 'Home & Kitchen', value: 120000 },
    { name: 'Groceries', value: 45000 },
  ];

  const COLORS = ['#0288D1', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-xs text-slate-500">Overview of store revenue, orders, and inventory metrics.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/50 text-sky-600 flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
          <p className="text-xs text-slate-400">Total Revenue</p>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">₹{totalRevenue.toLocaleString('en-IN')}</h3>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <p className="text-xs text-slate-400">Total Orders</p>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{orders.length}</h3>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <p className="text-xs text-slate-400">Pending Orders</p>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{pendingOrders}</h3>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <p className="text-xs text-slate-400">Total Customers</p>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{totalCustomers}</h3>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <p className="text-xs text-slate-400">Low Stock Alert</p>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{lowStockCount}</h3>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 flex items-center justify-center">
            <RotateCcw className="w-5 h-5" />
          </div>
          <p className="text-xs text-slate-400">Return Requests</p>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{returnRequests}</h3>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sales Trend Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Sales Revenue (Last 7 Days)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#0288D1" fill="#0288D1" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Revenue Pie */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Revenue by Category</h3>
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryRevenue}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryRevenue.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Recent Orders Table */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400">
                <th className="pb-3 font-semibold">Order ID</th>
                <th className="pb-3 font-semibold">Customer</th>
                <th className="pb-3 font-semibold">Amount</th>
                <th className="pb-3 font-semibold">Payment</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {orders.slice(0, 5).map(o => (
                <tr key={o.id} className="text-slate-700 dark:text-slate-300">
                  <td className="py-3 font-bold text-sky-600">{o.orderNumber}</td>
                  <td className="py-3 font-medium">{o.customerName}</td>
                  <td className="py-3 font-bold">₹{o.total.toLocaleString('en-IN')}</td>
                  <td className="py-3">{o.paymentMethod} ({o.paymentStatus})</td>
                  <td className="py-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                      {o.status}
                    </span>
                  </td>
                  <td className="py-3 text-slate-400">{new Date(o.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
