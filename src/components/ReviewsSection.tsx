/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Review } from '../types';
import { Star, User, Calendar, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ReviewsSectionProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date'>) => void;
}

export default function ReviewsSection({ reviews, onAddReview }: ReviewsSectionProps) {
  const [userName, setUserName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [errorSubmit, setErrorSubmit] = useState('');

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !comment.trim()) {
      setErrorSubmit('Please enter both your name and a valid comment review.');
      return;
    }
    onAddReview({
      userName,
      comment,
      rating,
      verified: true,
      avatarUrl: undefined
    });
    setUserName('');
    setComment('');
    setRating(5);
    setErrorSubmit('');
  };

  return (
    <div className="space-y-8" id="reviews-section-container">
      {/* Summary Stat Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50 dark:bg-slate-9003/40 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
        <div className="flex flex-col items-center justify-center text-center p-4">
          <span className="text-5xl font-black text-slate-800 dark:text-slate-100">
            {averageRating.toFixed(1)}
          </span>
          <div className="flex gap-1 my-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= Math.round(averageRating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Based on {reviews.length} Verified Feedbacks
          </span>
        </div>

        {/* Breakdown bar graph */}
        <div className="md:col-span-2 flex flex-col justify-center gap-2">
          {[5, 4, 3, 2, 1].map((stars) => {
            const count = reviews.filter((r) => r.rating === stars).length;
            const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
            return (
              <div key={stars} className="flex items-center gap-3 text-xs">
                <span className="w-10 text-slate-500 dark:text-slate-400 font-medium">{stars} Stars</span>
                <div className="flex-grow h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="w-8 text-right text-slate-500 dark:text-slate-400 font-bold">
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reviews feed */}
      <div className="space-y-4">
        <h4 className="text-lg font-bold text-slate-900 dark:text-white">Customer Feedback ({reviews.length})</h4>
        {reviews.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 italic">No reviews yet. Be the first to try this premium product!</p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {reviews.map((review) => (
              <div key={review.id} className="py-5 first:pt-0 last:pb-0 flex gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 text-slate-500 overflow-hidden">
                  {review.avatarUrl ? (
                    <img src={review.avatarUrl} alt={review.userName} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-5 h-5 text-slate-400" />
                  )}
                </div>
                <div className="flex-grow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-slate-800 dark:text-slate-100">
                        {review.userName}
                      </span>
                      {review.verified && (
                        <span className="flex items-center gap-0.5 text-[10px] text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-400 font-bold px-1.5 py-0.5 rounded">
                          <CheckCircle className="w-3 h-3 fill-emerald-600 text-white dark:text-emerald-950" />
                          Verified
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3 h-3 ${
                              star <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {review.date}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {review.comment}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Submission Form */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Write a Verified Review</h4>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Your Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Liam Vance"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Rating
              </label>
              <div className="flex items-center gap-1.5 h-[42px]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 cursor-pointer hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
              Your Review Comment
              </label>
            <textarea
              rows={3}
              placeholder="Tell other shoppers details about its freshness, aroma, quality, size and delivery perfection..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
              required
            />
          </div>

          {errorSubmit && (
            <p className="text-xs text-red-500 font-semibold">{errorSubmit}</p>
          )}

          <button
            type="submit"
            className="px-6 py-2.5 bg-slate-900 text-white hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 font-bold rounded-xl shadow transition-colors cursor-pointer text-sm"
          >
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
}
