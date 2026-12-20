export interface ProductVariant {
  id: string;
  name: string; // e.g., "128GB / Midnight Black"
  price: number;
  mrp: number;
  stock: number;
  sku: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  helpfulCount: number;
  verified: boolean;
  images?: string[];
  adminReply?: string;
  status: 'approved' | 'hidden' | 'pending';
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category: string;
  brand: string;
  price: number;
  mrp: number;
  discount: number; // calculated %
  stock: number;
  rating: number;
  reviewCount: number;
  images: string[];
  variants?: ProductVariant[];
  description: string;
  specs: Record<string, string>;
  highlights: string[];
  tags: string[];
  isFeatured: boolean;
  isTrending: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  iconUrl?: string;
  image?: string;
  subcategories: string[];
  displayOrder: number;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  bannerUrl: string;
  discountText: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  link: string;
  buttonText: string;
  bgColor: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'flat';
  value: number; // e.g. 10 (%) or 200 (₹)
  minOrder: number;
  expiryDate: string;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  addressType?: 'Home' | 'Work';
  landmark?: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  mobile?: string;
  phone?: string;
  role: 'customer' | 'admin';
  passwordHash?: string;
  avatar?: string;
  gender?: string;
  dob?: string;
  addresses: Address[];
  interests?: string[];
  referralCode?: string;
  referredBy?: string;
  walletBalance?: number;
  signupSource?: 'Email' | 'Google' | 'Guest-converted';
  emailVerified?: boolean;
  mobileVerified?: boolean;
  wishlist: string[]; // product IDs
  isBlocked?: boolean;
  totalSpent?: number;
  loginAttempts?: number;
  lockUntil?: number;
  lastLoginAt?: string;
  loginActivity?: { timestamp: string; device: string }[];
  adminNotes?: string;
  tags?: string[];
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  variantId?: string;
  variantName?: string;
  price: number;
  mrp: number;
  quantity: number;
  image: string;
}

export type OrderStatus = 'Placed' | 'Confirmed' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled' | 'Return Requested' | 'Returned' | 'Refunded';
export type PaymentStatus = 'Pending' | 'Paid' | 'Failed' | 'Refunded' | 'Partially Refunded';
export type PaymentMethod = 'UPI' | 'Card' | 'NetBanking' | 'COD' | 'Wallet';

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  shippingAddress: Address;
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  codFee: number;
  gst: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  upiDetails?: {
    upiId: string;
    utrNumber?: string;
    verified?: boolean;
    screenshot?: string;
  };
  cardDetails?: {
    last4: string;
    brand: string;
  };
  status: OrderStatus;
  statusHistory: {
    status: OrderStatus;
    timestamp: string;
    note?: string;
  }[];
  trackingId?: string;
  courierName?: string;
  createdAt: string;
  adminNotes?: string;
}

export interface Transaction {
  id: string;
  orderId: string;
  orderNumber: string;
  customerName: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  upiId?: string;
  utrNumber?: string;
  timestamp: string;
}

export interface ActivityLog {
  id: string;
  adminEmail: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface StoreSettings {
  storeName: string;
  supportEmail: string;
  supportPhone: string;
  announcementText: string;
  logoUrl?: string;
  freeDeliveryThreshold: number;
  standardDeliveryCharge: number;
  codFee: number;
  gstPercentage: number;
  adminUpiId: string;
  adminMerchantName: string;
  enabledMethods: {
    upi: boolean;
    card: boolean;
    netBanking: boolean;
    cod: boolean;
    wallet: boolean;
  };
}

export interface Plugin {
  id: string;
  name: string;
  description: string;
  logo: string;
  apiKey: string;
  apiUrl: string;
  isActive: boolean;
  isInstalled: boolean;
  lastUpdated: string;
  healthStatus: 'green' | 'red';
  category: string;
}
