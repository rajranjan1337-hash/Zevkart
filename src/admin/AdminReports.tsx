import React from 'react';
import { useStore } from '../context/StoreContext';
import { BarChart3, Download } from 'lucide-react';

export const AdminReports: React.FC = () => {
  const { orders, showToast } = useStore();

  const totalRevenue = orders.filter(o => o.status !== 'Cancelled').reduce((acc, o) => acc + o.total, 0);

  const handleExportReport = () => {
    const csvContent = "data:text/csv;charset=utf-8,"
      + ["OrderNumber,CustomerName,Total,PaymentMethod,Status,Date"].join(",") + "\n"
      + orders.map(o => [o.orderNumber, `"${o.customerName}"`, o.total, o.paymentMethod, o.status, o.createdAt].join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "zevkart_sales_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Sales report exported to CSV successfully!', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Sales Reports & Financial Summary</h1>
          <p className="text-xs text-slate-500">Analyze revenue reports and export CSV analytics.</p>
        </div>
        <button
          onClick={handleExportReport}
          className="flex items-center gap-2 px-4 py-2.5 bg-sky-600 text-white font-bold text-xs rounded-xl shadow-md"
        >
          <Download className="w-4 h-4" />
          <span>Export Full Sales CSV</span>
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Summary Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
            <p className="text-xs text-slate-400">Total Valid Revenue</p>
            <h3 className="text-2xl font-extrabold text-sky-600 mt-1">₹{totalRevenue.toLocaleString('en-IN')}</h3>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
            <p className="text-xs text-slate-400">Total Completed Orders</p>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{orders.filter(o => o.status === 'Delivered').length}</h3>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
            <p className="text-xs text-slate-400">Cancelled / Refunded</p>
            <h3 className="text-2xl font-extrabold text-rose-600 mt-1">{orders.filter(o => o.status === 'Cancelled').length}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};
