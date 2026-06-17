'use client';

import React from 'react';
import Link from 'next/link';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  href?: string;
}

const getVariantStyles = (variant: ButtonVariant): string => {
  const styles = {
    primary:
      'bg-accent text-primary hover:bg-accent-dark focus:ring-accent shadow-lg hover:shadow-xl hover:scale-105',
    secondary:
      'bg-light-input dark:bg-dark-input text-primary dark:text-primary-light hover:bg-light-border dark:hover:bg-dark-border focus:ring-accent',
    outline:
      'border-2 border-accent text-accent hover:bg-accent/5 focus:ring-accent',
    ghost:
      'text-primary dark:text-primary-light hover:bg-light-input dark:hover:bg-dark-input focus:ring-accent',
  };
  return styles[variant];
};

const getSizeStyles = (size: ButtonSize): string => {
  const styles = {
    xs: 'px-3 py-1.5 text-xs',
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-lg',
  };
  return styles[size];
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = '',
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      href,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-dark-bg';
    const variantStyles = getVariantStyles(variant);
    const sizeStyles = getSizeStyles(size);
    const widthStyles = fullWidth ? 'w-full' : '';

    const buttonClass = `${baseStyles} ${variantStyles} ${sizeStyles} ${widthStyles} ${className}`;

    if (href) {
      return (
        <Link href={href}>
          <button ref={ref} className={buttonClass} {...props} />
        </Link>
      );
    }

    return (
      <button ref={ref} className={buttonClass} {...props} />
    );
  }
);

Button.displayName = 'Button';

export default Button;
