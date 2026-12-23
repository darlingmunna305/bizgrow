import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Tag, Calendar, Sparkles, ArrowRight } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { usePortalStore } from '../store'
import { fetchPromotionsFromDB } from '../lib/db'
import { formatDate } from '../lib/utils'

const TODAY = new Date().toISOString().slice(0, 10)

export default function PromotionsPublicPage() {
  const { promotions: storePromos, businesses } = usePortalStore()
  const [dbPromos, setDbPromos] = useState(null)
  const [filter, setFilter] = useState('active')

  useEffect(() => {
    fetchPromotionsFromDB()
      .then((rows) => {
        if (rows?.length) setDbPromos(rows)
      })
      .catch(() => {})
  }, [])

  const sourcePromos = dbPromos || storePromos

  const normalized = sourcePromos.map((p) => {
    const end = p.end_date || p.endDate || '2099-12-31'
    const isExpired = end < TODAY || p.is_active === false || p.status === 'paused'
    const biz = p.businesses || businesses.find((b) => b.id === (p.business_id || p.businessId))
    return {
      ...p,
      endDate: end,
      startDate: p.start_date || p.startDate,
      isExpired,
      businessName: biz?.name || 'Local Business',
      businessId: p.business_id || p.businessId || biz?.id,
    }
  })

  const filtered = normalized.filter((p) =>
    filter === 'all' ? true : filter === 'active' ? !p.isExpired : p.isExpired
  )

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <Navbar />
      <div className="bg-gradient-to-br from-navy-900 to-electric-900 pt-24 pb-14 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 text-xs sm:text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-emerald-400" /> Local Offers & Festival Deals
          </div>
          <h1 className="text-4xl font-display font-black text-white mb-3">
            Promotions & Offers
          </h1>
          <p className="text-slate-300">
            Discover active discounts, seasonal festival offers, and verified local campaigns across Mangalore.
          </p>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 space-y-6">
        <div className="flex items-center gap-2">
          {['active', 'expired', 'all'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${
                filter === f
                  ? 'bg-electric-600 text-white shadow-sm'
                  : 'bg-white dark:bg-navy-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-navy-700'
              }`}
            >
              {f} Offers
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <Card className="p-10 text-center text-slate-500">
            No {filter} promotions found.
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((promo) => (
              <Card key={promo.id} hover className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Badge variant={promo.isExpired ? 'danger' : 'success'}>
                      {promo.isExpired ? 'Expired' : 'Active Offer'}
                    </Badge>
                    {(promo.promo_code || promo.code) && (
                      <span className="px-2.5 py-1 rounded-lg bg-electric-50 dark:bg-electric-900/30 text-electric-700 dark:text-electric-300 font-mono text-xs font-bold">
                        {promo.promo_code || promo.code}
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-display font-bold text-navy-900 dark:text-white mb-1">
                    {promo.title}
                  </h2>
                  <p className="text-xs font-semibold text-electric-600 dark:text-electric-400 mb-3">
                    {promo.businessName}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                    {promo.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-navy-700 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(promo.startDate)} – {formatDate(promo.endDate)}
                  </span>
                  {promo.businessId && (
                    <Link
                      to={`/business/${promo.businessId}`}
                      className="inline-flex items-center gap-1 font-semibold text-electric-600 dark:text-electric-400 hover:underline"
                    >
                      <Tag className="w-3.5 h-3.5" /> View Shop <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
