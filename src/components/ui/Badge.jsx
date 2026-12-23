import { Star } from 'lucide-react'
import { cn } from '../../lib/utils'

const VARIANT_CLASSES = {
  default: 'bg-slate-100 text-slate-700 dark:bg-navy-700 dark:text-slate-200',
  primary: 'bg-electric-100 text-electric-700 dark:bg-electric-900/30 dark:text-electric-300',
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  danger: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300',
}

export function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.default,
        className
      )}
    >
      {children}
    </span>
  )
}

export function StarRating({
  rating = 0,
  max = 5,
  interactive = false,
  onChange,
  size = 'sm',
}) {
  const sizeClass = size === 'lg' ? 'w-6 h-6' : size === 'md' ? 'w-5 h-5' : 'w-4 h-4'
  return (
    <div className="inline-flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, idx) => {
        const starVal = idx + 1
        const filled = starVal <= Math.round(rating)
        return (
          <button
            key={starVal}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange?.(starVal)}
            className={cn(
              interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'
            )}
            aria-label={interactive ? `Rate ${starVal} stars` : undefined}
          >
            <Star
              className={cn(
                sizeClass,
                filled ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'
              )}
            />
          </button>
        )
      })}
    </div>
  )
}
