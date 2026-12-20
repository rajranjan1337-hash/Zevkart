import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product, Category, Brand, HeroSlide, Coupon, User, Order,
  Transaction, ActivityLog, StoreSettings, Address, Review, OrderStatus, PaymentStatus, Plugin
} from '../types';
import {
  initialProducts, initialCategories, initialBrands, initialHeroSlides,
  initialCoupons, initialCustomers, initialOrders, initialPlugins
} from '../data/seedData';

interface CartItem {
  product: Product;
  variantId?: string;
  variantName?: string;
  price: number;
  mrp: number;
  quantity: number;
}

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface StoreContextType {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  heroSlides: HeroSlide[];
  coupons: Coupon[];
  users: User[];
  orders: Order[];
  transactions: Transaction[];
  activityLogs: ActivityLog[];
  reviews: Review[];
  settings: StoreSettings;
  plugins: Plugin[];
  
  currentUser: User | null;
  cart: CartItem[];
  wishlist: string[];
  searchQuery: string;
  selectedCategory: string;
  darkMode: boolean;
  language: 'en' | 'hi';
  toasts: ToastMessage[];

  setSearchQuery: (q: string) => void;
  setSelectedCategory: (c: string) => void;
  setDarkMode: (dm: boolean) => void;
  setLanguage: (lang: 'en' | 'hi') => void;

  login: (email: string, pass: string) => boolean;
  signup: (name: string, email: string, phone: string, pass: string) => boolean;
  logout: () => void;
  updateProfile: (updated: Partial<User>) => void;
  addAddress: (addr: Omit<Address, 'id'>) => void;
  deleteAddress: (id: string) => void;

  addToCart: (product: Product, variantId?: string, qty?: number) => void;
  updateCartQty: (productId: string, variantId: string | undefined, qty: number) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string) => void;
  addReview: (review: Omit<Review, 'id' | 'date' | 'helpfulCount' | 'verified' | 'status'>) => void;

  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  placeOrder: (checkoutData: {
    shippingAddress: Address;
    paymentMethod: any;
    upiDetails?: any;
    cardDetails?: any;
  }) => Order;

  cancelOrder: (orderId: string, reason?: string) => void;
  requestReturn: (orderId: string, reason: string) => void;

  // Admin actions
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  bulkDeleteProducts: (ids: string[]) => void;

  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;

  addCoupon: (coupon: Omit<Coupon, 'id' | 'usedCount'>) => void;
  updateCoupon: (coupon: Coupon) => void;
  deleteCoupon: (id: string) => void;

  addHeroSlide: (slide: Omit<HeroSlide, 'id'>) => void;
  updateHeroSlide: (slide: HeroSlide) => void;
  deleteHeroSlide: (id: string) => void;

  togglePluginStatus: (id: string) => void;
  updatePluginConfig: (id: string, apiKey: string, apiUrl: string) => void;
  addCustomPlugin: (plugin: Omit<Plugin, 'id' | 'isInstalled' | 'lastUpdated' | 'healthStatus'>) => void;
  deletePlugin: (id: string) => void;

  updateOrderStatus: (orderId: string, status: OrderStatus, trackingId?: string, courierName?: string, adminNotes?: string) => void;
  verifyUpiPayment: (orderId: string, verified: boolean) => void;
  updateSettings: (newSettings: Partial<StoreSettings>) => void;
  resetDemoData: () => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEY = 'zevkart_store_state_v4';

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_products`);
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_categories`);
    return saved ? JSON.parse(saved) : initialCategories;
  });

  const [brands, setBrands] = useState<Brand[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_brands`);
    return saved ? JSON.parse(saved) : initialBrands;
  });

  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_heroSlides`);
    return saved ? JSON.parse(saved) : initialHeroSlides;
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_coupons`);
    return saved ? JSON.parse(saved) : initialCoupons;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_users`);
    return saved ? JSON.parse(saved) : initialCustomers;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_orders`);
    return saved ? JSON.parse(saved) : initialOrders;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_transactions`);
    return saved ? JSON.parse(saved) : [
      { id: 'tx-1', orderId: 'ord-101', orderNumber: 'SWP-2026-101', customerName: 'Rahul Sharma', amount: 14159, method: 'UPI', status: 'Paid', upiId: 'rahul@okhdfcbank', utrNumber: 'UTR983217482', timestamp: '2026-02-10T10:00:00.000Z' }
    ];
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_logs`);
    return saved ? JSON.parse(saved) : [
      { id: 'log-1', adminEmail: 'rajranjan1337@gmail.com', action: 'SYSTEM_INIT', details: 'Initialized Zevkart Advanced Admin Panel for Raj Ranjan', timestamp: '2026-01-01T00:00:00.000Z' }
    ];
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_reviews`);
    return saved ? JSON.parse(saved) : [
      { id: 'rev-1', productId: 'p-1', userId: 'cust-1', userName: 'Rahul Sharma', rating: 5, title: 'Amazing phone!', comment: 'Super fast 5G and great battery life.', date: '2026-02-14', helpfulCount: 12, verified: true, status: 'approved' }
    ];
  });

  const [settings, setSettings] = useState<StoreSettings>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_settings`);
    return saved ? JSON.parse(saved) : {
      storeName: 'Zevkart India',
      supportEmail: 'support@zevkart.com',
      supportPhone: '+91 1800-420-9999',
      announcementText: '🚀 Mega Monsoon Sale Live! Free Delivery on Orders Above ₹499 | Use Code WELCOME10 for 10% OFF',
      logoUrl: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=200&auto=format&fit=crop&q=60',
      freeDeliveryThreshold: 499,
      standardDeliveryCharge: 49,
      codFee: 40,
      gstPercentage: 18,
      adminUpiId: 'zevkart@okhdfcbank',
      adminMerchantName: 'Zevkart Retail India',
      enabledMethods: { upi: true, card: true, netBanking: true, cod: true, wallet: true }
    };
  });

  const [plugins, setPlugins] = useState<Plugin[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_plugins`);
    return saved ? JSON.parse(saved) : initialPlugins;
  });

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_plugins`, JSON.stringify(plugins));
  }, [plugins]);

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_currentUser`);
    if (saved) return JSON.parse(saved);
    // Default to Raj Ranjan as admin
    const rajAdmin: User = {
      id: 'admin-raj',
      name: 'Raj Ranjan',
      email: 'rajranjan1337@gmail.com',
      phone: '9999999999',
      role: 'admin',
      addresses: [],
      wishlist: [],
      createdAt: new Date().toISOString()
    };
    return rajAdmin;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_cart`);
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_wishlist`);
    return saved ? JSON.parse(saved) : ['p-1', 'p-7'];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Persist state changes
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_products`, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_categories`, JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_brands`, JSON.stringify(brands)); }, [brands]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_heroSlides`, JSON.stringify(heroSlides)); }, [heroSlides]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_coupons`, JSON.stringify(coupons)); }, [coupons]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_users`, JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_orders`, JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_transactions`, JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_logs`, JSON.stringify(activityLogs)); }, [activityLogs]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_reviews`, JSON.stringify(reviews)); }, [reviews]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_settings`, JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_currentUser`, JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_cart`, JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem(`${STORAGE_KEY}_wishlist`, JSON.stringify(wishlist)); }, [wishlist]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  const logActivity = (adminEmail: string, action: string, details: string) => {
    const newLog: ActivityLog = {
      id: 'log-' + Math.random().toString(36).substring(2, 9),
      adminEmail,
      action,
      details,
      timestamp: new Date().toISOString()
    };
    setActivityLogs(prev => [newLog, ...prev]);
  };

  const login = (email: string, pass: string) => {
    // STRICT SECURITY: Only rajranjan1337@gmail.com with password Rs736393@we can login as admin
    if (email.toLowerCase() === 'rajranjan1337@gmail.com') {
      if (pass !== 'Rs736393@we') {
        showToast('Invalid admin password for Raj Ranjan.', 'error');
        return false;
      }
      let adminUser = users.find(u => u.email.toLowerCase() === 'rajranjan1337@gmail.com');
      if (!adminUser) {
        const newAdmin: User = {
          id: 'admin-raj',
          name: 'Raj Ranjan',
          email: 'rajranjan1337@gmail.com',
          phone: '9999999999',
          role: 'admin',
          addresses: [],
          wishlist: [],
          createdAt: new Date().toISOString()
        };
        setUsers(prev => [...prev, newAdmin]);
        setCurrentUser(newAdmin);
      } else {
        adminUser.role = 'admin';
        setCurrentUser(adminUser);
      }
      showToast('Welcome back, Admin Raj Ranjan!', 'success');
      return true;
    }

    // Other users are customers
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      if (found.email.toLowerCase() === 'rajranjan1337@gmail.com') {
        // Enforce password for Raj Ranjan even if account existed
        if (pass !== 'Rs736393@we') {
          showToast('Invalid password.', 'error');
          return false;
        }
      }
      if (found.isBlocked) {
        showToast('Your account has been blocked.', 'error');
        return false;
      }
      // Ensure non-Raj accounts are strictly customers
      if (found.email.toLowerCase() !== 'rajranjan1337@gmail.com') {
        found.role = 'customer';
      }
      setCurrentUser(found);
      showToast(`Welcome back, ${found.name}!`, 'success');
      return true;
    }

    showToast('Invalid email or password.', 'error');
    return false;
  };

  const signup = (name: string, email: string, phone: string, pass: string) => {
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      showToast('Email already registered.', 'error');
      return false;
    }
    // Prevent anyone else from signing up as admin
    const role = email.toLowerCase() === 'rajranjan1337@gmail.com' ? 'admin' : 'customer';
    const newUser: User = {
      id: 'cust-' + Math.random().toString(36).substring(2, 9),
      name,
      email,
      phone,
      role,
      addresses: [],
      wishlist: [],
      totalSpent: 0,
      createdAt: new Date().toISOString()
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    showToast('Account created successfully!', 'success');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('Logged out successfully.', 'info');
  };

  const updateProfile = (updated: Partial<User>) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updated };
    // Prevent stripping admin role from Raj Ranjan
    if (updatedUser.email.toLowerCase() === 'rajranjan1337@gmail.com') {
      updatedUser.role = 'admin';
    }
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    showToast('Profile updated successfully.', 'success');
  };

  const addAddress = (addrData: Omit<Address, 'id'>) => {
    if (!currentUser) return;
    const newAddr: Address = {
      id: 'addr-' + Math.random().toString(36).substring(2, 9),
      ...addrData
    };
    const updatedAddresses = addrData.isDefault
      ? currentUser.addresses.map(a => ({ ...a, isDefault: false })).concat(newAddr)
      : [...currentUser.addresses, newAddr];

    updateProfile({ addresses: updatedAddresses });
  };

  const deleteAddress = (id: string) => {
    if (!currentUser) return;
    const updatedAddresses = currentUser.addresses.filter(a => a.id !== id);
    updateProfile({ addresses: updatedAddresses });
  };

  const addToCart = (product: Product, variantId?: string, qty = 1) => {
    let price = product.price;
    let mrp = product.mrp;
    let variantName = undefined;

    if (variantId && product.variants) {
      const v = product.variants.find(item => item.id === variantId);
      if (v) {
        price = v.price;
        mrp = v.mrp;
        variantName = v.name;
      }
    }

    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id && item.variantId === variantId);
      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].quantity += qty;
        return copy;
      } else {
        return [...prev, { product, variantId, variantName, price, mrp, quantity: qty }];
      }
    });
    showToast(`Added ${product.name} to cart!`, 'success');
  };

  const updateCartQty = (productId: string, variantId: string | undefined, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.product.id === productId && item.variantId === variantId) {
        return { ...item, quantity: qty };
      }
      return item;
    }));
  };

  const removeFromCart = (productId: string, variantId?: string) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.variantId === variantId)));
    showToast('Item removed from cart.', 'info');
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from wishlist', 'info');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Added to wishlist ❤️', 'success');
        return [...prev, productId];
      }
    });
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'date' | 'helpfulCount' | 'verified' | 'status'>) => {
    const newRev: Review = {
      id: 'rev-' + Math.random().toString(36).substring(2, 9),
      date: new Date().toISOString().split('T')[0],
      helpfulCount: 0,
      verified: true,
      status: 'approved',
      ...reviewData
    };
    setReviews(prev => [newRev, ...prev]);

    setProducts(prevProds => prevProds.map(p => {
      if (p.id === reviewData.productId) {
        const prodReviews = [...reviews.filter(r => r.productId === p.id), newRev];
        const avg = prodReviews.reduce((acc, r) => acc + r.rating, 0) / prodReviews.length;
        return { ...p, rating: Number(avg.toFixed(1)), reviewCount: prodReviews.length };
      }
      return p;
    }));

    showToast('Review submitted successfully!', 'success');
  };

  const applyCoupon = (code: string) => {
    const c = coupons.find(item => item.code.toUpperCase() === code.toUpperCase() && item.isActive);
    if (!c) {
      return { success: false, message: 'Invalid or expired coupon code.' };
    }
    setAppliedCoupon(c);
    showToast(`Coupon ${c.code} applied successfully!`, 'success');
    return { success: true, message: `Coupon applied: ${c.code}` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed.', 'info');
  };

  const placeOrder = (checkoutData: {
    shippingAddress: Address;
    paymentMethod: any;
    upiDetails?: any;
    cardDetails?: any;
  }) => {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    let discount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.type === 'percentage') {
        discount = (subtotal * appliedCoupon.value) / 100;
      } else {
        discount = appliedCoupon.value;
      }
    }
    const deliveryCharge = subtotal >= settings.freeDeliveryThreshold ? 0 : settings.standardDeliveryCharge;
    const codFee = checkoutData.paymentMethod === 'COD' ? settings.codFee : 0;
    const gst = Math.round(((subtotal - discount) * settings.gstPercentage) / 100);
    const total = Math.max(0, subtotal - discount + deliveryCharge + codFee + gst);

    const orderNumber = 'SWP-2026-' + Math.floor(1000 + Math.random() * 9000);
    const orderId = 'ord-' + Math.random().toString(36).substring(2, 9);

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      userId: currentUser ? currentUser.id : 'guest',
      customerName: checkoutData.shippingAddress.fullName,
      customerEmail: currentUser ? currentUser.email : 'guest@zevkart.com',
      customerPhone: checkoutData.shippingAddress.phone,
      items: cart.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        variantId: item.variantId,
        variantName: item.variantName,
        price: item.price,
        mrp: item.mrp,
        quantity: item.quantity,
        image: item.product.images[0]
      })),
      shippingAddress: checkoutData.shippingAddress,
      subtotal,
      discount,
      deliveryCharge,
      codFee,
      gst,
      total,
      paymentMethod: checkoutData.paymentMethod,
      paymentStatus: checkoutData.paymentMethod === 'COD' ? 'Pending' : 'Paid',
      upiDetails: checkoutData.upiDetails,
      cardDetails: checkoutData.cardDetails,
      status: 'Placed',
      statusHistory: [
        { status: 'Placed', timestamp: new Date().toISOString(), note: 'Order placed successfully by customer' }
      ],
      createdAt: new Date().toISOString()
    };

    setOrders(prev => [newOrder, ...prev]);

    const newTx: Transaction = {
      id: 'tx-' + Math.random().toString(36).substring(2, 9),
      orderId,
      orderNumber,
      customerName: checkoutData.shippingAddress.fullName,
      amount: total,
      method: checkoutData.paymentMethod,
      status: checkoutData.paymentMethod === 'COD' ? 'Pending' : 'Paid',
      upiId: checkoutData.upiDetails?.upiId,
      utrNumber: checkoutData.upiDetails?.utrNumber,
      timestamp: new Date().toISOString()
    };
    setTransactions(prev => [newTx, ...prev]);

    if (currentUser) {
      const updatedSpent = (currentUser.totalSpent || 0) + total;
      updateProfile({ totalSpent: updatedSpent });
    }

    clearCart();
    showToast(`Order ${orderNumber} placed successfully!`, 'success');
    return newOrder;
  };

  const cancelOrder = (orderId: string, reason = 'Customer requested cancellation') => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          status: 'Cancelled',
          paymentStatus: o.paymentStatus === 'Paid' ? 'Refunded' : 'Pending',
          statusHistory: [
            ...o.statusHistory,
            { status: 'Cancelled', timestamp: new Date().toISOString(), note: reason }
          ]
        };
      }
      return o;
    }));
    showToast('Order cancelled successfully.', 'info');
  };

  const requestReturn = (orderId: string, reason: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          status: 'Return Requested',
          statusHistory: [
            ...o.statusHistory,
            { status: 'Return Requested', timestamp: new Date().toISOString(), note: reason }
          ]
        };
      }
      return o;
    }));
    showToast('Return request submitted.', 'success');
  };

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt'>) => {
    const newProd: Product = {
      id: 'p-' + Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString(),
      ...productData
    };
    setProducts(prev => [newProd, ...prev]);
    logActivity(currentUser?.email || 'rajranjan1337@gmail.com', 'ADD_PRODUCT', `Added product: ${newProd.name}`);
    showToast('Product added successfully!', 'success');
  };

  const updateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
    logActivity(currentUser?.email || 'rajranjan1337@gmail.com', 'UPDATE_PRODUCT', `Updated product: ${updated.name}`);
    showToast('Product updated successfully!', 'success');
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    logActivity(currentUser?.email || 'rajranjan1337@gmail.com', 'DELETE_PRODUCT', `Deleted product ID: ${id}`);
    showToast('Product deleted.', 'info');
  };

  const bulkDeleteProducts = (ids: string[]) => {
    setProducts(prev => prev.filter(p => !ids.includes(p.id)));
    logActivity(currentUser?.email || 'rajranjan1337@gmail.com', 'BULK_DELETE_PRODUCTS', `Deleted ${ids.length} products`);
    showToast(`Deleted ${ids.length} products.`, 'info');
  };

  const addCategory = (catData: Omit<Category, 'id'>) => {
    const newCat: Category = {
      id: 'cat-' + Math.random().toString(36).substring(2, 9),
      ...catData
    };
    setCategories(prev => [...prev, newCat]);
    showToast('Category added.', 'success');
  };

  const updateCategory = (updated: Category) => {
    setCategories(prev => prev.map(c => c.id === updated.id ? updated : c));
    showToast('Category updated.', 'success');
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    showToast('Category deleted.', 'info');
  };

  const addCoupon = (couponData: Omit<Coupon, 'id' | 'usedCount'>) => {
    const newC: Coupon = {
      id: 'c-' + Math.random().toString(36).substring(2, 9),
      usedCount: 0,
      ...couponData
    };
    setCoupons(prev => [...prev, newC]);
    showToast('Coupon created.', 'success');
  };

  const updateCoupon = (updated: Coupon) => {
    setCoupons(prev => prev.map(c => c.id === updated.id ? updated : c));
    showToast('Coupon updated.', 'success');
  };

  const deleteCoupon = (id: string) => {
    setCoupons(prev => prev.filter(c => c.id !== id));
    showToast('Coupon deleted.', 'info');
  };

  const addHeroSlide = (slideData: Omit<HeroSlide, 'id'>) => {
    const newSlide: HeroSlide = {
      id: 'slide-' + Math.random().toString(36).substring(2, 9),
      ...slideData
    };
    setHeroSlides(prev => [...prev, newSlide]);
    showToast('Banner added successfully!', 'success');
  };

  const updateHeroSlide = (updated: HeroSlide) => {
    setHeroSlides(prev => prev.map(s => s.id === updated.id ? updated : s));
    showToast('Banner updated successfully!', 'success');
  };

  const deleteHeroSlide = (id: string) => {
    setHeroSlides(prev => prev.filter(s => s.id !== id));
    showToast('Banner deleted successfully!', 'info');
  };

  const togglePluginStatus = (id: string) => {
    setPlugins(prev => prev.map(p => {
      if (p.id === id) {
        const newActive = !p.isActive;
        showToast(`Plugin ${p.name} is now ${newActive ? 'ACTIVE (24/7 ONLINE)' : 'INACTIVE'}`, newActive ? 'success' : 'info');
        return { ...p, isActive: newActive, lastUpdated: new Date().toISOString(), healthStatus: newActive && p.apiKey ? 'green' : 'red' };
      }
      return p;
    }));
  };

  const updatePluginConfig = (id: string, apiKey: string, apiUrl: string) => {
    setPlugins(prev => prev.map(p => {
      if (p.id === id) {
        const hasKey = apiKey.trim().length > 0;
        showToast(`Plugin ${p.name} configured successfully!`, 'success');
        return {
          ...p,
          apiKey,
          apiUrl,
          isInstalled: true,
          healthStatus: hasKey ? 'green' : 'red',
          lastUpdated: new Date().toISOString()
        };
      }
      return p;
    }));
  };

  const addCustomPlugin = (pluginData: Omit<Plugin, 'id' | 'isInstalled' | 'lastUpdated' | 'healthStatus'>) => {
    const newPlug: Plugin = {
      id: 'plug-' + Math.random().toString(36).substring(2, 9),
      isInstalled: true,
      healthStatus: pluginData.apiKey ? 'green' : 'red',
      lastUpdated: new Date().toISOString(),
      ...pluginData
    };
    setPlugins(prev => [...prev, newPlug]);
    showToast(`Custom plugin "${newPlug.name}" installed!`, 'success');
  };

  const deletePlugin = (id: string) => {
    setPlugins(prev => prev.filter(p => p.id !== id));
    showToast('Plugin uninstalled.', 'info');
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, trackingId?: string, courierName?: string, adminNotes?: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          status,
          trackingId: trackingId !== undefined ? trackingId : o.trackingId,
          courierName: courierName !== undefined ? courierName : o.courierName,
          adminNotes: adminNotes !== undefined ? adminNotes : o.adminNotes,
          paymentStatus: status === 'Delivered' && o.paymentMethod === 'COD' ? 'Paid' : o.paymentStatus,
          statusHistory: [
            ...o.statusHistory,
            { status, timestamp: new Date().toISOString(), note: `Status updated to ${status}` }
          ]
        };
      }
      return o;
    }));
    logActivity(currentUser?.email || 'rajranjan1337@gmail.com', 'UPDATE_ORDER_STATUS', `Updated order ${orderId} status to ${status}`);
    showToast(`Order status updated to ${status}`, 'success');
  };

  const verifyUpiPayment = (orderId: string, verified: boolean) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          paymentStatus: verified ? 'Paid' : 'Failed',
          upiDetails: o.upiDetails ? { ...o.upiDetails, verified } : undefined
        };
      }
      return o;
    }));
    setTransactions(prev => prev.map(t => {
      if (t.orderId === orderId) {
        return { ...t, status: verified ? 'Paid' : 'Failed' };
      }
      return t;
    }));
    showToast(`UPI Payment ${verified ? 'Verified & Approved' : 'Rejected'}`, verified ? 'success' : 'error');
  };

  const updateSettings = (newSettings: Partial<StoreSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    showToast('Store settings updated successfully!', 'success');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(`${STORAGE_KEY}_products`);
    localStorage.removeItem(`${STORAGE_KEY}_categories`);
    localStorage.removeItem(`${STORAGE_KEY}_brands`);
    localStorage.removeItem(`${STORAGE_KEY}_heroSlides`);
    localStorage.removeItem(`${STORAGE_KEY}_coupons`);
    localStorage.removeItem(`${STORAGE_KEY}_users`);
    localStorage.removeItem(`${STORAGE_KEY}_orders`);
    localStorage.removeItem(`${STORAGE_KEY}_transactions`);
    localStorage.removeItem(`${STORAGE_KEY}_logs`);
    localStorage.removeItem(`${STORAGE_KEY}_reviews`);
    localStorage.removeItem(`${STORAGE_KEY}_settings`);
    localStorage.removeItem(`${STORAGE_KEY}_currentUser`);
    localStorage.removeItem(`${STORAGE_KEY}_cart`);
    localStorage.removeItem(`${STORAGE_KEY}_wishlist`);

    localStorage.removeItem(`${STORAGE_KEY}_plugins`);
    setPlugins(initialPlugins);
    setProducts(initialProducts);
    setCategories(initialCategories);
    setBrands(initialBrands);
    setHeroSlides(initialHeroSlides);
    setCoupons(initialCoupons);
    setUsers(initialCustomers);
    setOrders(initialOrders);
    setCurrentUser(initialCustomers[0]);
    setCart([]);
    setWishlist(['p-1', 'p-7']);
    showToast('Demo data reset successfully!', 'success');
  };

  return (
    <StoreContext.Provider value={{
      products, categories, brands, heroSlides, coupons, users, orders,
      transactions, activityLogs, reviews, settings, plugins, currentUser, cart, wishlist,
      searchQuery, selectedCategory, darkMode, language, appliedCoupon, toasts,
      setSearchQuery, setSelectedCategory, setDarkMode, setLanguage,
      login, signup, logout, updateProfile, addAddress, deleteAddress,
      addToCart, updateCartQty, removeFromCart, clearCart,
      toggleWishlist, addReview, applyCoupon, removeCoupon, placeOrder,
      cancelOrder, requestReturn, addProduct, updateProduct, deleteProduct,
      bulkDeleteProducts, addCategory, updateCategory, deleteCategory,
      addCoupon, updateCoupon, deleteCoupon, addHeroSlide, updateHeroSlide, deleteHeroSlide,
      togglePluginStatus, updatePluginConfig, addCustomPlugin, deletePlugin,
      updateOrderStatus, verifyUpiPayment,
      updateSettings, resetDemoData, showToast
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
