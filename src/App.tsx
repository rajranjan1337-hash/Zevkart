import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import { ToastContainer } from './components/Toast';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { CategoryBar } from './components/CategoryBar';
import { Footer } from './components/Footer';

// Customer Pages
import { Home } from './pages/Home';
import { ProductList } from './pages/ProductList';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';
import { Orders } from './pages/Orders';
import { OrderDetail } from './pages/OrderDetail';
import { Wishlist } from './pages/Wishlist';
import { Profile } from './pages/Profile';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsConditions } from './pages/TermsConditions';
import { ReturnPolicy } from './pages/ReturnPolicy';
import { ContactUs } from './pages/ContactUs';

// Admin Panel
import { AdminLayout } from './admin/AdminLayout';
import { AdminDashboard } from './admin/AdminDashboard';
import { AdminProducts } from './admin/AdminProducts';
import { AdminCategories } from './admin/AdminCategories';
import { AdminOrders } from './admin/AdminOrders';
import { AdminPayments } from './admin/AdminPayments';
import { AdminCustomers } from './admin/AdminCustomers';
import { AdminReviews } from './admin/AdminReviews';
import { AdminCoupons } from './admin/AdminCoupons';
import { AdminBanners } from './admin/AdminBanners';
import { AdminInventory } from './admin/AdminInventory';
import { AdminSettings } from './admin/AdminSettings';
import { AdminReports } from './admin/AdminReports';
import { AdminActivityLog } from './admin/AdminActivityLog';

const StorefrontLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <AnnouncementBar />
      <Navbar />
      <CategoryBar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};

const AppContent: React.FC = () => {
  const { darkMode } = useStore();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        {/* Customer Routes */}
        <Route path="/" element={<StorefrontLayout><Home /></StorefrontLayout>} />
        <Route path="/category/:slug" element={<StorefrontLayout><ProductList /></StorefrontLayout>} />
        <Route path="/search" element={<StorefrontLayout><ProductList /></StorefrontLayout>} />
        <Route path="/product/:id" element={<StorefrontLayout><ProductDetail /></StorefrontLayout>} />
        <Route path="/cart" element={<StorefrontLayout><Cart /></StorefrontLayout>} />
        <Route path="/checkout" element={<StorefrontLayout><Checkout /></StorefrontLayout>} />
        <Route path="/order-success/:id" element={<StorefrontLayout><OrderSuccess /></StorefrontLayout>} />
        <Route path="/orders" element={<StorefrontLayout><Orders /></StorefrontLayout>} />
        <Route path="/orders/:id" element={<StorefrontLayout><OrderDetail /></StorefrontLayout>} />
        <Route path="/wishlist" element={<StorefrontLayout><Wishlist /></StorefrontLayout>} />
        <Route path="/profile" element={<StorefrontLayout><Profile /></StorefrontLayout>} />
        <Route path="/login" element={<StorefrontLayout><Login /></StorefrontLayout>} />
        <Route path="/signup" element={<StorefrontLayout><Signup /></StorefrontLayout>} />
        
        <Route path="/privacy" element={<StorefrontLayout><PrivacyPolicy /></StorefrontLayout>} />
        <Route path="/terms" element={<StorefrontLayout><TermsConditions /></StorefrontLayout>} />
        <Route path="/returns" element={<StorefrontLayout><ReturnPolicy /></StorefrontLayout>} />
        <Route path="/contact" element={<StorefrontLayout><ContactUs /></StorefrontLayout>} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="payments" element={<AdminPayments />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="reviews" element={<AdminReviews />} />
          <Route path="coupons" element={<AdminCoupons />} />
          <Route path="banners" element={<AdminBanners />} />
          <Route path="inventory" element={<AdminInventory />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="logs" element={<AdminActivityLog />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
