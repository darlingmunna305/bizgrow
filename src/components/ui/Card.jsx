import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '../../lib/utils'

export function Card({ children, className, hover = false, ...props }) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-navy-800 rounded-2xl border border-slate-100 dark:border-navy-700 shadow-card p-5',
        hover && 'hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className }) {
  return (
    <div className={cn('flex items-center justify-between gap-2 mb-4', className)}>
      {children}
    </div>
  )
}

export function CardTitle({ children, className }) {
  return (
    <h3 className={cn('font-display font-bold text-base text-navy-900 dark:text-white', className)}>
      {children}
    </h3>
  )
}

export function StatCard({
  icon,
  label,
  value,
  change,
  changeType = 'up',
  iconBg = 'bg-electric-100 dark:bg-electric-900/30',
  iconColor = 'text-electric-600 dark:text-electric-400',
}) {
  const isUp = changeType === 'up'
  return (
    <Card hover className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0', iconBg, iconColor)}>
          {icon}
        </div>
        {change !== undefined && (
          <span
            className={cn(
              'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold',
              isUp
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                : 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300'
            )}
          >
            {isUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            {change}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-2xl font-display font-black text-navy-900 dark:text-white">{value}</p>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">{label}</p>
      </div>
    </Card>
  )
}
