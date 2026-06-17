'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTheme } from '@/app/context/ThemeContext';
import { Menu, X, Moon, Sun, ShoppingBag, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'AI Stylist', href: '/ai-stylist' },
    { label: 'Virtual Wardrobe', href: '/virtual-wardrobe' },
    { label: 'Budget Planner', href: '/budget-planner' },
    { label: 'Trends', href: '/trends' },
    { label: 'About', href: '/about' },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-light-bg/80 dark:bg-dark-bg/80 border-b border-light-border dark:border-dark-border">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-dark rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-primary font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold font-display hidden sm:inline">StyleAI</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-primary dark:text-primary-light hover:text-accent transition-colors relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-light-input dark:hover:bg-dark-input transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-accent" />
              ) : (
                <Moon className="w-5 h-5 text-primary" />
              )}
            </button>

            {/* Icons */}
            <button className="p-2 rounded-lg hover:bg-light-input dark:hover:bg-dark-input transition-colors hidden sm:flex">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-4 h-4 bg-accent rounded-full text-xs flex items-center justify-center text-primary font-bold">
                0
              </span>
            </button>

            <button className="p-2 rounded-lg hover:bg-light-input dark:hover:bg-dark-input transition-colors hidden sm:flex">
              <User className="w-5 h-5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-light-input dark:hover:bg-dark-input transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden pb-4 border-t border-light-border dark:border-dark-border"
          >
            <div className="flex flex-col gap-2 pt-4">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-primary dark:text-primary-light hover:bg-light-input dark:hover:bg-dark-input rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
