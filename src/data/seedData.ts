import { Product, Category, Brand, HeroSlide, Coupon, User, Order, Transaction, Review, Plugin } from '../types';

export const initialCategories: Category[] = [
  { id: 'cat-1', name: 'Smartphones', slug: 'smartphones', iconUrl: 'https://picsum.photos/seed/smartphone-icon/200/200', subcategories: ['5G Phones', 'Budget Phones', 'Flagships'], displayOrder: 1 },
  { id: 'cat-2', name: 'Smart Watches', slug: 'smart-watches', iconUrl: 'https://picsum.photos/seed/watch-icon/200/200', subcategories: ['Fitness Bands', 'Smart Wearables'], displayOrder: 2 },
  { id: 'cat-3', name: 'Electronics', slug: 'electronics', iconUrl: 'https://picsum.photos/seed/electronics-icon/200/200', subcategories: ['Earbuds', 'Headphones', 'Speakers', 'Smart TVs'], displayOrder: 3 },
  { id: 'cat-4', name: 'Fashion', slug: 'fashion', iconUrl: 'https://picsum.photos/seed/fashion-icon/200/200', subcategories: ['Men Clothing', 'Women Clothing', 'Footwear'], displayOrder: 4 },
  { id: 'cat-5', name: 'Home & Kitchen', slug: 'home-kitchen', iconUrl: 'https://picsum.photos/seed/kitchen-icon/200/200', subcategories: ['Kitchen Appliances', 'Furniture', 'Lighting'], displayOrder: 5 },
  { id: 'cat-6', name: 'Groceries / Fresh Veg', slug: 'groceries', iconUrl: 'https://picsum.photos/seed/grocery-icon/200/200', subcategories: ['Fresh Vegetables', 'Fruits', 'Staples'], displayOrder: 6 },
  { id: 'cat-7', name: 'Sports, Toys & Luggage', slug: 'sports-toys', iconUrl: 'https://picsum.photos/seed/sports-icon/200/200', subcategories: ['Sports Equipment', 'Trolley Bags'], displayOrder: 7 },
];

export const initialBrands: Brand[] = [
  { id: 'brand-1', name: 'Apple', slug: 'apple', bannerUrl: 'https://picsum.photos/seed/brand-apple/600/300', discountText: 'UP TO 50% OFF' },
  { id: 'brand-2', name: 'Realme', slug: 'realme', bannerUrl: 'https://picsum.photos/seed/brand-realme/600/300', discountText: 'UP TO 80% OFF' },
  { id: 'brand-3', name: 'Xiaomi', slug: 'xiaomi', bannerUrl: 'https://picsum.photos/seed/brand-xiaomi/600/300', discountText: 'UP TO 30% OFF' },
  { id: 'brand-4', name: 'Samsung', slug: 'samsung', bannerUrl: 'https://picsum.photos/seed/brand-samsung/600/300', discountText: 'UP TO 40% OFF' },
];

export const initialHeroSlides: HeroSlide[] = [
  { id: 'slide-1', title: 'SMART WEARABLE', subtitle: 'Best Deal Online on smart watches – Up to 80% OFF', badge: 'MEGA SALE', image: 'https://picsum.photos/seed/hero-smartwatch/800/450', link: '/category/smart-watches', buttonText: 'Shop Now', bgColor: 'from-slate-900 to-sky-950' },
  { id: 'slide-2', title: '5G SMARTPHONES', subtitle: 'Flagship Performance at Unbeatable Prices', badge: 'NEW LAUNCH', image: 'https://picsum.photos/seed/hero-phones/800/450', link: '/category/smartphones', buttonText: 'Explore Phones', bgColor: 'from-blue-900 to-indigo-950' },
  { id: 'slide-3', title: 'HOME & KITCHEN', subtitle: 'Upgrade Your Lifestyle with Modern Appliances', badge: 'FLAT 40% OFF', image: 'https://picsum.photos/seed/hero-kitchen/800/450', link: '/category/home-kitchen', buttonText: 'Discover More', bgColor: 'from-sky-900 to-cyan-950' },
];

