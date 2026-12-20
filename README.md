# Zevkart – India's Premier Online Shopping Destination

Zevkart is a feature-rich, India-focused e-commerce web application built with React, Vite, TypeScript, Tailwind CSS, and React Router.

## Features Included

### Customer Features
1. **Authentication & Profile**: Email/password signup, sign in, logout, saved delivery addresses management.
2. **Product Catalog & Search**: Advanced filtering (category, brand, price range, rating), sorting (price low-high, high-low, rating, newest), live search suggestions.
3. **Product Detail Page**: Image gallery, variant selection (RAM/Storage/Color), quantity selector, Add to Cart, Buy Now, Add to Wishlist, PIN code delivery checker, reviews & ratings breakdown, and user review submission.
4. **Cart & Checkout**: Item management, coupon code validator (`WELCOME10`, `SAVE200`, `FLASH50`, `FREESHIP`, `UPI5`), price breakdown, free delivery threshold above ₹499.
5. **Multi-Step Payment Options**: UPI (with generated merchant UPI QR code and UTR transaction ID input), Credit/Debit Card, Net Banking, Cash on Delivery (+₹40 COD fee), and Wallet.
6. **Order Tracking & Invoices**: Order status timeline (Placed → Confirmed → Packed → Shipped → Out for Delivery → Delivered), cancellation, return/refund request, and printable tax invoices.
7. **Accessibility & Personalization**: Dark mode toggle and English/Hindi interface support.

### Admin Panel (`/admin`)
- **Credentials**: Super Admin Raj Ranjan (`rajranjan1337@gmail.com` / `Rs736393@we`).
- **Dashboard**: Revenue metrics, Recharts sales and category revenue charts, recent orders.
- **Products CRUD**: Full product management with search, filters, bulk actions, and CSV export.
- **Orders & Payments**: Fulfillment status updating, UPI payment manual verification & approval.
- **Customers, Reviews, Coupons, CMS Banners, Inventory, Settings, Reports, and Activity Logs.**

---

## Connecting Firebase & Razorpay Later

Since Zevkart currently uses robust `localStorage` persistence for blazing-fast instant previews, you can easily connect Firebase and Razorpay when moving to production:

1. **Firebase Firestore & Auth Integration**:
   - Install `firebase` (`npm install firebase`).
   - Initialize Firebase in `src/firebase.ts` using your project config (`apiKey`, `authDomain`, `projectId`, etc.).
   - Replace state hooks in `StoreContext.tsx` with Firestore collection references (`getDocs`, `addDoc`, `updateDoc`, `onSnapshot`) and Firebase Auth (`signInWithPopup`, `onAuthStateChanged`).

2. **Razorpay Payment Gateway Integration**:
   - Include the Razorpay checkout script in `index.html`: `<script src="https://checkout.razorpay.com/v1/checkout.js"></script>`.
   - In `Checkout.tsx`, replace the simulated UPI/Card payment handler with `new window.Razorpay(options).open()` to accept real credit cards, UPI intents, and net banking.
