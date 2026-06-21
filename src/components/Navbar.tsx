/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { Product } from '../types';
import { ShoppingBag, Heart, Search, Sun, Moon, Sparkles, Navigation, ShieldCheck, HelpCircle, X, Menu, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onNavigate: (view: 'home' | 'shop' | 'about' | 'contact' | 'dashboard') => void;
  activeView: 'home' | 'shop' | 'about' | 'contact' | 'dashboard';
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  allProducts: Product[];
  onSelectSearchResult: (product: Product) => void;
  currentUser: { name: string; email: string };
}

export default function Navbar({
  onNavigate,
  activeView,
  cartCount,
  wishlistCount,
  onOpenCart,
  darkMode,
  onToggleDarkMode,
  allProducts,
  onSelectSearchResult,
  currentUser,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filter matching search queries
  const matchingProducts = searchQuery.trim()
    ? allProducts.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSearchSelect = (product: Product) => {
    onSelectSearchResult(product);
    setSearchQuery('');
    setSearchOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-900 transition-colors">
      {/* Upper Micro banner */}
      <div className="bg-[#166534] text-white text-center py-1.5 px-4 text-[11px] font-bold tracking-wider flex items-center justify-center gap-1.5 flex-wrap">
        <Sparkles className="w-3 h-3 text-amber-400 animate-spin" />
        <span>LIMITED-TIME PROMO: Use Coupon <strong>"FRESH20"</strong> for 20% off all seasonal fruits! Sourced Fresh daily.</span>
        <span className="hidden md:inline px-1 border-l border-white/50" />
        <span className="flex items-center gap-1 text-white/90">
          <PhoneCall className="w-3 h-3" /> Call Delivery Desk: +1 (800) G-FRUITS
        </span>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Brand Logo Group */}
          <div className="flex items-center gap-8">
            <div
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2.5 cursor-pointer group"
              id="brand-logo-nav"
            >
              <div className="w-10 h-10 bg-brand-amber rounded-full flex items-center justify-center shadow-md shadow-amber-500/10 group-hover:scale-105 transition-transform">
                <div className="w-5 h-5 bg-white rounded-full opacity-35"></div>
              </div>
              <div className="leading-tight">
                <span className="text-2xl font-extrabold tracking-tight text-brand-green dark:text-emerald-400">
                  Golden<span className="text-brand-amber">Fruits</span>
                </span>
                <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] font-bold block">
                  The Harvest Selection
                </span>
              </div>
            </div>

            {/* Desktop Navigation list */}
            <div className="hidden lg:flex items-center gap-8">
              {[
                { label: 'Home Orchard', view: 'home' },
                { label: 'Shop Harvest', view: 'shop' },
                { label: 'Our Legacy', view: 'about' },
                { label: 'Contact', view: 'contact' },
              ].map((tab) => (
                <button
                  key={tab.view}
                  onClick={() => onNavigate(tab.view as any)}
                  className={`text-xs uppercase tracking-[0.15em] font-extrabold pb-1 transition-all cursor-pointer ${
                    activeView === tab.view
                      ? 'text-brand-green dark:text-emerald-400 border-b-2 border-brand-amber'
                      : 'text-slate-650 dark:text-slate-350 hover:text-brand-amber'
                  }`}
                  id={`nav-link-${tab.view}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Icons action shelf */}
          <div className="flex items-center gap-3">
            {/* Search toggler bar */}
            <div className="relative">
              {!searchOpen ? (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900 rounded-full transition-colors cursor-pointer"
                  title="Search products"
                  id="search-open-btn"
                >
                  <Search className="w-5 h-5" />
                </button>
              ) : (
                <div className="flex items-center bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full px-3.5 py-1.5 w-48 sm:w-64 relative">
                  <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Search e.g. Mango, Kiwi..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent text-xs text-slate-800 dark:text-white focus:outline-none px-2 py-0.5"
                    autoFocus
                  />
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSearchOpen(false);
                    }}
                    className="p-0.5 text-slate-400 hover:text-slate-650 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>

                  {/* Dropdown with results */}
                  {searchQuery.trim() && (
                    <div className="absolute top-12 left-0 right-0 bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-900 rounded-2xl shadow-2xl overflow-hidden p-2 space-y-1.5 z-50">
                      <span className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 block px-2 mb-1">
                        Matching Crops ({matchingProducts.length})
                      </span>
                      {matchingProducts.length === 0 ? (
                        <span className="text-xs text-slate-400 block px-2 py-1.5 italic">No products match.</span>
                      ) : (
                        matchingProducts.slice(0, 5).map((p) => (
                          <div
                            key={p.id}
                            onClick={() => handleSearchSelect(p)}
                            className="flex items-center gap-3 p-1.5 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-xl cursor-pointer transition-colors"
                          >
                            <img src={p.image} alt={p.name} className="w-8 h-8 rounded-lg object-cover" />
                            <div className="min-w-0 flex-grow">
                              <span className="block text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{p.name}</span>
                              <span className="text-[10px] text-slate-400 font-bold">${p.price.toFixed(2)}</span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Dark/Light mode toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900 rounded-full transition-colors cursor-pointer"
              title="Toggle theme view"
              id="theme-toggler-btn"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Dashboard shortcut routing */}
            <button
              onClick={() => onNavigate('dashboard')}
              className={`p-2.5 text-slate-500 hover:text-orange-550 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900 rounded-full transition-colors cursor-pointer ${
                activeView === 'dashboard' ? 'text-amber-500 fill-amber-500 bg-amber-500/5' : ''
              }`}
              title="User account area"
              id="account-dashboard-nav"
            >
              <span className="relative flex items-center justify-center">
                <span className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center text-[10px] font-black uppercase">
                  {currentUser.name ? currentUser.name[0] : 'U'}
                </span>
              </span>
            </button>

            {/* Saved products shortlist badge */}
            <button
              onClick={() => onNavigate('dashboard')}
              className="p-2.5 text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900 rounded-full transition-colors cursor-pointer relative"
              title="Saved items list"
              id="wishlist-nav-trigger"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber-500 text-slate-950 font-black text-[9px] rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart summary badge trigger */}
            <button
              onClick={onOpenCart}
              className="p-2 px-3.5 bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-850 dark:hover:bg-emerald-800 text-white font-bold text-xs rounded-full flex items-center gap-2 shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer relative"
              title="View basket drawer"
              id="cart-nav-trigger"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Basket</span>
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-[10px]">
                {cartCount}
              </span>
            </button>

            {/* Mobile menu drawer trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-500 hover:text-slate-905 dark:text-slate-400 rounded-lg focus:outline-none cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile panel tray */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-2">
          {[
            { label: 'Home Orchard', view: 'home' },
            { label: 'Shop Harvest', view: 'shop' },
            { label: 'Our Legacy', view: 'about' },
            { label: 'Contact', view: 'contact' },
            { label: 'My VIP Dashboard', view: 'dashboard' },
          ].map((tab) => (
            <button
              key={tab.view}
              onClick={() => {
                onNavigate(tab.view as any);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl font-bold text-xs tracking-wider uppercase block ${
                activeView === tab.view
                  ? 'bg-amber-500/10 text-amber-500'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