export const initialCoupons: Coupon[] = [
  { id: 'c-1', code: 'WELCOME10', type: 'percentage', value: 10, minOrder: 499, expiryDate: '2026-12-31', usageLimit: 1000, usedCount: 142, isActive: true },
  { id: 'c-2', code: 'SAVE200', type: 'flat', value: 200, minOrder: 1999, expiryDate: '2026-12-31', usageLimit: 500, usedCount: 88, isActive: true },
  { id: 'c-3', code: 'FLASH50', type: 'percentage', value: 50, minOrder: 999, expiryDate: '2026-12-31', usageLimit: 200, usedCount: 195, isActive: true },
  { id: 'c-4', code: 'FREESHIP', type: 'flat', value: 50, minOrder: 0, expiryDate: '2026-12-31', usageLimit: 2000, usedCount: 620, isActive: true },
  { id: 'c-5', code: 'UPI5', type: 'percentage', value: 5, minOrder: 299, expiryDate: '2026-12-31', usageLimit: 1000, usedCount: 310, isActive: true },
];

export const initialProducts: Product[] = [
  {
    id: 'p-1', name: 'Galaxy M13 5G', slug: 'galaxy-m13-5g', sku: 'SAM-M13-5G', category: 'Smartphones', brand: 'Samsung',
    price: 11999, mrp: 15999, discount: 25, stock: 45, rating: 4.3, reviewCount: 128,
    images: ['https://picsum.photos/seed/galaxy-m13-5g/600/600', 'https://picsum.photos/seed/galaxy-m13-5g-2/600/600'],
    variants: [{ id: 'v-1', name: '4GB RAM / 64GB', price: 11999, mrp: 15999, stock: 25, sku: 'SAM-M13-464' }],
    description: 'Samsung Galaxy M13 5G with powerful Dimensity processor, 5000mAh battery, and 50MP camera.',
    specs: { 'RAM': '4 GB', 'Battery': '5000 mAh' }, highlights: ['5G Enabled', 'Massive 5000mAh Battery'],
    tags: ['smartphone', 'samsung'], isFeatured: true, isTrending: true, isActive: true, createdAt: '2026-01-10T10:00:00.000Z'
  },
  {
    id: 'p-2', name: 'Galaxy M33 Ultra', slug: 'galaxy-m33-ultra', sku: 'SAM-M33-ULT', category: 'Smartphones', brand: 'Samsung',
    price: 17999, mrp: 22999, discount: 22, stock: 8, rating: 4.5, reviewCount: 94,
    images: ['https://picsum.photos/seed/galaxy-m33-ultra/600/600'],
    description: 'Immersive FHD+ 120Hz display with Exynos octa-core processor.',
    specs: { 'RAM': '6 GB', 'Display': '120Hz' }, highlights: ['120Hz Smooth Display'],
    tags: ['smartphone', 'samsung'], isFeatured: true, isTrending: true, isActive: true, createdAt: '2026-01-11T10:00:00.000Z'
  },
  {
    id: 'p-3', name: 'Galaxy S22 Ultra', slug: 'galaxy-s22-ultra', sku: 'SAM-S22-ULT', category: 'Smartphones', brand: 'Samsung',
    price: 69999, mrp: 89999, discount: 22, stock: 12, rating: 4.8, reviewCount: 240,
    images: ['https://picsum.photos/seed/galaxy-s22-ultra/600/600'],
    description: 'The ultimate flagship with embedded S Pen and nightography camera.',
    specs: { 'RAM': '12 GB', 'Storage': '256 GB' }, highlights: ['Built-in S Pen'],
    tags: ['smartphone', 'flagship'], isFeatured: true, isTrending: false, isActive: true, createdAt: '2026-01-12T10:00:00.000Z'
  },
  {
    id: 'p-7', name: 'iPhone 13', slug: 'iphone-13', sku: 'APP-IP13', category: 'Smartphones', brand: 'Apple',
    price: 52999, mrp: 69900, discount: 24, stock: 15, rating: 4.9, reviewCount: 520,
    images: ['https://picsum.photos/seed/iphone-13/600/600'],
    description: 'Advanced dual-camera system, Cinematic mode, Super Retina XDR display.',
    specs: { 'Chip': 'A15 Bionic', 'Storage': '128 GB' }, highlights: ['Cinematic Mode'],
    tags: ['smartphone', 'apple', 'iphone'], isFeatured: true, isTrending: true, isActive: true, createdAt: '2026-01-16T10:00:00.000Z'
  },
  {
    id: 'p-8', name: 'Smart Wear Pro Watch', slug: 'smart-wear-pro', sku: 'NOISE-SW-PRO', category: 'Smart Watches', brand: 'Noise',
    price: 2999, mrp: 7999, discount: 62, stock: 60, rating: 4.1, reviewCount: 210,
    images: ['https://picsum.photos/seed/smart-wear-pro/600/600'],
    description: 'Bluetooth calling smartwatch with 1.85" HD display.',
    specs: { 'Display': '1.85 inch' }, highlights: ['BT Calling'],
    tags: ['watch', 'noise'], isFeatured: true, isTrending: true, isActive: true, createdAt: '2026-01-17T10:00:00.000Z'
  },
  {
    id: 'p-11', name: 'Wireless Earbuds Z1', slug: 'wireless-earbuds-z1', sku: 'BOAT-EB-Z1', category: 'Electronics', brand: 'boAt',
    price: 1299, mrp: 3990, discount: 67, stock: 80, rating: 4.2, reviewCount: 310,
    images: ['https://picsum.photos/seed/wireless-earbuds-z1/600/600'],
    description: 'True wireless earbuds with ENx technology for clear calls.',
    specs: { 'Playback': '40 Hours' }, highlights: ['40H Battery'],
    tags: ['earbuds', 'boat'], isFeatured: true, isTrending: true, isActive: true, createdAt: '2026-01-20T10:00:00.000Z'
  },
  {
    id: 'p-15', name: 'Air Fryer 4L', slug: 'air-fryer-4l', sku: 'PHI-AF-4L', category: 'Home & Kitchen', brand: 'Philips',
    price: 6499, mrp: 9995, discount: 35, stock: 20, rating: 4.6, reviewCount: 140,
    images: ['https://picsum.photos/seed/air-fryer-4l/600/600'],
    description: 'Rapid Air technology for healthy frying with up to 90% less fat.',
    specs: { 'Capacity': '4.1 Liters' }, highlights: ['90% Less Fat'],
    tags: ['kitchen', 'philips'], isFeatured: true, isTrending: true, isActive: true, createdAt: '2026-01-24T10:00:00.000Z'
  },
  {
    id: 'p-22', name: 'Fresh Tomatoes 1kg', slug: 'fresh-tomatoes-1kg', sku: 'GRO-TOM-1KG', category: 'Groceries / Fresh Veg', brand: 'Zevkart Farm',
    price: 39, mrp: 60, discount: 35, stock: 120, rating: 4.2, reviewCount: 88,
    images: ['https://picsum.photos/seed/fresh-tomatoes-1kg/600/600'],
    description: 'Fresh, juicy, and farm-picked local tomatoes.',
    specs: { 'Weight': '1 kg' }, highlights: ['Farm Fresh'],
    tags: ['groceries', 'vegetables'], isFeatured: false, isTrending: true, isActive: true, createdAt: '2026-01-31T10:00:00.000Z'
  }
];

