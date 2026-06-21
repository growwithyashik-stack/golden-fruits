/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, ArrowRight, Tag, Truck, Ticket } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
  couponCode: string;
  setCouponCode: (code: string) => void;
  discountValue: number;
  couponError: string;
  applyCoupon: (code: string) => void;
}

export default function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
  couponCode,
  setCouponCode,
  discountValue,
  couponError,
  applyCoupon,
}: CartSidebarProps) {
  const [promoInput, setPromoInput] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const FREE_SHIPPING_THRESHOLD = 50;
  const deliveryCharge = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 4.99;
  
  // Calculate discount (could be percentage or flat based on custom codes)
  let actualDiscount = 0;
  if (discountValue > 0) {
    if (discountValue < 1) {
      // It is a percentage
      actualDiscount = subtotal * discountValue;
    } else {
      // It is flat value
      actualDiscount = Math.min(subtotal, discountValue);
    }
  }

  const grandTotal = Math.max(0, subtotal - actualDiscount + deliveryCharge);
  const progressToFreeShipping = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const distanceToFree = FREE_SHIPPING_THRESHOLD - subtotal;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    applyCoupon(promoInput.toUpperCase().trim());
    setPromoInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop screen */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-xs cursor-pointer"
          />

          {/* Sliding Cart Chest */}
          <div className="absolute inset-y-0 right-0 max-w-md w-full flex">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
              className="w-full bg-white dark:bg-slate-950 shadow-2xl flex flex-col h-full border-l border-slate-100 dark:border-slate-800"
              id="cart-sidebar-panel"
            >
              {/* Header section */}
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
                <div className="flex items-center gap-2">
                  <Ticket className="w-5 h-5 text-emerald-600 animate-pulse" />
                  <h2 className="text-lg font-bold text-slate-800 dark:text-white">Your Fresh Basket</h2>
                  <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-black px-2 py-0.5 rounded-full">
                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-full hover:scale-105 transition-all cursor-pointer"
                  id="close-cart-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free delivery milestone tracker */}
              {subtotal > 0 && (
                <div className="p-5 bg-amber-500/5 dark:bg-amber-500/10 border-b border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Truck className="w-4 h-4 text-amber-500 animate-bounce" />
                    {distanceToFree > 0 ? (
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        Add <strong className="text-amber-500">${distanceToFree.toFixed(2)}</strong> more for <strong>FREE Premium Shipping!</strong>
                      </span>
                    ) : (
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        Hooray! You qualify for FREE Golden Shipping! 🎉
                      </span>
                    )}
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 rounded-full ${
                        distanceToFree <= 0 ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${progressToFreeShipping}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Items feed */}
              <div className="flex-grow p-6 overflow-y-auto space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-600">
                      <Truck className="w-10 h-10" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-800 dark:text-slate-100">Your basket is empty</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
                        Browse our delicious collection of premium imported and seasonal fruits to start nourishing your health.
                      </p>
                    </div>
                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 bg-emerald-700 text-white rounded-xl text-xs font-bold hover:bg-emerald-800 transition-colors shadow cursor-pointer"
                    >
                      Browse All Fruits
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-4 bg-slate-50 dark:bg-slate-900/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-800"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                      />
                      <div className="flex-grow min-w-0">
                        <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider block mb-0.5">
                          {item.product.category}
                        </span>
                        <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100 truncate">
                          {item.product.name}
                        </h4>
                        <span className="text-xs text-slate-400 block mb-1">
                          {item.product.unit} (unit price: ${item.product.price.toFixed(2)})
                        </span>
                        
                        <div className="flex items-center justify-between">
                          {/* Qty edit */}
                          <div className="flex items-center border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl overflow-hidden h-7">
                            <button
                              onClick={() => {
                                if (item.quantity === 1) onRemoveItem(item.product.id);
                                else onUpdateQty(item.product.id, item.quantity - 1);
                              }}
                              className="px-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors h-full cursor-pointer flex items-center"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 font-bold text-xs text-slate-800 dark:text-slate-100">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                              className="px-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors h-full cursor-pointer flex items-center"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm font-black text-slate-800 dark:text-white">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-slate-300 hover:text-red-500 hover:scale-110 p-1.5 rounded-full hover:bg-red-50 dark:hover:bg-red-950/20 transition-all cursor-pointer"
                        title="Delete product"
                        id={`delete-cart-item-${item.product.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Bottom calculations & Checkout actions */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/30 space-y-4">
                  {/* Promo system integration */}
                  <form onSubmit={handleApplyPromo} className="space-y-1 bg-white dark:bg-slate-950 p-2 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-amber-500 ml-2" />
                      <input
                        type="text"
                        placeholder="Apply promo e.g. FRESH20, GOLDEN"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className="flex-grow px-2 py-1.5 focus:outline-none text-xs bg-transparent dark:text-white uppercase font-bold"
                      />
                      <button
                        type="submit"
                        className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white dark:bg-emerald-700 dark:hover:bg-emerald-600 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {couponCode && (
                      <div className="flex items-center justify-between text-[11px] font-bold text-emerald-600 px-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                        <span className="flex items-center gap-1">🎟️ Promo Active: "{couponCode}"</span>
                        <button
                          type="button"
                          onClick={() => applyCoupon('')}
                          className="text-slate-400 hover:text-red-500 font-normal cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                    {couponError && (
                      <p className="text-[10px] text-red-500 font-semibold px-2 pt-1">
                        ⚠️ {couponError}
                      </p>
                    )}
                  </form>

                  {/* Pricing Rows */}
                  <div className="space-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <div className="flex justify-between">
                      <span>Fruit Selection Subtotal</span>
                      <span className="text-slate-850 font-bold">${subtotal.toFixed(2)}</span>
                    </div>
                    {actualDiscount > 0 && (
                      <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                        <span>Campaign Code Discount</span>
                        <span>-${actualDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Hygienic Transit & Shipping</span>
                      <span className="text-slate-850 font-bold">
                        {deliveryCharge === 0 ? 'FREE' : `$${deliveryCharge.toFixed(2)}`}
                      </span>
                    </div>
                    
                    {/* Notes Box */}
                    <textarea
                      placeholder="Special delivery instructions, custom gift message wrapper note etc..."
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      className="w-full text-xs p-3.5 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
                      rows={2}
                    />

                    <div className="flex justify-between text-base font-black text-slate-900 dark:text-white pt-3 border-t border-slate-100 dark:border-slate-800">
                      <span>Grand Total</span>
                      <span>${grandTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Primary Trigger button */}
                  <button
                    onClick={onProceedToCheckout}
                    className="w-full flex items-center justify-center gap-2.5 h-[52px] bg-emerald-700 hover:bg-emerald-800 text-white font-black text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.01] cursor-pointer"
                    id="checkout-trigger-btn"
                  >
                    <span>Proceed to Secure Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
