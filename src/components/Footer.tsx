/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, Award, ShieldCheck, Heart, Sparkles, Send } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: 'home' | 'shop' | 'about' | 'contact' | 'dashboard') => void;
  onSubscribeNewsletter: (email: string) => void;
}

export default function Footer({ onNavigate, onSubscribeNewsletter }: FooterProps) {
  const [newsInput, setNewsInput] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsInput.trim()) return;
    onSubscribeNewsletter(newsInput);
    setSubscribed(true);
    setNewsInput('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-850 pt-16 pb-12 transition-colors relative" id="footer-main-container">
      {/* Upper Brand Grid */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-slate-800">
        
        {/* Col 1: Brand Pitch */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black text-lg">
              G
            </div>
            <span className="text-xl font-black tracking-tight text-white">Golden Fruits</span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed font-medium">
            Freshness You Can Trust. Quality You Can Taste. We deliver certified harvest-fresh, rare imported and luxury fruit hampers straight to elite doorsteps.
          </p>

          <div className="flex items-center gap-2 pt-2 text-[11px] font-bold text-emerald-400">
            <Award className="w-4 h-4 animate-bounce" />
            <span>Top-Tier Organic Certification Partner</span>
          </div>
        </div>

        {/* Col 2: Shop Category shortcut loops */}
        <div className="space-y-4 text-xs font-semibold">
          <h4 className="text-sm font-black text-white uppercase tracking-widest text-amber-500">Shop Orchard</h4>
          <ul className="space-y-2">
            {[
              { label: 'Fresh Seasonal Harvests', id: 'seasonal' },
              { label: 'Imported Specialty Treasures', id: 'imported' },
              { label: 'Exotic Delicacies', id: 'exotic' },
              { label: '100% Certified Organic', id: 'organic' },
              { label: 'Citrus Immune Boosters', id: 'citrus' },
              { label: 'Tropical Fruits Collection', id: 'tropical' },
            ].map((cat, idx) => (
              <li key={idx}>
                <button
                  onClick={() => onNavigate('shop')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-slate-400 font-medium"
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Customer Care & Terms */}
        <div className="space-y-4 text-xs font-semibold">
          <h4 className="text-sm font-black text-white uppercase tracking-widest text-amber-500">Customer Legacy</h4>
          <ul className="space-y-2">
            <li>
              <button onClick={() => onNavigate('about')} className="hover:text-amber-400 transition-colors text-slate-400 font-medium">
                Our Heritage & Farmers
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('contact')} className="hover:text-amber-400 transition-colors text-slate-400 font-medium">
                Delivery Maps & Help Contact
              </button>
            </li>
            <li className="text-slate-500 font-normal">Hygienic Cooling Shipping Details</li>
            <li className="text-slate-500 font-normal">Returns & Premium Refresh Guarantees</li>
            <li className="text-slate-500 font-normal">Secure Payments Authorization</li>
            <li className="text-slate-500 font-normal">General Terms & Privacy Guidelines</li>
          </ul>
        </div>

        {/* Col 4: Newsletter inside Footer */}
        <div className="space-y-4 text-xs" id="footer-newsletter-box">
          <h4 className="text-sm font-black text-white uppercase tracking-widest text-amber-500">Stay Fresh Weekly</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Subscribe to discover upcoming rare seasonal cargo imports, farmer insights, and wellness promotions.
          </p>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              placeholder="Your email address"
              value={newsInput}
              onChange={(e) => setNewsInput(e.target.value)}
              required
              className="flex-grow px-4 py-2.5 rounded-xl bg-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-black rounded-xl transition-all flex items-center justify-center cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {subscribed && (
            <p className="text-[11px] text-emerald-400 font-bold animate-pulse">
              🎉 Thank you! Enjoy 10% on your first premium box.
            </p>
          )}

          <div className="flex gap-4 pt-3 text-slate-400">
            <span className="hover:text-amber-400 cursor-pointer text-xs font-bold">Insta</span>
            <span className="hover:text-amber-400 cursor-pointer text-xs font-bold">Faceb</span>
            <span className="hover:text-amber-400 cursor-pointer text-xs font-bold">Pin</span>
            <span className="hover:text-amber-400 cursor-pointer text-xs font-bold">Twit</span>
          </div>
        </div>
      </div>

      {/* Extreme Bottom info */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[10px] text-slate-500 text-center sm:text-left font-medium">
          © 2026 Golden Fruits Retail Delivery Ltd. All rights reserved. Sourced direct from certified sustainable plantations.
        </p>
        <div className="flex items-center gap-2.5 text-slate-500 text-[10px] font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Fully SECURE SSL 256-bit Payment gateway protection</span>
        </div>
      </div>
    </footer>
  );
}
