/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CartItem, OrderTrack } from '../types';
import { X, ShieldCheck, CreditCard, Sparkles, CheckCircle2, ShoppingBag, Truck, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  couponApplied: string;
  discountRate: number;
  onOrderPlaced: (order: OrderTrack) => void;
  clearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  couponApplied,
  discountRate,
  onOrderPlaced,
  clearCart,
}: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    zip: '',
    optWhatsapp: true,
  });
  const [paymentForm, setPaymentForm] = useState({
    method: 'card', // card, cod, paypal
    cardNumber: '4111 2222 3333 4444',
    cardExpiry: '12/28',
    cardCvc: '123',
    cardName: '',
  });
  const [placedOrderInfo, setPlacedOrderInfo] = useState<OrderTrack | null>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const FREE_SHIPPING_THRESHOLD = 50;
  const deliveryCharge = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 4.99;
  
  let actualDiscount = 0;
  if (discountRate > 0) {
    if (discountRate < 1) {
      actualDiscount = subtotal * discountRate;
    } else {
      actualDiscount = Math.min(subtotal, discountRate);
    }
  }

  const grandTotal = subtotal - actualDiscount + deliveryCharge;

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!shippingForm.fullName || !shippingForm.email || !shippingForm.phone || !shippingForm.street || !shippingForm.city || !shippingForm.zip) {
        return;
      }
      setStep(2);
    } else if (step === 2) {
      // Simulate placing order
      const randomId = `GF-${Math.floor(100000 + Math.random() * 900000)}`;
      const newOrder: OrderTrack = {
        id: randomId,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Order Placed',
        items: cartItems.map((item) => ({
          productName: item.product.name,
          quantity: item.quantity,
        })),
        total: grandTotal,
      };

      setPlacedOrderInfo(newOrder);
      onOrderPlaced(newOrder);
      setStep(3);
      clearCart();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative bg-white dark:bg-slate-950 w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row my-8"
          id="checkout-modal-container"
        >
          {/* Close trigger - hide on last step */}
          {step !== 3 && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 text-slate-400 hover:text-slate-800 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-full hover:scale-105 transition-all cursor-pointer"
              id="close-checkout-modal"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          {/* Left / Top display: Basket details overview */}
          <div className="w-full md:w-5/12 bg-slate-50 dark:bg-slate-900/60 p-6 md:p-8 flex flex-col justify-between border-r border-slate-100 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2 mb-6 text-amber-500 dark:text-amber-400">
                <ShieldCheck className="w-5 h-5" />
                <span className="font-bold text-xs uppercase tracking-wider">Golden Secure Gateway</span>
              </div>

              {step !== 3 ? (
                <>
                  <h3 className="text-lg font-black text-slate-800 dark:text-white mb-4">Summary of Freshness</h3>
                  <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2 mb-6">
                    {cartItems.map((item) => (
                      <div key={item.product.id} className="flex gap-3 text-xs items-center">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <div className="flex-grow min-w-0">
                          <h4 className="font-bold text-slate-700 dark:text-slate-300 truncate">{item.product.name}</h4>
                          <span className="text-slate-400 block">{item.quantity} × ${item.product.price.toFixed(2)}</span>
                        </div>
                        <span className="font-bold text-slate-800 dark:text-white">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <div className="flex justify-between">
                      <span>Item Selection</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    {couponApplied && (
                      <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                        <span>Campaign: "{couponApplied}"</span>
                        <span>-${actualDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Safe Transit Shipping</span>
                      <span>{deliveryCharge === 0 ? 'FREE' : `$${deliveryCharge.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between text-base font-black text-slate-900 dark:text-white pt-3 border-t border-slate-200 dark:border-slate-800">
                      <span>Grand Total</span>
                      <span>${grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="h-full flex flex-col justify-center text-center py-6 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-800 dark:text-white">Freshness Dispatched!</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                      Your premium harvest is being inspected under farm-fresh regulations.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="text-[10px] text-slate-400 text-center pt-6 leading-relaxed">
              Premium Fresh Fruit Delivery brand authorized by farm guidelines. Certified hygienic packaging and state-of-the-art cold supply logistics.
            </div>
          </div>

          {/* Right / Bottom display: Multi-step interactive flow */}
          <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between">
            {step === 1 && (
              <form onSubmit={handleNextStep} className="space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 uppercase tracking-widest font-bold mb-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" /> Step 1 of 2
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Secure Golden Delivery Details</h3>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Full Delivery Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Liam Vance"
                      value={shippingForm.fullName}
                      onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
                      className="w-full text-xs px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:text-white bg-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="growwithyashik@gmail.com"
                        value={shippingForm.email}
                        onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                        className="w-full text-xs px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:text-white bg-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Transit Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="+33 (06) 124-7890"
                        value={shippingForm.phone}
                        onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                        className="w-full text-xs px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:text-white bg-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Delivery Street Address</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 458 Premium Orchard Way, Villa 9"
                      value={shippingForm.street}
                      onChange={(e) => setShippingForm({ ...shippingForm, street: e.target.value })}
                      className="w-full text-xs px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:text-white bg-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">City</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Los Angeles"
                        value={shippingForm.city}
                        onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                        className="w-full text-xs px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:text-white bg-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Zip / Postal Code</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 90025"
                        value={shippingForm.zip}
                        onChange={(e) => setShippingForm({ ...shippingForm, zip: e.target.value })}
                        className="w-full text-xs px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:text-white bg-transparent"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer pt-2 select-none">
                    <input
                      type="checkbox"
                      checked={shippingForm.optWhatsapp}
                      onChange={(e) => setShippingForm({ ...shippingForm, optWhatsapp: e.target.checked })}
                      className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                    />
                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                      Send me delivery progress and tracking codes on WhatsApp
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 font-bold rounded-xl text-xs transition-colors shadow-md mt-4 cursor-pointer"
                  id="checkout-step-1-btn"
                >
                  Proceed to Secure Premium Payment
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleNextStep} className="space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 uppercase tracking-widest font-bold mb-1">
                    <CreditCard className="w-3.5 h-3.5 text-amber-500" /> Step 2 of 2
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Secure Direct Payments</h3>
                </div>

                {/* Gateway channels */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentForm({ ...paymentForm, method: 'card' })}
                    className={`p-3 border rounded-xl flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                      paymentForm.method === 'card'
                        ? 'border-amber-500 bg-amber-500/5 text-amber-600 font-bold'
                        : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 text-slate-500'
                    }`}
                  >
                    <CreditCard className="w-5 h-5" />
                    <span className="text-[10px]">Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentForm({ ...paymentForm, method: 'cod' })}
                    className={`p-3 border rounded-xl flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                      paymentForm.method === 'cod'
                        ? 'border-amber-500 bg-amber-500/5 text-amber-600 font-bold'
                        : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 text-slate-500'
                    }`}
                  >
                    <Truck className="w-5 h-5" />
                    <span className="text-[10px]">COD (Free)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentForm({ ...paymentForm, method: 'paypal' })}
                    className={`p-3 border rounded-xl flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                      paymentForm.method === 'paypal'
                        ? 'border-amber-500 bg-amber-500/5 text-amber-600 font-bold'
                        : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 text-slate-500'
                    }`}
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span className="text-[10px]">PayPal</span>
                  </button>
                </div>

                {paymentForm.method === 'card' && (
                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Card Holder Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Liam Vance"
                        value={paymentForm.cardName}
                        onChange={(e) => setPaymentForm({ ...paymentForm, cardName: e.target.value })}
                        className="w-full text-xs px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:text-white bg-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Credit Card Number</label>
                      <input
                        type="text"
                        required
                        placeholder="4111 2222 3333 4444"
                        value={paymentForm.cardNumber}
                        onChange={(e) => setPaymentForm({ ...paymentForm, cardNumber: e.target.value })}
                        className="w-full text-xs px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:text-white bg-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Expiry Date</label>
                        <input
                          type="text"
                          required
                          placeholder="MM/YY"
                          value={paymentForm.cardExpiry}
                          onChange={(e) => setPaymentForm({ ...paymentForm, cardExpiry: e.target.value })}
                          className="w-full text-xs px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:text-white bg-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Security Code (CVC)</label>
                        <input
                          type="password"
                          required
                          placeholder="123"
                          maxLength={3}
                          value={paymentForm.cardCvc}
                          onChange={(e) => setPaymentForm({ ...paymentForm, cardCvc: e.target.value })}
                          className="w-full text-xs px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:text-white bg-transparent"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentForm.method === 'cod' && (
                  <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-100 dark:border-emerald-900 text-xs text-emerald-800 dark:text-emerald-300 space-y-1.5">
                    <p className="font-bold">✨ Cash On Delivery selected</p>
                    <p className="leading-relaxed">
                      Absolutely zero upfront card fees needed. Hand cash over to our specialized cold-supply logistic driver upon verifying your fruit basket condition.
                    </p>
                  </div>
                )}

                {paymentForm.method === 'paypal' && (
                  <div className="p-4 bg-blue-50 dark:bg-blue-950/40 rounded-2xl border border-blue-100 dark:border-blue-900 text-xs text-blue-800 dark:text-blue-300 space-y-1.5">
                    <p className="font-bold">🟦 PayPal Instant Checkout</p>
                    <p className="leading-relaxed">
                      You will be securely redirected to complete authorization. Standard buyer guarantees secured automatically.
                    </p>
                  </div>
                )}

                {/* Back button */}
                <div className="flex gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-1/3 h-11 border border-slate-250 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl text-xs hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 h-11 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs transition-colors shadow-md cursor-pointer"
                    id="place-order-confirm-btn"
                  >
                    Confirm & Purchase ${grandTotal.toFixed(2)}
                  </button>
                </div>
              </form>
            )}

            {step === 3 && placedOrderInfo && (
              <div className="space-y-6 text-center py-4">
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Fresh Order Confirmed!</h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    Order Reference Code: <strong className="text-amber-500 text-sm font-extrabold">{placedOrderInfo.id}</strong>
                  </p>
                </div>

                {/* Live Order Stage Tracker */}
                <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4 text-left">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">Live Delivery tracking</h4>
                  <div className="relative pl-6 space-y-4">
                    {/* Visual Line */}
                    <div className="absolute top-1.5 left-2.5 bottom-1.5 w-0.5 bg-emerald-700/30" />
                    
                    <div className="relative flex items-center gap-3">
                      <div className="absolute -left-5 w-2.5 h-2.5 rounded-full bg-emerald-600 ring-4 ring-emerald-100 dark:ring-emerald-950/60" />
                      <div>
                        <p className="text-xs font-bold text-emerald-600">Order Placed Successfully</p>
                        <p className="text-[10px] text-slate-400">Your basket is certified, waiting for master selection</p>
                      </div>
                    </div>

                    <div className="relative flex items-center gap-3">
                      <div className="absolute -left-5 w-2.5 h-2.5 rounded-full bg-slate-305 dark:bg-slate-800" />
                      <div>
                        <p className="text-xs font-bold text-slate-500">Hygienic Inspection & Packaging</p>
                        <p className="text-[10px] text-slate-400">Checking sugar values and external skin blemishes</p>
                      </div>
                    </div>

                    <div className="relative flex items-center gap-3">
                      <div className="absolute -left-5 w-2.5 h-2.5 rounded-full bg-slate-305 dark:bg-slate-800" />
                      <div>
                        <p className="text-xs font-bold text-slate-500">Out for Cold-Chain Delivery</p>
                        <p className="text-[10px] text-slate-400">Shipped under secure 2-4°C cooling boxes</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-amber-500/5 dark:bg-amber-500/10 rounded-2xl border border-amber-500/20 text-[11px] text-slate-650 dark:text-slate-300 text-left line-clamp-3">
                  📦 <strong>Delivery destination:</strong> {shippingForm.street}, {shippingForm.city} ({shippingForm.zip}) <br />
                  👤 <strong>Recipient name:</strong> {shippingForm.fullName} <br />
                  📞 <strong>SMS notification:</strong> {shippingForm.phone}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full h-11 bg-slate-900 hover:bg-slate-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white font-bold rounded-xl text-xs transition-colors shadow-md cursor-pointer"
                  id="checkout-complete-dismiss"
                >
                  Close & Track live via Dashboard
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
