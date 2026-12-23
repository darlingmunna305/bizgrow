import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="text-9xl font-display font-black text-slate-200 dark:text-navy-800 mb-6">404</div>
        <h1 className="text-3xl font-display font-bold text-navy-900 dark:text-slate-100 mb-3">Page Not Found</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md">The page you are looking for does not exist or has been moved.</p>
        <div className="flex gap-4 justify-center">
          <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-electric-600 text-white font-semibold rounded-xl hover:bg-electric-700 transition-colors"><Home className="w-4 h-4" /> Go Home</Link>
          <button onClick={() => window.history.back()} className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-400 font-semibold rounded-xl hover:border-electric-300 transition-colors"><ArrowLeft className="w-4 h-4" /> Go Back</button>
        </div>
      </div>
    </div>
  )
}
