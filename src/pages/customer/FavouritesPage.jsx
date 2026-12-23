import { Link } from 'react-router-dom'
import { Heart, Clock, ArrowRight } from 'lucide-react'
import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { BusinessCard } from '../../components/business/BusinessCard'
import { useAuthStore } from '../../store/authStore'
import { usePortalStore } from '../../store/portalStore'

export default function FavouritesPage() {
  const { favourites, recentlyViewed } = useAuthStore()
  const { businesses } = usePortalStore()

  const favBusinesses = businesses.filter((b) => favourites.includes(b.id))
  const recentBusinesses = recentlyViewed
    .map((id) => businesses.find((b) => b.id === id))
    .filter(Boolean)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 pt-24 pb-16">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-rose-600 dark:text-rose-400 text-sm font-semibold mb-2">
            <Heart className="w-4 h-4 fill-current" /> Saved Collection
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-black text-navy-900 dark:text-white">
            Your Favourite Businesses
          </h1>
        </div>

        {favBusinesses.length === 0 ? (
          <div className="bg-white dark:bg-navy-800 rounded-2xl p-12 text-center border border-slate-100 dark:border-navy-700 mb-12">
            <Heart className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-600 dark:text-slate-300 font-medium mb-4">
              You haven&apos;t saved any favourite businesses yet.
            </p>
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-electric-600 text-white rounded-xl text-sm font-semibold"
            >
              Explore Businesses <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {favBusinesses.map((b, i) => (
              <BusinessCard key={b.id} business={b} index={i} />
            ))}
          </div>
        )}

        {recentBusinesses.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Clock className="w-5 h-5 text-electric-500" />
              <h2 className="text-2xl font-display font-bold text-navy-900 dark:text-white">
                Recently Viewed
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentBusinesses.map((b, i) => (
                <BusinessCard key={b.id} business={b} index={i} />
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
