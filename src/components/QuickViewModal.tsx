/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product, Review } from '../types';
import { X, Star, Heart, ShoppingBag, Leaf, Shield, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReviewsSection from './ReviewsSection';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  isWishlisted: boolean;
  onAddToCart: (p: Product, qty: number) => void;
  onToggleWishlist: (p: Product) => void;
  reviews: Review[];
  onAddReview: (productId: string, review: Omit<Review, 'id' | 'date'>) => void;
}

export default function QuickViewModal({
  product,
  onClose,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  reviews,
  onAddReview,
}: QuickViewModalProps) {
  const [activeTab, setActiveTab] = useState<'details' | 'reviews'>('details');
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleQtyChange = (val: number) => {
    if (val < 1) return;
    setQuantity(val);
  };

  const handleAddToCartClick = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          className="relative bg-white dark:bg-slate-950 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row my-8"
          id={`quickview-modal-${product.id}`}
        >
          {/* Close trigger */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 text-slate-400 hover:text-slate-800 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-full hover:scale-105 transition-all cursor-pointer"
            id="close-quickview-btn"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Block: Product Photo Showcase */}
          <div className="w-full md:w-1/2 relative bg-slate-50 dark:bg-slate-900 flex items-center justify-center min-h-[300px] md:min-h-[480px]">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="object-cover w-full h-full absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 z-10 text-white">
              <span className="text-xs bg-amber-500 font-bold tracking-wider px-3 py-1 rounded-full uppercase">
                {product.category} Special
              </span>
              <h2 className="text-2xl font-black tracking-tight mt-2 text-white">{product.name}</h2>
            </div>
          </div>

          {/* Right Block: Configuration, Info, Tabs */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col h-[480px] md:h-[600px] overflow-y-auto">
            {/* Tab navigation headers */}
            <div className="flex border-b border-slate-100 dark:border-slate-800 mb-6 gap-6">
              <button
                onClick={() => setActiveTab('details')}
                className={`pb-3 font-bold text-sm tracking-wide transition-all border-b-2 cursor-pointer ${
                  activeTab === 'details'
                    ? 'border-amber-500 text-slate-900 dark:text-white'
                    : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
                id="tab-details-trigger"
              >
                Product Details
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 font-bold text-sm tracking-wide transition-all border-b-2 cursor-pointer ${
                  activeTab === 'reviews'
                    ? 'border-amber-500 text-slate-900 dark:text-white'
                    : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
                id="tab-reviews-trigger"
              >
                Verified Feedbacks ({reviews.length})
              </button>
            </div>

            {/* Container body */}
            <div className="flex-grow">
              {activeTab === 'details' ? (
                <div className="space-y-6">
                  {/* Rating Header */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-xl">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-bold">{product.rating}</span>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      ({product.reviewsCount} verified user ratings)
                    </span>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-md font-bold tracking-wide ${
                        product.availability === 'In Stock'
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600'
                          : product.availability === 'Limited Stock'
                          ? 'bg-orange-50 dark:bg-orange-950/40 text-orange-600'
                          : 'bg-red-50 dark:bg-red-950/40 text-red-600'
                      }`}
                    >
                      {product.availability}
                    </span>
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-2">
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                      {product.description}
                    </p>
                    {product.detailedDescription && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {product.detailedDescription}
                      </p>
                    )}
                  </div>

                  {/* Highlight Features Box */}
                  <div className="grid grid-cols-2 gap-3.5 pt-2">
                    <div className="flex items-center gap-2.5 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <Leaf className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Cultivation</span>
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">100% Traceable</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <Shield className="w-5 h-5 text-amber-500 flex-shrink-0" />
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Quality Check</span>
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Premium Grade</span>
                      </div>
                    </div>
                  </div>

                  {/* Nutrition Specs Table */}
                  <div className="bg-slate-50 dark:bg-slate-905 p-4 rounded-3xl border border-slate-100 dark:border-slate-800">
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest flex items-center gap-1.5 mb-3">
                      <Flame className="w-4 h-4 text-orange-500" />
                      Nutritional Value (per serving)
                    </h4>
                    <div className="grid grid-cols-4 gap-2 text-center text-xs">
                      <div className="p-2 border-r border-slate-100 dark:border-slate-800 last:border-0">
                        <span className="block text-[10px] text-slate-400 mb-0.5">Energy</span>
                        <span className="font-bold text-slate-800 dark:text-slate-100">{product.nutrition.calories} kcal</span>
                      </div>
                      <div className="p-2 border-r border-slate-100 dark:border-slate-800 last:border-0">
                        <span className="block text-[10px] text-slate-400 mb-0.5">Vitamin C</span>
                        <span className="font-bold text-slate-800 dark:text-slate-100">{product.nutrition.vitaminC}</span>
                      </div>
                      <div className="p-2 border-r border-slate-100 dark:border-slate-800 last:border-0">
                        <span className="block text-[10px] text-slate-400 mb-0.5">Dietary Fiber</span>
                        <span className="font-bold text-slate-800 dark:text-slate-100">{product.nutrition.fiber}</span>
                      </div>
                      <div className="p-2">
                        <span className="block text-[10px] text-slate-400 mb-0.5">Potassium</span>
                        <span className="font-bold text-slate-800 dark:text-slate-100">{product.nutrition.potassium}</span>
                      </div>
                    </div>
                  </div>

                  {/* Unit Pack Indicator */}
                  <div className="flex items-center justify-between text-xs py-2 px-1 text-slate-500 dark:text-slate-400 font-semibold">
                    <span>Pack Volume / Weight</span>
                    <span className="text-slate-900 dark:text-white font-bold">{product.unit}</span>
                  </div>

                  {/* Pricing Action Area */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-4">
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl font-black text-slate-900 dark:text-white">
                        ${(product.price * quantity).toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm line-through text-slate-400">
                          ${(product.originalPrice * quantity).toFixed(2)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Interactive Quantity Selector */}
                      <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden h-[48px] bg-slate-55">
                        <button
                          type="button"
                          onClick={() => handleQtyChange(quantity - 1)}
                          className="px-4 text-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer font-bold h-full"
                        >
                          -
                        </button>
                        <span className="px-3 font-bold text-slate-800 dark:text-slate-100 text-sm">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleQtyChange(quantity + 1)}
                          className="px-4 text-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer font-bold h-full"
                        >
                          +
                        </button>
                      </div>

                      {/* Add to Basket */}
                      <button
                        onClick={handleAddToCartClick}
                        disabled={product.availability === 'Out of Stock'}
                        className="flex-grow flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm h-[48px] rounded-2xl shadow-md transition-colors cursor-pointer"
                        id="modal-add-to-cart-btn"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        Add to Direct Delivery Basket
                      </button>

                      {/* Wishlist toggle */}
                      <button
                        onClick={() => onToggleWishlist(product)}
                        className={`p-3 rounded-2xl border aspect-square flex items-center justify-center transition-all h-[48px] cursor-pointer ${
                          isWishlisted
                            ? 'bg-amber-500 border-amber-500 text-white'
                            : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
                        }`}
                        id="modal-wishlist-btn"
                      >
                        <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="pt-2">
                  <ReviewsSection
                    reviews={reviews}
                    onAddReview={(rev) => onAddReview(product.id, rev)}
                  />
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
