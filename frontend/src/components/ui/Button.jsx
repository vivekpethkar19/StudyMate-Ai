import { Loader2 } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'gradient-brand text-white shadow-lg shadow-[#7950F2]/20 hover:opacity-95 active:scale-[0.99] border border-white/10',
  secondary:
    'bg-app-elevated text-app-primary border border-app hover:border-app-strong hover:brightness-110 active:scale-[0.99]',
  ghost:
    'bg-transparent text-app-secondary hover:text-app-primary hover:bg-white/5 border border-transparent',
  danger:
    'bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25 active:scale-[0.99]',
};

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-xs gap-1.5 rounded-[10px]',
  md: 'px-4 py-2.5 text-sm gap-2 rounded-[12px]',
  lg: 'px-5 py-3 text-sm font-semibold gap-2 rounded-[14px]',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  icon: Icon,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center font-medium transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7950F2] ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
      {children}
    </button>
  );
}
