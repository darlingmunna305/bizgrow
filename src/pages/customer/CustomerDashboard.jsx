import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, MessageSquare, Clock, ArrowRight, UserCheck } from 'lucide-react'
import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { BusinessCard } from '../../components/business/BusinessCard'
import { useAuthStore, usePortalStore } from '../../store'
import { fetchEnquiriesFromDB } from '../../lib/db'
import { formatDate } from '../../lib/utils'

export default function CustomerDashboard() {
  const { user, favourites, recentlyViewed } = useAuthStore()
  const { businesses } = usePortalStore()
  const [enquiries, setEnquiries] = useState([])

  useEffect(() => {
    if (!user?.id) return
    fetchEnquiriesFromDB({ userId: user.id })
      .then((rows) => {
        if (rows) setEnquiries(rows)
      })
      .catch(() => {})
  }, [user?.id])

  const favBusinesses = businesses.filter((b) => favourites.includes(b.id))
  const recentBusinesses = recentlyViewed
    .map((id) => businesses.find((b) => b.id === id))
    .filter(Boolean)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 pt-24 pb-16 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-electric-600 dark:text-electric-400 uppercase tracking-wider mb-1">
              <UserCheck className="w-4 h-4" /> Customer Dashboard
            </div>
            <h1 className="text-3xl font-display font-black text-navy-900 dark:text-white">
              Welcome, {user?.name || 'Customer'}
            </h1>
          </div>
          <div className="flex gap-3">
            <Link
              to="/profile"
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-sm font-semibold text-navy-900 dark:text-white"
            >
              Manage Profile
            </Link>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-electric-600 text-white text-sm font-semibold"
            >
              Explore Businesses <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Saved Favourites */}
        <section>
          <h2 className="text-xl font-display font-bold text-navy-900 dark:text-white mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" /> Saved Favourite Businesses ({favBusinesses.length})
          </h2>
          {favBusinesses.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-slate-500 text-sm mb-3">No favourite businesses saved yet.</p>
              <Link to="/explore" className="text-sm font-semibold text-electric-600 hover:underline">
                Browse local businesses →
              </Link>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favBusinesses.map((b, i) => (
                <BusinessCard key={b.id} business={b} index={i} />
              ))}
            </div>
          )}
        </section>

        {/* My Enquiries */}
        <section>
          <h2 className="text-xl font-display font-bold text-navy-900 dark:text-white mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-electric-500" /> Sent Enquiries ({enquiries.length})
          </h2>
          {enquiries.length === 0 ? (
            <Card className="p-6 text-sm text-slate-500">
              You haven&apos;t sent any business enquiries yet. Visit any business profile to message the owner.
            </Card>
          ) : (
            <div className="grid gap-3">
              {enquiries.map((eq) => (
                <Card key={eq.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-sm text-navy-900 dark:text-white">
                      {eq.businesses?.name || 'Local Business'}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{eq.message}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={eq.status === 'replied' ? 'success' : 'primary'}>{eq.status}</Badge>
                    <span className="text-xs text-slate-400">{formatDate(eq.created_at)}</span>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* Recently Viewed */}
        {recentBusinesses.length > 0 && (
          <section>
            <h2 className="text-xl font-display font-bold text-navy-900 dark:text-white mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-500" /> Recently Viewed
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentBusinesses.map((b, i) => (
                <BusinessCard key={b.id} business={b} index={i} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
