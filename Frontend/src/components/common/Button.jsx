import React from 'react';
import { Loader2 } from 'lucide-react';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  isLoading = false,
  icon: Icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  ...props
}) => {
  const baseStyles =
    'group inline-flex items-center justify-center font-semibold uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400/60 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]';

  const variants = {
    primary: 'bg-cyan-400 text-[#07111c] hover:bg-white',
    teal: 'bg-teal-300 text-[#101b23] hover:bg-white',
    secondary: 'bg-white text-[#101820] hover:bg-[#dce4e8]',
    outline:
      'border border-white/40 bg-white/5 text-white hover:bg-white hover:text-[#07111c] hover:border-white',
    outlineDark:
      'border border-[#17252b]/30 text-[#17252b] hover:bg-[#17252b] hover:text-white',
    ghost: 'text-white/70 hover:text-white hover:bg-white/5',
    danger: 'bg-rose-600 hover:bg-rose-500 text-white',
  };

  const sizes = {
    sm: 'text-[10px] px-4 py-2.5 gap-2',
    md: 'text-[11px] px-6 py-3.5 gap-2.5',
    lg: 'text-[11px] sm:text-xs px-7 py-4 gap-3',
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${
        sizes[size] || sizes.md
      } ${className}`}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
      {!isLoading && Icon && iconPosition === 'left' && (
        <Icon className="w-4 h-4 shrink-0" />
      )}
      <span>{children}</span>
      {!isLoading && Icon && iconPosition === 'right' && (
        <Icon className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </button>
  );
};

export default Button;
