'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  image?: string;
  delay?: number;
  onClick?: () => void;
}

const FeatureCard = ({
  icon: Icon,
  title,
  description,
  image,
  delay = 0,
  onClick,
}: FeatureCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="group h-full p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-accent/50 transition-all duration-300 cursor-pointer shadow-sm hover:card-shadow"
    >
      {/* Icon Container */}
      <div className="mb-6 w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
        <Icon className="w-6 h-6 text-accent" />
      </div>

      {/* Content */}
      <h3 className="text-lg font-semibold mb-2 font-display">{title}</h3>
      <p className="text-neutral text-sm mb-4 line-clamp-2">{description}</p>

      {/* Image */}
      {image && (
        <div className="relative h-32 rounded-lg overflow-hidden bg-light-input dark:bg-dark-input mb-4">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      {/* Arrow indicator */}
      <div className="flex items-center gap-2 text-accent text-sm font-semibold">
        <span>Explore</span>
        <motion.span
          className="inline-block"
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          whileHover={{ x: 4 }}
        >
          →
        </motion.span>
      </div>
    </motion.div>
  );
};

export default FeatureCard;
