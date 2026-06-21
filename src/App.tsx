/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Product, Category, Review, CartItem, OrderTrack } from './types';
import { categoriesData, productsData, sampleReviews } from './data';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import QuickViewModal from './components/QuickViewModal';
import CartSidebar from './components/CartSidebar';
import CheckoutModal from './components/CheckoutModal';
import Dashboard from './components/Dashboard';
import Notification, { Toast } from './components/Notification';
import { motion, AnimatePresence } from 'motion/react';
import {
  Star,
  Award,
  Truck,
  ShieldCheck,
  Heart,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Search,
  MessageSquare,
  Gift,
  CheckCircle,
  Clock,
  ThumbsUp,
  MapPin,
  Mail,
  Phone,
  Send,
  SlidersHorizontal,
  ChevronRight,
  Activity,
  Apple,
  X
} from 'lucide-react';

export default function App() {
  // Navigation & Viewport State
  const [activeView, setActiveView] = useState<'home' | 'shop' | 'about' | 'contact' | 'dashboard'>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // eCommerce Core States (Persistent with localStorage)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('gfruits_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('gfruits_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderTrack[]>(() => {
    try {
      const saved = localStorage.getItem('gfruits_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [userProfile, setUserProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('gfruits_user');
      return saved ? JSON.parse(saved) : { name: 'Sophia Montgomery', email: 'growwithyashik@gmail.com' };
    } catch {
      return { name: 'Sophia Montgomery', email: 'growwithyashik@gmail.com' };
    }
  });

  const [allReviews, setAllReviews] = useState<Record<string, Review[]>>(() => {
    try {
      const saved = localStorage.getItem('gfruits_reviews');
      if (saved) return JSON.parse(saved);
    } catch {}
    
    // Default matching
    const initial: Record<string, Review[]> = {};
    productsData.forEach((p) => {
      initial[p.id] = [...sampleReviews];
    });
    return initial;
  });

  // Theme support
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gfruits_dark');
      return saved === 'true';
    } catch {
      return false;
    }
  });

  // Modal Open Trackers
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Dynamic Toast Alerts list
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Filtering & Sorting inside Shop page
  const [shopSearchQuery, setShopSearchQuery] = useState('');
  const [shopSortOption, setShopSortOption] = useState<'default' | 'price-asc' | 'price-desc' | 'rating'>('default');
  const [maxPrice, setMaxPrice] = useState<number>(200);

  // Cart Promo code management
  const [coupon, setCoupon] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [couponError, setCouponError] = useState('');

  // Contact Page interactive state
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: 'Delivery Enquiry', message: '' });
  const [contactSuccess, setContactSuccess] = useState(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('gfruits_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('gfruits_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('gfruits_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('gfruits_user', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('gfruits_reviews', JSON.stringify(allReviews));
  }, [allReviews]);

  useEffect(() => {
    localStorage.setItem('gfruits_dark', String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Toast Trigger Helper
  const addToast = (message: string, type: 'success' | 'info' | 'cart' | 'wishlist' | 'error' = 'success') => {
    const id = `toast-${Date.now()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Commerce callbacks
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.product.id === product.id);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { product, quantity }];
    });
    addToast(`Successfully added ${quantity}x ${product.name} to fresh basket! 🍉`, 'cart');
  };

  const handleUpdateCartQty = (productId: string, qty: number) => {
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    addToast('Removed item from basket.', 'info');
  };

  const handleToggleWishlist = (product: Product) => {
    const isSaved = wishlist.some((item) => item.id === product.id);
    if (isSaved) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      addToast(`Removed ${product.name} from saved items list.`, 'info');
    } else {
      setWishlist((prev) => [...prev, product]);
      addToast(`Saved ${product.name} directly to Wishlist! ❤️`, 'wishlist');
    }
  };

  const handleAddReview = (productId: string, review: Omit<Review, 'id' | 'date'>) => {
    const freshReview: Review = {
      ...review,
      id: `r-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    setAllReviews((prev) => ({
      ...prev,
      [productId]: [freshReview, ...(prev[productId] || [])],
    }));
    addToast('Thank you! Your verified food review is published instantly.', 'success');
  };

  const applyCouponCode = (code: string) => {
    if (!code) {
      setCoupon('');
      setDiscountRate(0);
      setCouponError('');
      return;
    }
    const clean = code.toUpperCase();
    if (clean === 'FRESH20') {
      setCoupon('FRESH20');
      setDiscountRate(0.20); // 20% off
      setCouponError('');
      addToast('Promo "FRESH20" successfully applied! 20% Discount active! 🎉', 'success');
    } else if (clean === 'GOLDEN') {
      setCoupon('GOLDEN');
      setDiscountRate(15.00); // flat $15 off
      setCouponError('');
      addToast('Imperial Promo active! Enjoy $15.00 OFF flat gift hampers! 👑', 'success');
    } else {
      setCouponError('Invalid campaign coupon code. Try "FRESH20" or "GOLDEN" for gifts.');
      addToast('Sorry, this promo code is invalid.', 'error');
    }
  };

  // Triggering order tracking
  const handleOrderPlaced = (newOrder: OrderTrack) => {
    setOrders((prev) => [newOrder, ...prev]);
    addToast(`Order ${newOrder.id} successfully queued with our farmers!`, 'success');
  };

  // Nav shortcuts
  const selectSearchResult = (p: Product) => {
    setQuickViewProduct(p);
  };

  const handleSubscribeNewsletter = (email: string) => {
    addToast(`Newsletter subscription verified for "${email}"! Enjoy organic tips. 🌾`, 'success');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccess(true);
    addToast('We received your question! A farm inspector will email you within 2 hours. 📬', 'success');
    setContactForm({ name: '', email: '', subject: 'Delivery Enquiry', message: '' });
    setTimeout(() => setContactSuccess(false), 5000);
  };

  // Filter products for Shop Page
  const filteredProducts = productsData.filter((product) => {
    // Category check
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    // Search check
    const matchesSearch =
      product.name.toLowerCase().includes(shopSearchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(shopSearchQuery.toLowerCase());
    // Max price sliding checks
    const matchesPrice = product.price <= maxPrice;

    return matchesCategory && matchesSearch && matchesPrice;
  });

  // Sort matching list
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (shopSortOption === 'price-asc') return a.price - b.price;
    if (shopSortOption === 'price-desc') return b.price - a.price;
    if (shopSortOption === 'rating') return b.rating - a.rating;
    return 0; // default / alphabetical/ id based
  });

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'}`}>
      
      {/* Animated Toasts Container */}
      <Notification toasts={toasts} removeToast={removeToast} />

      {/* Modern responsive navbar */}
      <Navbar
        onNavigate={(v) => {
          setActiveView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        activeView={activeView}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        allProducts={productsData}
        onSelectSearchResult={selectSearchResult}
        currentUser={userProfile}
      />

      {/* Main Dynamic screen switcher */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* VIEW: HOME VIEW */}
          {activeView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-20 pb-20"
            >
              {/* SECTION 1: Premium Hero with dynamic call-to-actions */}
              <section className="relative overflow-hidden bg-slate-50 dark:bg-[#0f172a] py-20 px-4 sm:px-6 lg:px-8 min-h-[500px] flex items-center">
                {/* Visual backdrops */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-1/3 h-full bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

                <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                  <div className="space-y-6 text-center lg:text-left">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-amber/10 text-brand-orange font-extrabold text-[11px] rounded-full uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" /> Direct Orchard Delivery Sensation
                    </span>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-slate-900 dark:text-white">
                      Premium Fresh Fruits <br />
                      <span className="text-brand-amber">Delivered to Your Doorstep</span>
                    </h1>
                    <p className="text-sm sm:text-lg text-slate-650 dark:text-slate-350 max-w-xl leading-relaxed">
                      Experience farm-fresh quality, exotic varieties, and healthy living with Golden Fruits. Freshly sourced and delivered with care.
                    </p>

                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                      <button
                        onClick={() => {
                          setActiveView('shop');
                          setSelectedCategory('all');
                        }}
                        className="px-8 py-3.5 bg-brand-green hover:bg-brand-green/90 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-lg hover:shadow-brand-green/20 hover:scale-[1.01] transition-all cursor-pointer"
                        id="hero-shop-now"
                      >
                        Shop Now
                      </button>
                      <button
                        onClick={() => {
                          setActiveView('shop');
                          setSelectedCategory('baskets');
                        }}
                        className="px-8 py-3.5 bg-white dark:bg-slate-900 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 font-black text-xs uppercase tracking-widest rounded-2xl transition-colors cursor-pointer shadow-sm"
                        id="hero-explore"
                      >
                        Explore Gift Collections
                      </button>
                    </div>

                    {/* Micro Features segment */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 text-center">
                      {[
                        { label: 'Farm Fresh Guarantee', sub: 'Packed in pads' },
                        { label: 'Same Day Delivery', sub: 'In cooling cars' },
                        { label: 'Premium Quality', sub: 'No skin spots' },
                        { label: 'Secure Payments', sub: 'SSL Certified' },
                      ].map((feat, idx) => (
                        <div key={idx} className="p-3 bg-white dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-800">
                          <span className="block text-xs font-black text-slate-850 dark:text-white">{feat.label}</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">{feat.sub}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Collage Display */}
                  <div className="relative flex justify-center h-[350px] sm:h-[450px]">
                    <div className="w-10/12 h-full rounded-[45px] overflow-hidden border-8 border-white dark:border-slate-850 shadow-2xl relative">
                      <img
                        src="https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=80"
                        alt="Golden Fruits Collage"
                        referrerPolicy="no-referrer"
                        className="object-cover w-full h-full"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-6 md:p-8">
                        <div>
                          <p className="text-white text-xs font-bold uppercase tracking-wider">Premium Import Segment</p>
                          <p className="text-white text-lg font-black mt-1">Sun-riped Organic Citrus Mangoes</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* SECTION 2: About Golden Fruits */}
              <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="relative aspect-video lg:aspect-square bg-slate-100 rounded-3xl overflow-hidden shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1543157148-f68f2ea227ed?auto=format&fit=crop&w=700&q=80"
                    alt="Traceable Organic Farm Sourcing"
                    referrerPolicy="no-referrer"
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute top-4 left-4 bg-brand-green text-white font-extrabold text-[10px] uppercase px-3 py-1 rounded-full flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-brand-amber" />
                    Global G.A.P Certified Partnership
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-green dark:text-emerald-400">Our Heritage Story</span>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">Nourishing Generations with Premium Harvests</h2>
                  </div>
                  <p className="text-sm sm:text-base text-slate-650 dark:text-slate-300 leading-relaxed font-semibold">
                    Golden Fruits is your trusted destination for premium-quality fresh fruits sourced directly from the finest farms and growers. We carefully select every fruit to ensure superior freshness, taste, nutrition, and quality.
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-450 leading-relaxed">
                    Our mission is to make healthy living easier through convenient online fruit shopping and reliable delivery services. We bypass traditional slow retail markets to establish quick direct connections from orchards to gourmet consumers.
                  </p>
                  <div className="flex gap-6 pt-2">
                    <div className="space-y-1">
                      <span className="block text-3xl font-black text-brand-amber">100%</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">Pesticide Free Sourcing</span>
                    </div>
                    <div className="border-r border-slate-200 dark:border-slate-800" />
                    <div className="space-y-1">
                      <span className="block text-3xl font-black text-brand-green dark:text-emerald-400">24 Hr</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">Orchard to Box Transit</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* SECTION 3: Product Categories Section */}
              <section className="bg-brand-gray dark:bg-[#111827]/40 py-20 px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-7xl mx-auto space-y-12">
                  <div className="text-center space-y-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 block">Classified Variety</span>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white">Shop by Organic Collections</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categoriesData.map((cat) => (
                      <div
                        key={cat.id}
                        className="group relative bg-[#F8FAFC] dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                      >
                        <div className="aspect-video w-full overflow-hidden bg-slate-100 relative">
                          <img
                            src={cat.image}
                            alt={cat.name}
                            referrerPolicy="no-referrer"
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-5 space-y-3 flex-grow flex flex-col justify-between">
                          <div>
                            <h3 className="font-extrabold text-slate-850 dark:text-white text-base">{cat.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1.5">{cat.description}</p>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedCategory(cat.id);
                              setActiveView('shop');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="w-full py-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                          >
                            Explore {cat.count} Herbs
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION 4: Featured Products Section */}
              <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="flex flex-col sm:flex-row items-baseline justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-500">Curated Favorites</span>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white">Featured Organic Fruits</h2>
                  </div>
                  <button
                    onClick={() => {
                      setActiveView('shop');
                      setSelectedCategory('all');
                    }}
                    className="flex items-center gap-1 text-xs font-black text-brand-green uppercase tracking-widest hover:text-brand-amber transition-colors cursor-pointer"
                  >
                    Explore Whole Crop <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                  {productsData.filter(p => p.isFeatured).slice(0, 10).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlist.some(w => w.id === product.id)}
                      onAddToCart={(p) => handleAddToCart(p)}
                      onToggleWishlist={handleToggleWishlist}
                      onQuickView={setQuickViewProduct}
                    />
                  ))}
                </div>
              </section>

              {/* SECTION 5: Why Choose Golden Fruits */}
              <section className="bg-slate-900 text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-amber/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-green/15 rounded-full blur-3xl pointer-events-none" />

                <div className="w-full max-w-7xl mx-auto space-y-12 relative z-10">
                  <div className="text-center space-y-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-amber">Uncompromised Standard</span>
                    <h2 className="text-3xl font-black text-white">Why Epicureans Choose Golden Fruits</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                      { title: 'Premium Quality Assurance', desc: 'Individually scrutinized by hand under studio grading lights to zero blemish marks.' },
                      { title: 'Farm Fresh Sourcing', desc: 'Harvested exclusively in dry early morning periods when glucose is peaked.' },
                      { title: 'Direct Farm Partnerships', desc: 'Working without intermediaries, guaranteeing higher pay to standard organic growers.' },
                      { title: 'Fast Delivery', desc: 'Handled in thermally insulated custom coolant vessels at strict 2-4 degrees.' },
                      { title: 'Hygienic Packaging', desc: 'Packed using bio-safe individual cushion protection sleeves to prevent transit bruising.' },
                      { title: 'Customer Satisfaction', desc: 'No-questions-asked refund policy. Blemished items replaced instantly.' },
                      { title: 'Secure Payments', desc: 'Featuring SSL verified stripe integrations keeping details encrypted.' },
                      { title: 'Freshness Guarantee', desc: 'Direct compensation provided if transit delays impact sweet fruit crispness.' },
                    ].map((why, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/10 p-5 rounded-3xl space-y-3 hover:bg-white/10 transition-colors">
                        <div className="w-8 h-8 rounded-xl bg-brand-amber/20 text-brand-amber flex items-center justify-center font-bold text-xs font-mono">
                          {idx + 1}
                        </div>
                        <h3 className="font-extrabold text-white text-sm">{why.title}</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">{why.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION 6: Fruit Gift Boxes Section */}
              <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="bg-brand-green text-white rounded-[40px] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 h-auto shadow-xl">
                  <div className="space-y-4 max-w-lg">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/10 text-white font-bold text-[10px] rounded-full uppercase">
                      <Gift className="w-3 h-3 text-brand-amber" /> Executive Gifting Suite
                    </span>
                    <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white leading-none">Luxury Imported Fruit Hampers & Gift Boxes</h2>
                    <p className="text-xs md:text-sm text-emerald-100 leading-relaxed font-semibold">
                      Comes with premium hard-cover timber boxes, gold foil greeting ribbons, cards, and select luxury cultivars like gold kiwis and red pomegranates. Use coupon <strong>"GOLDEN"</strong> for $15 discount.
                    </p>
                    <button
                      onClick={() => {
                        setSelectedCategory('baskets');
                        setActiveView('shop');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-6 py-2.5 bg-brand-amber hover:bg-brand-amber/95 text-slate-950 font-extrabold text-xs uppercase rounded-xl transition-all shadow-md shadow-brand-amber/20 cursor-pointer"
                    >
                      Browse Legacy Hampers
                    </button>
                  </div>
                  <div>
                    <img
                      src="https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=500&q=80"
                      alt="Premium Wedding Hamper"
                      referrerPolicy="no-referrer"
                      className="w-72 h-72 rounded-3xl object-contain hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>

                {/* Sub Showcase list of corporate, festival, hampers products */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                  {productsData.filter(p => p.category === 'baskets').slice(0, 5).map((box) => (
                    <ProductCard
                      key={box.id}
                      product={box}
                      isWishlisted={wishlist.some(w => w.id === box.id)}
                      onAddToCart={(p) => handleAddToCart(p)}
                      onToggleWishlist={handleToggleWishlist}
                      onQuickView={setQuickViewProduct}
                    />
                  ))}
                </div>
              </section>

              {/* SECTION 7: Our Process Section */}
              <section className="bg-brand-gray dark:bg-slate-900/40 py-16 px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-7xl mx-auto space-y-12">
                  <div className="text-center space-y-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-green dark:text-emerald-400">Strict Quality Pipeline</span>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white">Our 4-Step Freshness Promise</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                      { step: '01', title: 'Carefully Source Fruits', desc: 'Direct trade specifications signed with vetted organic fruit orchards globally.' },
                      { step: '02', title: 'Quality Inspection', desc: 'Every individual batch tested for appropriate Brix sugar values, blemishes, and texture.' },
                      { step: '03', title: 'Hygienic Packaging', desc: 'Individual protective padded nests stop physical friction, packaged under sanitized atmosphere.' },
                      { step: '04', title: 'Fast Delivery', desc: 'Shipped instantly inside temperature controlled 2-4°C cool trucks direct to target doorsteps.' },
                    ].map((st, idx) => (
                      <div key={idx} className="relative bg-white dark:bg-slate-950 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-3">
                        <span className="absolute right-6 top-6 text-2xl font-black text-slate-150 dark:text-slate-800 font-mono">{st.step}</span>
                        <h3 className="font-extrabold text-sm text-slate-850 dark:text-white">{st.title}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{st.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION 8: Customer Testimonials */}
              <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="text-center space-y-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-green block">Verified Customer feedback</span>
                  <h2 className="text-3xl font-black text-slate-900 dark:text-white">What Fresh Fruit Shoppers Say</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {sampleReviews.map((rev) => (
                    <div key={rev.id} className="bg-brand-gray dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between space-y-4">
                      <p className="text-xs italic text-slate-600 dark:text-slate-300 leading-relaxed">
                        "{rev.comment}"
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          {rev.avatarUrl ? (
                            <img src={rev.avatarUrl} alt={rev.userName} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-orange-200 text-slate-800 font-extrabold text-xs flex items-center justify-center">U</div>
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 dark:text-white">{rev.userName}</p>
                          <span className="text-[10px] text-emerald-600 font-bold block">Verified Golden Basket buyer</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 9: Health Benefits Section */}
              <section className="bg-brand-amber/5 dark:bg-brand-amber/10 py-16 px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-7xl mx-auto space-y-12">
                  <div className="text-center space-y-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-green dark:text-amber-550 block">Aesthetic Anatomy of Freshness</span>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white">Empowering Health Daily</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { icon: Apple, title: 'Rich in Vitamins', desc: 'Direct organic citrus and fruits contain high vitamin profiles preventing skin oxidation.' },
                      { icon: ShieldCheck, title: 'Supports Immunity', desc: 'Polyphenols, flavonoids, and vitamin C act as natural bulletproof shield layers.' },
                      { icon: Activity, title: 'Improves Digestion', desc: 'Abundant soluble and insoluble prebiotics supporting clean daily track processes.' },
                      { icon: Sparkles, title: 'Boosts Energy', desc: 'Raw unrefined fruit sugars giving clean glycemic spikes without sugar downs.' },
                      { icon: Heart, title: 'Heart Health Care', desc: 'Loaded with potassium and cardiovascular-supportive minerals lowering sodium burdens.' },
                      { icon: Star, title: 'Natural Nutrition', desc: 'Free of chemical preservatives, artificial waxing, or dynamic synthetic ripeners.' },
                    ].map((why, idx) => {
                      const Icon = why.icon;
                      return (
                        <div key={idx} className="bg-white dark:bg-[#111827] p-5 rounded-3xl border border-slate-100 dark:border-slate-800 flex gap-4 items-start">
                          <div className="p-3 bg-brand-amber/10 text-brand-orange dark:text-brand-amber rounded-xl flex-shrink-0">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="space-y-1">
                            <h3 className="font-bold text-sm text-slate-900 dark:text-white">{why.title}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{why.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* SECTION 10: Interactive Contact Section */}
              <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12" id="contact-us-section">
                
                {/* Contact forms */}
                <div className="bg-brand-gray dark:bg-slate-900 p-6 md:p-8 rounded-[40px] border border-slate-100 dark:border-slate-800 space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-green dark:text-emerald-400 block">Dispatch Enquiry</span>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white">Get in touch with an Expert</h3>
                  </div>

                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Your Full Name</label>
                        <input
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="Liam Vance"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="growwithyashik@gmail.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Subject</label>
                      <select
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-white focus:outline-none"
                      >
                        <option>Delivery Enquiry</option>
                        <option>Corporate Partnership</option>
                        <option>Farmer Supply Proposal</option>
                        <option>Quality Complaints</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Message Detail</label>
                      <textarea
                        required
                        rows={4}
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Write details regarding bulk cargo orders, customized ribbon card preferences..."
                        className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-white focus:outline-none"
                      />
                    </div>

                    {contactSuccess && (
                      <p className="text-xs text-emerald-600 font-bold animate-pulse">
                        🎉 Enquiry successfully submitted under ID: CN-{Math.floor(Math.random() * 95000)}. Live reply sent shortly!
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 bg-emerald-700 hover:bg-emerald-850 text-white font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all shadow cursor-pointer"
                    >
                      Submit Secure Inquiry
                    </button>
                  </form>
                </div>

                {/* Interactive map coordinates, location address and WhatsApp quick dispatch */}
                <div className="flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#166534] dark:text-emerald-450 block">Golden Hub Location</span>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white">Visit Our Cold Dispatch Depot</h3>

                    <div className="space-y-3.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <div className="flex gap-2.5 items-start">
                        <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                        <div>
                          <p className="font-extrabold text-slate-900 dark:text-white">Physical Warehouse Station</p>
                          <p>458 Premium Orchard Way, Beverly Hills, California, CA 90210</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-start">
                        <Mail className="w-5 h-5 text-amber-500 flex-shrink-0" />
                        <div>
                          <p className="font-extrabold text-slate-900 dark:text-white">Email Sourcing Network</p>
                          <p>care@goldenfruits.com (Checked daily by executive director)</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-start">
                        <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
                        <div>
                          <p className="font-extrabold text-slate-900 dark:text-white">Interactive Phone Support Desk</p>
                          <p>+1 (800) G-FRUITS / Mon-Sun 6:00 AM - 10:00 PM EST</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Fully luxurious styled mock maps vector representation */}
                  <div className="relative h-[180px] rounded-[30px] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-center p-3.5 group">
                    <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80')" }} />
                    <div className="relative z-10 space-y-2">
                      <span className="inline-block px-2.5 py-1 bg-amber-500 text-slate-950 font-black text-[9px] rounded-full uppercase tracking-wider animate-bounce">Live Orchard Center</span>
                      <p className="text-xs font-black text-slate-800 dark:text-white">Sourcing coordinate map: Beverly Hills Transit station</p>
                      <a
                        href="https://maps.google.com"
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="inline-block px-4 py-2 bg-slate-900 dark:bg-emerald-700 text-white font-extrabold text-[10px] uppercase rounded-lg shadow-md hover:bg-slate-800"
                      >
                        Launch GPS Satellite Map
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp button */}
                  <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-3xl border border-emerald-100 dark:border-emerald-900 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <span className="text-[10px] font-black uppercase text-emerald-805 dark:text-emerald-400">Direct WhatsApp Dispatch Desk</span>
                      <p className="text-xs text-slate-650 dark:text-emerald-305 mt-0.5">Need custom corporate timber box logo carving? Message our design director directly.</p>
                    </div>
                    <a
                      href="https://wa.me/18004738487?text=Hello%20Golden%2520Fruits%20team"
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-md flex items-center gap-2 flex-shrink-0 cursor-pointer"
                    >
                      <span>WhatsApp Design Desk</span>
                    </a>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* VIEW: SHOP HARVEST PAGE */}
          {activeView === 'shop' && (
            <motion.div
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10"
            >
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#166534] dark:text-emerald-450 block">Orchard Depot Catalogue</span>
                <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">Fresh Fruits Master Marketplace</h1>
              </div>

              {/* Dynamic Filtering toolbar */}
              <div className="bg-[#F8FAFC] dark:bg-slate-900 p-6 rounded-[30px] border border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                
                {/* Text query searching */}
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-black text-slate-400">Direct Name Search</label>
                  <div className="flex items-center bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-xl px-3.5 py-2">
                    <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <input
                      type="text"
                      placeholder="e.g. Avocado, Orange..."
                      value={shopSearchQuery}
                      onChange={(e) => setShopSearchQuery(e.target.value)}
                      className="w-full bg-transparent text-xs text-slate-800 dark:text-white focus:outline-none px-2"
                    />
                    {shopSearchQuery && (
                      <button onClick={() => setShopSearchQuery('')} className="p-0.5 text-slate-400 hover:text-slate-750">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Category selectors */}
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-black text-slate-400">Select Collection Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-850 dark:text-white focus:outline-none"
                  >
                    <option value="all">All Fresh Fruits ({productsData.length})</option>
                    <option value="seasonal">Fresh Seasonal Fruits</option>
                    <option value="imported">Imported Specialty</option>
                    <option value="exotic">Exotic Culinary</option>
                    <option value="organic">Organic Certification</option>
                    <option value="citrus">Citrus Orange & Lemon</option>
                    <option value="tropical">Tropical Treasures</option>
                    <option value="baskets">Premium Hampers & Gift Boxes</option>
                  </select>
                </div>

                {/* Price sliding range */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] uppercase font-black text-slate-400">
                    <span>Max Basket Price</span>
                    <span className="text-slate-800 dark:text-white font-black">${maxPrice}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="200"
                    step="5"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-amber-500 h-1.5 bg-slate-200 dark:bg-slate-850 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Sorting filter options */}
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-black text-slate-400">Sorted Display Output</label>
                  <select
                    value={shopSortOption}
                    onChange={(e) => setShopSortOption(e.target.value as any)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-850 dark:text-white focus:outline-none"
                  >
                    <option value="default">Default Catalog Sorting</option>
                    <option value="price-asc">Price: Low to Royal High</option>
                    <option value="price-desc">Price: High to Budget Friendly</option>
                    <option value="rating">Top Customer Feedbacks Rating</option>
                  </select>
                </div>
              </div>

              {/* Category pills short navigations */}
              <div className="flex flex-wrap gap-2 pt-2 pb-4">
                {[
                  { label: 'All Fruits', id: 'all' },
                  { label: 'Seasonal Peak', id: 'seasonal' },
                  { label: 'Rare Imported', id: 'imported' },
                  { label: 'Exotic Culinary', id: 'exotic' },
                  { label: '100% Certified Organic', id: 'organic' },
                  { label: 'Citrus immune', id: 'citrus' },
                  { label: 'Tropical Delight', id: 'tropical' },
                  { label: 'Luxury Gift Hamper', id: 'baskets' },
                ].map((pill) => (
                  <button
                    key={pill.id}
                    onClick={() => {
                      setSelectedCategory(pill.id);
                      window.scrollTo({ top: 120, behavior: 'smooth' });
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all uppercase cursor-pointer ${
                      selectedCategory === pill.id
                        ? 'bg-[#166534] text-white'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              {/* Matched product list grid */}
              {sortedProducts.length === 0 ? (
                <div className="text-center py-24 space-y-4 border border-dashed border-slate-100 dark:border-slate-800 rounded-[40px] bg-slate-50/40 dark:bg-slate-900/10">
                  <ShoppingBag className="w-12 h-12 text-slate-350 mx-auto" />
                  <div>
                    <h3 className="font-extrabold text-slate-800 dark:text-white text-lg">No Fresh Crops Match Your Filters</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1.5">
                      We source rare seasonal harvests from premium farmers weekly. Try relaxing your filters or resetting the search word.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setShopSearchQuery('');
                      setSelectedCategory('all');
                      setMaxPrice(200);
                      setShopSortOption('default');
                    }}
                    className="px-6 py-2.5 bg-slate-800 hover:bg-slate-750 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow transition-colors cursor-pointer"
                  >
                    Reset All Orchard Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {sortedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlist.some(w => w.id === product.id)}
                      onAddToCart={(p) => handleAddToCart(p)}
                      onToggleWishlist={handleToggleWishlist}
                      onQuickView={setQuickViewProduct}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* VIEW: OUR LEGACY ABOUT PAGE */}
          {activeView === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">The Golden Standard Story</span>
                  <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-none">About Golden Fruits</h1>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">
                    Golden Fruits is your trusted destination for premium-quality fresh fruits sourced directly from the finest farms and growers. We carefully select every fruit to ensure superior freshness, taste, nutrition, and quality.
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed">
                    We started in the early spring of 2018 with a humble cluster of certified family-owned high-mountain avocado farms and Sicilian citrus growers. Recognizing that modern supermarkets take up to 2-3 weeks to stock and process fresh organic fruits on open shelving, causing dramatic nutrient oxidation and structural bruising, we pivoted to construct a direct-to-doorstep refrigerated supply grid. 
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed">
                    By coordinating early morning harvest logs and storing crops under state-of-the-art cold-chain isolation, we guarantee a pristine, delicious eating experience which elevates everyday well-being.
                  </p>
                </div>

                <div className="relative h-[380px] sm:h-[450px] rounded-[40px] overflow-hidden border border-slate-100 dark:border-slate-850 shadow-lg bg-slate-100 flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&w=700&q=80"
                    alt="Traceable Organic Chest Packing"
                    referrerPolicy="no-referrer"
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                    <div>
                      <p className="text-white text-xs font-extrabold uppercase">Est. California 2018</p>
                      <p className="text-white text-lg font-black mt-1">Certified Sustainable Trade Partnerships</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sourcing values */}
              <div className="bg-[#F8FAFC] dark:bg-slate-900 py-16 px-6 sm:px-12 rounded-[50px] space-y-10">
                <div className="text-center space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#166534] dark:text-emerald-450">Traceable Ethics</span>
                  <h2 className="text-2xl font-black text-slate-850 dark:text-white">Our Crop Sourcing Pillars</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div className="space-y-3 p-4 bg-white dark:bg-slate-950 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                    <span className="text-4xl text-emerald-600 block">🌾</span>
                    <h3 className="font-extrabold text-slate-850 dark:text-white">Zero-Preservative Integrity</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Absolutely zero artificial coloring sprays, dynamic sulfur dioxide treatments, or chemical synthetic waxing. The skin is 100% natural and edible where appropriate.
                    </p>
                  </div>

                  <div className="space-y-3 p-4 bg-white dark:bg-slate-950 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                    <span className="text-4xl text-amber-500 block">🤝</span>
                    <h3 className="font-extrabold text-slate-850 dark:text-white text-base">Direct grower trade contracts</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      We offer up to 40% higher direct acquisition rates to family cultivators, helping stabilize farming incomes and inspiring long-term ecological agricultural investments.
                    </p>
                  </div>

                  <div className="space-y-3 p-4 bg-white dark:bg-slate-950 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                    <span className="text-4xl text-orange-550 block">❄️</span>
                    <h3 className="font-extrabold text-slate-850 dark:text-white">Isothermal Cold-Chain</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Our custom delivery fleet operates strictly at isolated moisture and cooling standards ensuring vitamin retention rates stay peaked.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW: CONTACT US */}
          {activeView === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16"
            >
              <div className="space-y-3 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 block">Support Desk & Office Depot</span>
                <h1 className="text-4xl font-black text-slate-900 dark:text-white">Connect with Support Channels</h1>
              </div>

              {/* Reuse Contact widget */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start" id="contact-page-content-grid">
                
                {/* Contact form */}
                <div className="bg-[#F8FAFC] dark:bg-slate-900 p-6 md:p-8 rounded-[40px] border border-slate-100 dark:border-slate-800 space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#166534] block">Dispatch Enquiry</span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Get in touch with an Expert</h3>
                  </div>

                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Your Full Name</label>
                        <input
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="Liam Vance"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="growwithyashik@gmail.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Subject</label>
                      <select
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-850 dark:text-white focus:outline-none"
                      >
                        <option>Delivery Enquiry</option>
                        <option>Corporate Partnership</option>
                        <option>Farmer Supply Proposal</option>
                        <option>Quality Complaints</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Message Detail</label>
                      <textarea
                        required
                        rows={4}
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Write details regarding bulk cargo orders, customized ribbon card preferences..."
                        className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-850 dark:text-white focus:outline-none"
                      />
                    </div>

                    {contactSuccess && (
                      <p className="text-xs text-emerald-600 font-bold animate-pulse">
                        🎉 Enquiry successfully submitted under ID: CN-{Math.floor(Math.random() * 95005)}. Live reply sent shortly!
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 bg-emerald-700 hover:bg-emerald-850 text-white font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all shadow cursor-pointer"
                    >
                      Submit Secure Inquiry
                    </button>
                  </form>
                </div>

                {/* Sourcing location side panel details */}
                <div className="flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#166534] block">Golden Hub Location</span>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white">Visit Our Cold Dispatch Depot</h3>

                    <div className="space-y-3.5 text-xs font-semibold text-slate-500 dark:text-slate-405">
                      <div className="flex gap-2.5 items-start">
                        <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                        <div>
                          <p className="font-extrabold text-slate-900 dark:text-white">Physical Warehouse Station</p>
                          <p>458 Premium Orchard Way, Beverly Hills, California, CA 90210</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-start">
                        <Mail className="w-5 h-5 text-amber-500 flex-shrink-0" />
                        <div>
                          <p className="font-extrabold text-slate-900 dark:text-white">Email Sourcing Network</p>
                          <p>care@goldenfruits.com (Checked daily by executive director)</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-start">
                        <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
                        <div>
                          <p className="font-extrabold text-slate-900 dark:text-white">Interactive Phone Support Desk</p>
                          <p>+1 (800) G-FRUITS / Mon-Sun 6:00 AM - 10:00 PM EST</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Styled mock map representation */}
                  <div className="relative h-[220px] rounded-[30px] overflow-hidden border border-slate-100 dark:border-slate-805 shadow-sm bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-center p-3.5 group">
                    <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-705" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80')" }} />
                    <div className="relative z-10 space-y-2">
                      <span className="inline-block px-2.5 py-1 bg-amber-500 text-slate-950 font-black text-[9px] rounded-full uppercase tracking-wider animate-bounce">Live Orchard Center</span>
                      <p className="text-xs font-black text-slate-800 dark:text-white">Sourcing coordinate map: Beverly Hills Transit station</p>
                      <a
                        href="https://maps.google.com"
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="inline-block px-4 py-2 bg-slate-900 dark:bg-emerald-700 text-white font-extrabold text-[10px] uppercase rounded-lg shadow-md hover:bg-slate-800"
                      >
                        Launch GPS Satellite Map
                      </a>
                    </div>
                  </div>

                  {/* Direct WhatsApp connection button */}
                  <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-3xl border border-emerald-100 dark:border-emerald-900 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <span className="text-[10px] font-black uppercase text-emerald-805 dark:text-emerald-400">Direct WhatsApp Dispatch Desk</span>
                      <p className="text-xs text-slate-650 dark:text-emerald-305 mt-0.5">Need custom corporate timber box logo carving? Message our design director directly.</p>
                    </div>
                    <a
                      href="https://wa.me/18004738487?text=Hello%20Golden%2520Fruits%20team"
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-md flex items-center gap-2 flex-shrink-0 cursor-pointer"
                    >
                      <span>WhatsApp Design Desk</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW: USER ACC VIP DASHBOARD */}
          {activeView === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
            >
              <Dashboard
                orders={orders}
                wishlist={wishlist}
                onRemoveWishlist={handleToggleWishlist}
                onQuickView={setQuickViewProduct}
                currentUser={userProfile}
                onUpdateUser={(name, email) => {
                  setUserProfile({ name, email });
                  addToast(`VIP Account information updated for "${name}"! 👑`, 'success');
                }}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Cart sliding sidebar drawer */}
      <CartSidebar
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
        couponCode={coupon}
        setCouponCode={setCoupon}
        discountValue={discountRate}
        couponError={couponError}
        applyCoupon={applyCouponCode}
      />

      {/* Secure checkout overlay modal */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cart}
        couponApplied={coupon}
        discountRate={discountRate}
        onOrderPlaced={handleOrderPlaced}
        clearCart={() => setCart([])}
      />

      {/* Deep product quick-view & detailed specifications module */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        isWishlisted={quickViewProduct ? wishlist.some((w) => w.id === quickViewProduct.id) : false}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        reviews={quickViewProduct ? (allReviews[quickViewProduct.id] || []) : []}
        onAddReview={(pid, rev) => handleAddReview(pid, rev)}
      />

      {/* Premium footer */}
      <Footer
        onNavigate={(v) => {
          setActiveView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSubscribeNewsletter={handleSubscribeNewsletter}
      />

      {/* Premium WhatsApp Floating Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-6 right-6 z-[99]"
      >
        <div className="relative group">
          {/* Pulsing indicator background */}
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-20 animate-ping pointer-events-none" />

          {/* Elegant Tooltip overlay */}
          <div className="absolute bottom-16 right-0 scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 origin-bottom-right pointer-events-none whitespace-nowrap z-50">
            <div className="bg-slate-900 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-xl border border-slate-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Orchard Fresh Support: 9074279848
            </div>
            {/* Custom arrow tooltip hook */}
            <div className="w-3 h-3 bg-slate-900 border-r border-b border-slate-800 rotate-45 absolute -bottom-1.5 right-6"></div>
          </div>

          {/* Main Link/Button */}
          <a
            href="https://wa.me/919074279848?text=Hello%20Golden%20Fruits!%20I%20am%20interested%20in%20fresh%2520fruits%20delivery%20and%20gifting%20boxes."
            target="_blank"
            referrerPolicy="no-referrer"
            rel="noopener noreferrer"
            className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba56] text-white rounded-full flex items-center justify-center shadow-xl shadow-emerald-500/35 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
            title="Chat with us on WhatsApp"
            id="whatsapp-floating-btn"
          >
            {/* Official premium WhatsApp high fidelity inline vector asset */}
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.031 2c-5.51 0-9.99 4.479-9.99 9.99 0 2.08.636 4.022 1.733 5.64L2 22l4.526-1.462c1.554.966 3.38 1.482 5.503 1.482 5.51 0 9.99-4.48 9.99-9.99C22.02 6.478 17.54 2 12.03 2zm4.7 12.924c-.195-.1-.195-.1-1.123-.556-.252-.123-.435-.184-.616.082-.18.267-.708.887-.868 1.071-.16.184-.321.204-.616.05-.295-.15-1.25-.46-2.383-1.47-.88-.785-1.475-1.758-1.648-2.054-.173-.296-.018-.456.13-.604.134-.134.296-.347.444-.52.15-.174.198-.297.297-.495.1-.197.05-.371-.026-.52-.075-.15-.616-1.482-.844-2.03-.222-.53-.448-.46-.616-.46-.16 0-.342-.02-.522-.02-.18 0-.476.068-.725.337-.248.27-.95.928-.95 2.264s.97 2.628 1.107 2.81c.137.18 1.902 2.882 4.608 4.04.643.276 1.144.442 1.536.566.608.193 1.16.166 1.6.1.49-.074 1.503-.615 1.716-1.21.213-.595.213-1.104.15-1.21-.064-.105-.236-.156-.432-.26z"/>
            </svg>
          </a>
        </div>
      </motion.div>
    </div>
  );
}
