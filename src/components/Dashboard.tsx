/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OrderTrack, Product } from '../types';
import { User, ShoppingBag, Heart, ArrowRight, Settings, Eye, RefreshCw, Calendar, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardProps {
  orders: OrderTrack[];
  wishlist: Product[];
  onRemoveWishlist: (p: Product) => void;
  onQuickView: (p: Product) => void;
  currentUser: { name: string; email: string };
  onUpdateUser: (name: string, email: string) => void;
}

export default function Dashboard({
  orders,
  wishlist,
  onRemoveWishlist,
  onQuickView,
  currentUser,
  onUpdateUser,
}: DashboardProps) {
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: currentUser.name, email: currentUser.email });

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser(profileForm.name, profileForm.email);
    setEditingProfile(false);
  };

  return (
    <div className="space-y-8" id="dashboard-container">
      {/* Dynamic Profile Hub */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-600/15 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center gap-5 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black text-2xl shadow-lg">
            {profileForm.name ? profileForm.name[0].toUpperCase() : 'U'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl md:text-2xl font-black tracking-tight">{currentUser.name}</h2>
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Golden VIP Club
              </span>
            </div>
            <p className="text-xs text-slate-300 font-medium">{currentUser.email}</p>
          </div>
        </div>

        {/* Edit profile frame Toggle */}
        <div className="relative z-10 w-full md:w-auto">
          {!editingProfile ? (
            <button
              onClick={() => setEditingProfile(true)}
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/10 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer w-full md:w-auto"
            >
              <Settings className="w-4 h-4" />
              Manage Account Information
            </button>
          ) : (
            <form onSubmit={handleProfileSave} className="bg-white/5 p-4 rounded-2xl border border-white/10 w-full space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Profile Full Name"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="bg-slate-800 text-white border border-slate-700 rounded-xl px-3 py-1.5 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none"
                  required
                />
                <input
                  type="email"
                  placeholder="Profile Email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="bg-slate-800 text-white border border-slate-700 rounded-xl px-3 py-1.5 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 text-[10px]">
                <button
                  type="button"
                  onClick={() => setEditingProfile(false)}
                  className="text-slate-400 hover:text-white"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  className="bg-amber-500 text-slate-900 font-black px-3 py-1.5 rounded-lg"
                >
                  Save Profile
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Grid: Order History vs Wishlist list */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: Real trackable orders */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-black text-slate-800 dark:text-white flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-600" />
            Active Crop Dispatches ({orders.length})
          </h3>

          {orders.length === 0 ? (
            <div className="border border-dashed border-slate-200 dark:border-slate-800 p-8 rounded-3xl text-center space-y-3 bg-white dark:bg-slate-950">
              <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-600">No active orders placed inside this session.</p>
              <p className="text-xs text-slate-400">Your future selected organic hampers are processed instantly here.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((or) => (
                <div
                  key={or.id}
                  className="bg-[#F8FAFC] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/50 dark:border-slate-800 pb-3">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">ID Reference Code</span>
                      <span className="text-sm font-black text-slate-900 dark:text-white">{or.id}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Order Date</span>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {or.date}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Spent</span>
                      <span className="text-sm font-black text-slate-900 dark:text-amber-400">${or.total.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Logistics Status</span>
                      <span className="bg-amber-100 dark:bg-amber-950/60 text-amber-850 dark:text-amber-400 font-black text-[11px] px-2.5 py-1 rounded-full border border-amber-200">
                        {or.status}
                      </span>
                    </div>
                  </div>

                  {/* Items selected detail */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Itemized basket</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {or.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between p-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
                          <span className="font-semibold text-slate-700 dark:text-slate-300 truncate">{it.productName}</span>
                          <span className="font-extrabold text-slate-900 dark:text-white flex-shrink-0">Qty: {it.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step visual graphics */}
                  <div className="pt-2 border-t border-slate-200/50 dark:border-slate-800">
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold mb-2">
                      <span>Harvest Inspection</span>
                      <span>Transit Hub</span>
                      <span>Your Doorstep</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="flex-grow h-1.5 bg-emerald-600 rounded-full" />
                      <div className="flex-grow h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full" />
                      <div className="flex-grow h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right column: Wishlist items */}
        <div className="space-y-4">
          <h3 className="text-lg font-black text-slate-800 dark:text-white flex items-center gap-2">
            <Heart className="w-5 h-5 text-amber-500 fill-amber-500" />
            Saved Desires ({wishlist.length})
          </h3>

          {wishlist.length === 0 ? (
            <div className="border border-dashed border-slate-200 dark:border-slate-800 p-8 rounded-3xl text-center space-y-3 bg-white dark:bg-slate-950">
              <Heart className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-400">Save healthy fruit collections during shopping to access them here.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 bg-white dark:bg-[#111827] border border-slate-100 dark:border-slate-800 rounded-2xl hover:shadow-md transition-shadow"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-xl object-cover flex-shrink-0 cursor-pointer"
                    onClick={() => onQuickView(item)}
                  />
                  <div className="flex-grow min-w-0">
                    <h4
                      className="font-bold text-sm text-slate-800 dark:text-slate-100 truncate cursor-pointer hover:text-amber-500"
                      onClick={() => onQuickView(item)}
                    >
                      {item.name}
                    </h4>
                    <span className="text-xs text-slate-400 block">${item.price.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onQuickView(item)}
                      className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                      title="Inspect specs"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onRemoveWishlist(item)}
                      className="text-red-400 hover:text-red-600 p-1.5 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg cursor-pointer"
                      title="Delete from list"
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
