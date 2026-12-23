import { Info } from 'lucide-react'

export function DemoBanner({ message }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-200 text-xs sm:text-sm">
      <Info className="w-4 h-4 flex-shrink-0 text-amber-600 dark:text-amber-400" />
      <span>
        <strong>Simulated Analytics Mode:</strong>{' '}
        {message ||
          'The charts and figures below use realistic demonstration data. Connect Supabase and live business events to view real-time metrics.'}
      </span>
    </div>
  )
}
