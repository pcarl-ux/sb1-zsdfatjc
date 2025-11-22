import React from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'gold' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  size = 'md',
  className,
  children,
  ...props
}) => {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-md',
        {
          'bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-500': variant === 'default',
          'border border-slate-300 bg-transparent text-slate-700 hover:bg-slate-50 focus:ring-slate-500': variant === 'outline',
          'bg-transparent text-slate-700 hover:bg-slate-100 focus:ring-slate-500': variant === 'ghost',
          'bg-amber-500 text-white hover:bg-amber-600 focus:ring-amber-500': variant === 'gold',
          'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500': variant === 'danger',
        },
        {
          'px-3 py-1.5 text-sm': size === 'sm',
          'px-4 py-2 text-base': size === 'md',
          'px-6 py-3 text-lg': size === 'lg',
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};