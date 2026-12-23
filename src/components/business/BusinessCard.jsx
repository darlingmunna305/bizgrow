import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, MapPin, BadgeCheck, Heart, ArrowRight, Tag } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { cn } from '../../lib/utils'
import toast from 'react-hot-toast'

export function BusinessCard({ business, index = 0 }) {
  const { favourites, toggleFavourite } = useAuthStore()
  const isFav = favourites.includes(business.id)

  const handleFav = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      const added = await toggleFavourite(business.id)
      toast.success(added ? `Saved ${business.name} to favourites` : `Removed ${business.name} from favourites`)
    } catch (err) {
      toast.error(err?.message || 'Sign in to save favourites')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 1, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.2), duration: 0.3 }}
      className="group bg-white dark:bg-navy-800 rounded-2xl border border-slate-100 dark:border-navy-700 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-navy-900">
        <img
          src={business.image}
          alt={business.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 dark:bg-navy-900/95 text-navy-900 dark:text-slate-100 shadow-sm">
            {business.category}
          </span>
        </div>

        <button
          type="button"
          onClick={handleFav}
          aria-label="Save favourite"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-navy-900/90 flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
        >
          <Heart
            className={cn(
              'w-4 h-4 transition-colors',
              isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-600 dark:text-slate-300'
            )}
          />
        </button>

        {business.activePromo && (
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-xs font-semibold shadow-sm">
            <Tag className="w-3 h-3" />
            {business.activePromo}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-bold text-lg text-navy-900 dark:text-white group-hover:text-electric-600 dark:group-hover:text-electric-400 transition-colors flex items-center gap-1.5">
            <span>{business.name}</span>
            {business.verified && (
              <BadgeCheck className="w-4 h-4 text-electric-500 flex-shrink-0" title="Verified Business" />
            )}
          </h3>
          <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-lg text-xs font-bold flex-shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {business.rating}
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-3">
          <MapPin className="w-3.5 h-3.5 text-electric-500 flex-shrink-0" />
          {business.location}
        </p>

        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 mb-5 flex-1">
          {business.description}
        </p>

        <div className="pt-4 border-t border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {business.reviewCount} reviews
          </span>
          <Link
            to={`/business/${business.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 dark:text-electric-400 hover:gap-2.5 transition-all"
          >
            Explore <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
