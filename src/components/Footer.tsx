import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, Truck, Headphones, RefreshCw } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-sky-600 text-white mt-16 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Badges Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-10 border-b border-sky-500">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="text-sm font-bold">Fast Delivery</h4>
              <p className="text-xs text-sky-100">Across 19,000+ pincodes</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="text-sm font-bold">100% Secure</h4>
              <p className="text-xs text-sky-100">Safe UPI & Card Payments</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="text-sm font-bold">Easy Returns</h4>
              <p className="text-xs text-sky-100">7-day hassle-free return</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="text-sm font-bold">24/7 Support</h4>
              <p className="text-xs text-sky-100">Dedicated assistance</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-10 border-b border-sky-500">
          
          {/* Col 1: Contact Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white text-sky-600 rounded-lg flex items-center justify-center font-bold text-lg">
                Z
              </div>
              <span className="text-xl font-bold tracking-tight">Zevkart</span>
            </div>
            <p className="text-xs text-sky-100 leading-relaxed">
              India's trusted online marketplace for smartphones, electronics, fashion, and daily essentials with lightning-fast delivery.
            </p>
            <div className="space-y-2 text-xs text-sky-100">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                <span>+91 1800-420-9999</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                <span>support@zevkart.com</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Diamond Harbor, West Bengal, India</span>
              </p>
            </div>
          </div>

          {/* Col 2: Most Popular Categories */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider">Most Popular Categories</h4>
            <ul className="space-y-2 text-xs text-sky-100">
              <li><Link to="/category/smartphones" className="hover:underline">Smartphones & Mobiles</Link></li>
              <li><Link to="/category/smart-watches" className="hover:underline">Smart Watches & Bands</Link></li>
              <li><Link to="/category/electronics" className="hover:underline">Audio & Electronics</Link></li>
              <li><Link to="/category/fashion" className="hover:underline">Fashion & Apparel</Link></li>
              <li><Link to="/category/home-kitchen" className="hover:underline">Home & Kitchen</Link></li>
              <li><Link to="/category/groceries" className="hover:underline">Groceries & Fresh Veg</Link></li>
            </ul>
          </div>

          {/* Col 3: Customer Services & Policies */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider">Customer Services</h4>
            <ul className="space-y-2 text-xs text-sky-100">
              <li><Link to="/privacy" className="hover:underline">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:underline">Terms & Conditions</Link></li>
              <li><Link to="/returns" className="hover:underline">Return & Refund Policy</Link></li>
              <li><Link to="/contact" className="hover:underline">Contact Us</Link></li>
              <li><Link to="/orders" className="hover:underline">Track Your Order</Link></li>
            </ul>
          </div>

          {/* Col 4: Download App */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider">Download Zevkart App</h4>
            <p className="text-xs text-sky-100">Get real-time order updates and exclusive app-only discounts.</p>
            <div className="flex flex-col gap-2">
              <a href="#" className="flex items-center gap-3 bg-black text-white px-4 py-2.5 rounded-xl hover:bg-slate-900 transition-colors w-fit">
                <span className="text-xs">Download on the</span>
                <span className="text-sm font-bold">App Store</span>
              </a>
              <a href="#" className="flex items-center gap-3 bg-black text-white px-4 py-2.5 rounded-xl hover:bg-slate-900 transition-colors w-fit">
                <span className="text-xs">Get it on</span>
                <span className="text-sm font-bold">Google Play</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 text-center text-xs text-sky-100">
          <p>© 2026 Zevkart India Private Limited. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};
