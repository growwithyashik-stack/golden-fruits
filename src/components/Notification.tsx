/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle, AlertCircle, ShoppingBag, Heart, X } from 'lucide-react';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'cart' | 'wishlist' | 'error';
}

interface NotificationProps {
  toasts: Toast[];
  removeToast: (id: string) => void;
}

export default function Notification({ toasts, removeToast }: NotificationProps) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let Icon = CheckCircle;
          let bgColor = 'bg-slate-900 text-white';
          
          if (toast.type === 'error') {
            Icon = AlertCircle;
            bgColor = 'bg-red-600 text-white';
          } else if (toast.type === 'cart') {
            Icon = ShoppingBag;
            bgColor = 'bg-emerald-800 text-white border border-emerald-700';
          } else if (toast.type === 'wishlist') {
            Icon = Heart;
            bgColor = 'bg-amber-600 text-white border border-amber-500';
          }

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
              className={`pointer-events-auto flex items-center justify-between p-4 rounded-xl shadow-2xl ${bgColor}`}
            >
              <div className="flex items-center gap-3">
                <Icon className="w-5 h-5 flex-shrink-0 animate-bounce" />
                <p className="text-sm font-medium tracking-wide">{toast.message}</p>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="ml-3 text-white/70 hover:text-white transition-colors cursor-pointer"
                id={`close-toast-${toast.id}`}
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
