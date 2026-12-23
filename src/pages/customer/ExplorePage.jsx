import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, MapPin, X } from 'lucide-react'
import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { BusinessCard } from '../../components/business/BusinessCard'
import { usePortalStore } from '../../store/portalStore'
import { BUSINESS_CATEGORIES } from '../../lib/utils'

const SORT_OPTIONS = [
  { value: 'rating', label: 'Top Rated' },
  { value: 'views', label: 'Most Popular' },
  { value: 'name', label: 'Name A-Z' },
]

export default function ExplorePage() {
  const businesses = usePortalStore((s) => s.businesses)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sortBy, setSortBy] = useState('rating')
  const [city, setCity] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    let list = [...businesses]
    if (search) list = list.filter(b => b.name.toLowerCase().includes(search.toLowerCase()) || b.description.toLowerCase().includes(search.toLowerCase()))
    if (category) list = list.filter(b => b.category === category)
    if (city) {
      const q = city.toLowerCase()
      list = list.filter(
        (b) =>
          b.city.toLowerCase().includes(q) ||
          b.location.toLowerCase().includes(q) ||
          (b.address && b.address.toLowerCase().includes(q))
      )
    }
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating)
    else if (sortBy === 'views') list.sort((a, b) => b.total_views - a.total_views)
    else if (sortBy === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [businesses, search, category, sortBy, city])

  const clearFilters = () => { setSearch(''); setCategory(''); setCity(''); setSortBy('rating') }
  const hasFilters = search || category || city || sortBy !== 'rating'

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950">
      <Navbar />
      <div className="bg-gradient-to-br from-navy-900 to-electric-900 pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-display font-black text-white mb-4">Explore Local Businesses in Mangalore</h1>
          <p className="text-slate-300 mb-8 text-lg">Discover, compare and connect with the best local businesses in Mangalore.</p>
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search businesses, products, services in Mangalore..." className="w-full pl-14 pr-6 py-5 rounded-2xl border-0 text-navy-900 shadow-xl focus:outline-none focus:ring-2 focus:ring-electric-500 text-base" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="flex items-center gap-2 flex-wrap flex-1 min-w-0">
            <button onClick={() => setCategory('')} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${!category ? 'bg-electric-600 text-white shadow-md' : 'bg-white dark:bg-navy-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-navy-700 hover:border-electric-300'}`}>All</button>
            {BUSINESS_CATEGORIES.map(c => (
              <button key={c.value} onClick={() => setCategory(category === c.value ? '' : c.value)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${category === c.value ? 'bg-electric-600 text-white shadow-md' : 'bg-white dark:bg-navy-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-navy-700 hover:border-electric-300'}`}>
                {c.emoji} {c.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 ml-auto flex-shrink-0">
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-4 py-2 rounded-xl bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-electric-500">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:border-electric-300 transition-colors">
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
            {hasFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1 px-3 py-2 rounded-xl bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100 transition-colors">
                <X className="w-3.5 h-3.5" /> Clear
              </button>
            )}
          </div>
        </div>

        {showFilters && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-white dark:bg-navy-800 rounded-2xl border border-slate-100 dark:border-navy-700 p-5 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-navy-700 dark:text-slate-300 mb-1.5">City / Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input value={city} onChange={e => setCity(e.target.value)} placeholder="Filter by city..." className="input pl-9" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-navy-700 dark:text-slate-300 mb-1.5">Status</label>
                <select className="input"><option>All Businesses</option><option>Open Now</option><option>Verified Only</option></select>
              </div>
            </div>
          </motion.div>
        )}

        <div className="mb-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">Showing <span className="font-semibold text-navy-900 dark:text-slate-100">{filtered.length}</span> businesses</p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🔍</p>
            <h3 className="text-xl font-bold text-navy-900 dark:text-slate-100 mb-2">No businesses found</h3>
            <p className="text-slate-500">Try adjusting your search or filters.</p>
            <button onClick={clearFilters} className="mt-4 px-6 py-3 bg-electric-600 text-white font-semibold rounded-xl hover:bg-electric-700 transition-colors">Clear Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((b, i) => <BusinessCard key={b.id} business={b} index={i} />)}
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
