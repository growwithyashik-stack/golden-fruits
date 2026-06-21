/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Product } from '../types';
import { Star, Eye, Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (p: Product) => void;
  onQuickView: (p: Product) => void;
}

export default function ProductCard({
  product,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}: ProductCardProps) {
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="group relative bg-brand-gray dark:bg-slate-900/60 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-md hover:shadow-xl transition-all duration-300"
      id={`product-card-${product.id}`}
    >
      {/* Decorative Badge Overlay */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {discountPercent > 0 && (
          <span className="bg-brand-amber text-slate-950 font-bold text-xs px-2.5 py-1 rounded-full uppercase tracking-wider animate-pulse">
            -{discountPercent}% OFF
          </span>
        )}
        {product.isNew && (
          <span className="bg-brand-green text-white font-bold text-xs px-2.5 py-1 rounded-full uppercase tracking-wider">
            NEW
          </span>
        )}
        {product.availability === 'Limited Stock' && (
          <span className="bg-brand-orange text-white font-semibold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">
            Few Left
          </span>
        )}
      </div>

      {/* Extreme Premium Interaction Hub */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 transform sm:translate-x-2 sm:group-hover:translate-x-0">
        <button
          onClick={() => onToggleWishlist(product)}
          className={`p-3 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 cursor-pointer ${
            isWishlisted
              ? 'bg-brand-amber text-slate-950'
              : 'bg-white/90 text-slate-800 hover:bg-brand-amber hover:text-slate-950 dark:bg-slate-800/90 dark:text-slate-100'
          }`}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          id={`wishlist-btn-${product.id}`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
        <button
          onClick={() => onQuickView(product)}
          className="p-3 bg-white/90 text-slate-800 hover:bg-slate-900 hover:text-white rounded-full shadow-lg backdrop-blur-md transition-all duration-300 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:bg-slate-100 dark:hover:text-slate-900 cursor-pointer"
          title="Quick View"
          id={`quick-view-btn-${product.id}`}
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Image Container */}
      <div className="relative aspect-square w-full bg-slate-100 dark:bg-slate-950 overflow-hidden cursor-pointer" onClick={() => onQuickView(product)}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="object-cover w-full h-full transition-transform duration-500 scale-100 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="bg-white/90 text-slate-900 dark:bg-slate-900/90 dark:text-white font-medium text-xs py-2 px-4 rounded-full shadow-md backdrop-blur-sm hover:scale-105 transition-transform"
          >
            Discover Details
          </button>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          {/* Category Label */}
          <span className="text-[10px] font-bold text-brand-orange uppercase tracking-widest block mb-1">
            {product.category} Fruits
          </span>

          {/* Product Name */}
          <h3
            onClick={() => onQuickView(product)}
            className="font-semibold text-slate-800 dark:text-slate-100 text-lg hover:text-brand-amber dark:hover:text-amber-400 transition-colors line-clamp-1 cursor-pointer mb-1.5"
          >
            {product.name}
          </h3>

          {/* Rating and Unit */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
              {product.unit}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-brand-amber text-brand-amber" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {product.rating}
              </span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500">
                ({product.reviewsCount})
              </span>
            </div>
          </div>
        </div>

        {/* Pricing & Add to Cart Frame */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-xs text-slate-400 dark:text-slate-500 line-through font-medium">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="text-xl font-bold text-slate-900 dark:text-white">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            disabled={product.availability === 'Out of Stock'}
            className="flex items-center justify-center gap-2 p-3 sm:px-4 sm:py-2.5 bg-brand-green hover:bg-brand-green/90 disabled:bg-slate-305 disabled:dark:bg-slate-800 text-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 active:scale-95 text-xs font-bold cursor-pointer group/btn"
            id={`add-to-cart-btn-${product.id}`}
          >
            <ShoppingCart className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
