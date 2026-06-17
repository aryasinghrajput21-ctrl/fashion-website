'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingBag } from 'lucide-react';
import Button from './Button';

interface ProductCardProps {
  id: string;
  image: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  aiMatch: number;
  sustainability: number;
  category: string;
  delay?: number;
}

const ProductCard = ({
  id,
  image,
  name,
  price,
  originalPrice,
  rating,
  reviews,
  aiMatch,
  sustainability,
  category,
  delay = 0,
}: ProductCardProps) => {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.4 }}
      viewport={{ once: true }}
      className="group h-full rounded-xl overflow-hidden bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-accent/50 transition-all duration-300 shadow-sm hover:card-shadow"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-light-input dark:bg-dark-input h-48 sm:h-56">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {discount > 0 && (
            <div className="bg-error text-white text-xs font-bold px-2 py-1 rounded-lg">
              -{discount}%
            </div>
          )}
          <button className="w-8 h-8 rounded-lg bg-white/90 dark:bg-dark-card/90 flex items-center justify-center hover:bg-accent transition-colors">
            <Heart className="w-4 h-4 text-error" />
          </button>
        </div>

        {/* Category Tag */}
        <div className="absolute bottom-3 left-3">
          <span className="text-xs font-semibold text-primary bg-accent/90 px-2 py-1 rounded-lg">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Name */}
        <h3 className="text-sm font-semibold text-primary dark:text-primary-light mb-2 line-clamp-2">
          {name}
        </h3>

        {/* Metrics Row */}
        <div className="flex gap-3 mb-3">
          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(rating)
                      ? 'fill-accent text-accent'
                      : 'text-light-border dark:text-dark-border'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-neutral">({reviews})</span>
          </div>

          {/* AI Match */}
          <div className="flex items-center gap-1 bg-accent/10 px-2 py-1 rounded text-xs font-semibold text-accent">
            AI {aiMatch}%
          </div>
        </div>

        {/* Price */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-accent">₹{price}</span>
            {originalPrice && (
              <span className="text-sm text-neutral line-through">₹{originalPrice}</span>
            )}
          </div>
        </div>

        {/* Sustainability */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-primary dark:text-primary-light">
              Sustainability
            </span>
            <span className="text-xs font-bold text-success">{sustainability}/10</span>
          </div>
          <div className="w-full h-1.5 bg-light-input dark:bg-dark-input rounded-full overflow-hidden">
            <div
              className="h-full bg-success rounded-full transition-all duration-300"
              style={{ width: `${sustainability * 10}%` }}
            ></div>
          </div>
        </div>

        {/* Button */}
        <Button
          variant="primary"
          size="sm"
          fullWidth
          className="gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add to Bag</span>
        </Button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
