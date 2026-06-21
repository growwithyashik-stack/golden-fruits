/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: string;
  description: string;
  detailedDescription?: string;
  isFeatured?: boolean;
  isNew?: boolean;
  unit: string;
  availability: 'In Stock' | 'Limited Stock' | 'Out of Stock';
  nutrition: {
    calories: number;
    vitaminC: string;
    fiber: string;
    potassium: string;
  };
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
  count: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  avatarUrl?: string;
  verified?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface WishlistItem {
  productId: string;
}

export interface OrderTrack {
  id: string;
  date: string;
  status: 'Order Placed' | 'Quality Check' | 'Out for Delivery' | 'Delivered';
  items: { productName: string; quantity: number }[];
  total: number;
}
