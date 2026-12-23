import { cn } from '../../lib/utils'

export function Input({ label, className, ...props }) {
  return (
    <div>
      {label && (
        <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
          {label}
        </label>
      )}
      <input className={cn('input', className)} {...props} />
    </div>
  )
}

export function Textarea({ label, className, ...props }) {
  return (
    <div>
      {label && (
        <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
          {label}
        </label>
      )}
      <textarea className={cn('input resize-none', className)} {...props} />
    </div>
  )
}
