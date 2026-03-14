import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  onClick,
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center font-medium rounded-card transition-all duration-200';

  const sizeClass = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base min-h-[44px]',
  }[size];

  const variantClass = disabled
    ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
    : {
        primary: 'bg-primary text-text-main hover:bg-primary-hover active:scale-[0.98] shadow-sm',
        secondary: 'bg-white text-text-main border border-border hover:border-primary/40 active:scale-[0.98]',
        ghost: 'bg-transparent text-text-secondary hover:bg-gray-50',
      }[variant];

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${base} ${sizeClass} ${variantClass} ${widthClass}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