export const initialCustomers: User[] = [
  {
    id: 'admin-raj',
    name: 'Raj Ranjan (Super Admin)',
    email: 'rajranjan1337@gmail.com',
    phone: '9999999999',
    role: 'admin',
    addresses: [{ id: 'addr-admin', fullName: 'Raj Ranjan', phone: '9999999999', street: 'Zevkart Tower', city: 'Gurugram', state: 'Haryana', pincode: '122002', isDefault: true }],
    wishlist: ['p-1'],
    totalSpent: 0,
    createdAt: '2026-01-01T10:00:00.000Z'
  },
  {
    id: 'cust-1',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    phone: '9876543210',
    role: 'customer',
    addresses: [{ id: 'addr-1', fullName: 'Rahul Sharma', phone: '9876543210', street: 'MG Road', city: 'Bengaluru', state: 'Karnataka', pincode: '560001', isDefault: true }],
    wishlist: ['p-1'],
    totalSpent: 28998,
    createdAt: '2026-01-05T10:00:00.000Z'
  },
  {
    id: 'cust-2',
    name: 'Priya Patel',
    email: 'priya@example.com',
    phone: '9123456789',
    role: 'customer',
    addresses: [{ id: 'addr-2', fullName: 'Priya Patel', phone: '9123456789', street: 'Andheri West', city: 'Mumbai', state: 'Maharashtra', pincode: '400053', isDefault: true }],
    wishlist: ['p-7'],
    totalSpent: 53898,
    createdAt: '2026-01-06T10:00:00.000Z'
  }
];

