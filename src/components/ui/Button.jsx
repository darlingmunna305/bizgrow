import { cn } from '../../lib/utils'

const VARIANTS = {
  primary:
    'bg-electric-600 hover:bg-electric-700 text-white shadow-sm shadow-electric-600/20',
  secondary:
    'bg-slate-100 hover:bg-slate-200 text-navy-900 dark:bg-navy-700 dark:hover:bg-navy-600 dark:text-white',
  outline:
    'border border-slate-200 dark:border-navy-700 hover:bg-slate-50 dark:hover:bg-navy-800 text-navy-900 dark:text-slate-100',
  emerald:
    'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20',
  danger:
    'bg-rose-600 hover:bg-rose-700 text-white',
  ghost:
    'hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-700 dark:text-slate-300',
}

const SIZES = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-4 py-2.5 text-sm rounded-xl',
  lg: 'px-6 py-3 text-base rounded-xl',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  leftIcon,
  className,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
        VARIANTS[variant] || VARIANTS.primary,
        SIZES[size] || SIZES.md,
        className
      )}
      {...props}
    >
      {leftIcon}
      {children}
    </button>
  )
}