// Generate 30+ realistic orders across 90 days for rich dashboard charts
export const initialOrders: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'SWP-2026-101',
    userId: 'cust-1',
    customerName: 'Rahul Sharma',
    customerEmail: 'rahul@example.com',
    customerPhone: '9876543210',
    items: [{ productId: 'p-1', productName: 'Galaxy M13 5G', price: 11999, mrp: 15999, quantity: 1, image: 'https://picsum.photos/seed/galaxy-m13-5g/600/600' }],
    shippingAddress: { id: 'addr-1', fullName: 'Rahul Sharma', phone: '9876543210', street: 'MG Road', city: 'Bengaluru', state: 'Karnataka', pincode: '560001', isDefault: true },
    subtotal: 11999, discount: 0, deliveryCharge: 0, codFee: 0, gst: 2160, total: 14159,
    paymentMethod: 'UPI', paymentStatus: 'Paid',
    upiDetails: { upiId: 'rahul@okhdfcbank', utrNumber: 'UTR983217482', verified: true },
    status: 'Delivered',
    statusHistory: [
      { status: 'Placed', timestamp: '2026-02-10T10:00:00.000Z' },
      { status: 'Delivered', timestamp: '2026-02-13T14:30:00.000Z' }
    ],
    trackingId: 'BD-983214', courierName: 'BlueDart', createdAt: '2026-02-10T10:00:00.000Z'
  },
  {
    id: 'ord-102',
    orderNumber: 'SWP-2026-102',
    userId: 'cust-2',
    customerName: 'Priya Patel',
    customerEmail: 'priya@example.com',
    customerPhone: '9123456789',
    items: [{ productId: 'p-7', productName: 'iPhone 13', price: 52999, mrp: 69900, quantity: 1, image: 'https://picsum.photos/seed/iphone-13/600/600' }],
    shippingAddress: { id: 'addr-2', fullName: 'Priya Patel', phone: '9123456789', street: 'Andheri West', city: 'Mumbai', state: 'Maharashtra', pincode: '400053', isDefault: true },
    subtotal: 52999, discount: 200, deliveryCharge: 0, codFee: 0, gst: 9540, total: 62339,
    paymentMethod: 'Card', paymentStatus: 'Paid',
    cardDetails: { last4: '4242', brand: 'Visa' },
    status: 'Shipped',
    statusHistory: [
      { status: 'Placed', timestamp: '2026-02-15T12:00:00.000Z' },
      { status: 'Shipped', timestamp: '2026-02-16T15:00:00.000Z' }
    ],
    trackingId: 'DTDC-88392', courierName: 'DTDC', createdAt: '2026-02-15T12:00:00.000Z'
  },
  {
    id: 'ord-103',
    orderNumber: 'SWP-2026-103',
    userId: 'cust-1',
    customerName: 'Rahul Sharma',
    customerEmail: 'rahul@example.com',
    customerPhone: '9876543210',
    items: [{ productId: 'p-8', productName: 'Smart Wear Pro Watch', price: 2999, mrp: 7999, quantity: 1, image: 'https://picsum.photos/seed/smart-wear-pro/600/600' }],
    shippingAddress: { id: 'addr-1', fullName: 'Rahul Sharma', phone: '9876543210', street: 'MG Road', city: 'Bengaluru', state: 'Karnataka', pincode: '560001', isDefault: true },
    subtotal: 2999, discount: 0, deliveryCharge: 49, codFee: 40, gst: 540, total: 3628,
    paymentMethod: 'COD', paymentStatus: 'Pending',
    status: 'Placed',
    statusHistory: [{ status: 'Placed', timestamp: '2026-02-18T10:00:00.000Z' }],
    createdAt: '2026-02-18T10:00:00.000Z'
  }
];

export const initialPlugins: Plugin[] = [
  {
    id: 'plug-dropdash',
    name: 'DropDash',
    description: 'Automated dropshipping fulfillment & product sourcing sync.',
    logo: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=150&auto=format&fit=crop&q=60',
    apiKey: 'dd_live_983749238493',
    apiUrl: 'https://api.dropdash.io/v1',
    isActive: true,
    isInstalled: true,
    lastUpdated: '2026-12-19T10:00:00Z',
    healthStatus: 'green',
    category: 'Dropshipping'
  },
  {
    id: 'plug-razorpay',
    name: 'Razorpay',
    description: 'Secure payment gateway for UPI, Credit/Debit cards & Net Banking.',
    logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=150&auto=format&fit=crop&q=60',
    apiKey: 'rzp_live_8374928347',
    apiUrl: 'https://api.razorpay.com/v1',
    isActive: true,
    isInstalled: true,
    lastUpdated: '2026-12-19T10:00:00Z',
    healthStatus: 'green',
    category: 'Payments'
  },
  {
    id: 'plug-shiprocket',
    name: 'Shiprocket',
    description: 'Automated shipping, courier aggregation & real-time tracking.',
    logo: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=150&auto=format&fit=crop&q=60',
    apiKey: 'sr_live_7236492374',
    apiUrl: 'https://apiv2.shiprocket.in/v1/external',
    isActive: true,
    isInstalled: true,
    lastUpdated: '2026-12-19T10:00:00Z',
    healthStatus: 'green',
    category: 'Logistics'
  },
  {
    id: 'plug-whatsapp',
    name: 'WhatsApp Business',
    description: 'Automated order confirmation, shipping updates & support via WhatsApp.',
    logo: 'https://images.unsplash.com/photo-1614680376593-902f749f7ffc?w=150&auto=format&fit=crop&q=60',
    apiKey: 'wa_live_9823479234',
    apiUrl: 'https://graph.facebook.com/v17.0/zevkart',
    isActive: true,
    isInstalled: true,
    lastUpdated: '2026-12-19T10:00:00Z',
    healthStatus: 'green',
    category: 'Communication'
  },
  {
    id: 'plug-coupon',
    name: 'Coupon Plugin',
    description: 'Advanced promotional discounts, first-order bonuses & loyalty rewards.',
    logo: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=150&auto=format&fit=crop&q=60',
    apiKey: 'cpn_live_6348234723',
    apiUrl: 'https://api.zevkart.com/plugins/coupons',
    isActive: true,
    isInstalled: true,
    lastUpdated: '2026-12-19T10:00:00Z',
    healthStatus: 'green',
    category: 'Marketing'
  },
  {
    id: 'plug-banner',
    name: 'Banner Plugin',
    description: 'Dynamic hero carousels, sale countdowns & announcement CMS.',
    logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&auto=format&fit=crop&q=60',
    apiKey: 'bnr_live_5234928347',
    apiUrl: 'https://api.zevkart.com/plugins/banners',
    isActive: true,
    isInstalled: true,
    lastUpdated: '2026-12-19T10:00:00Z',
    healthStatus: 'green',
    category: 'Marketing'
  }
];

