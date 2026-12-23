import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { CategoryPieChart, SeasonalChart, EngagementChart } from '../components/charts/AnalyticsCharts'
import { DEMO_ANALYTICS, DEMO_BUSINESSES } from '../data/demoData'
import { DemoBanner } from '../components/ui/DemoBanner'
import { TrendingUp, BarChart3, Users, Building2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function MarketInsightsPage() {
  const topBiz = [...DEMO_BUSINESSES].sort((a, b) => b.rating - a.rating).slice(0, 3)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950">
      <Navbar />
      <div className="pt-24 pb-10 bg-gradient-to-br from-navy-900 to-electric-900 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 text-sm font-medium px-4 py-2 rounded-full mb-4">
            <BarChart3 className="w-4 h-4" /> Public Market Insights
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-black text-white mb-4">Market Analytics and Trends</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">Explore market trends, business performance insights and consumer demand patterns.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <DemoBanner />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Building2, label: 'Businesses', value: '2,847+', color: 'bg-electric-100 dark:bg-electric-900/30 text-electric-600 dark:text-electric-400' },
            { icon: Users, label: 'Active Customers', value: '18,420+', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' },
            { icon: TrendingUp, label: 'Avg Engagement', value: '73.6%', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' },
            { icon: BarChart3, label: 'Products Listed', value: '94K+', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="bg-white dark:bg-navy-800 rounded-2xl border border-slate-100 dark:border-navy-700 p-5 shadow-card">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}><Icon className="w-5 h-5" /></div>
              <p className="text-2xl font-display font-black text-navy-900 dark:text-slate-100">{value}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CategoryPieChart data={DEMO_ANALYTICS.category_distribution} />
          <SeasonalChart data={DEMO_ANALYTICS.seasonal_trends} />
        </div>
        <EngagementChart data={DEMO_ANALYTICS.weekly_engagement} />
        <div className="bg-white dark:bg-navy-800 rounded-2xl border border-slate-100 dark:border-navy-700 shadow-card p-6">
          <h2 className="text-xl font-display font-bold text-navy-900 dark:text-slate-100 mb-5">Top Rated Businesses</h2>
          <div className="space-y-4">
            {topBiz.map((b, i) => (
              <motion.div key={b.id} initial={{ opacity: 1, x: 0 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-navy-700/50 rounded-xl"
              >
                <span className="w-8 h-8 bg-electric-600 text-white rounded-lg flex items-center justify-center font-bold">{i + 1}</span>
                <img src={b.logo} alt={b.name} className="w-10 h-10 rounded-xl object-cover" onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(b.name)}&background=3b82f6&color=fff` }} />
                <div className="flex-1">
                  <p className="font-semibold text-navy-900 dark:text-slate-100">{b.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{b.city} - {b.category}</p>
                </div>
                <span className="font-bold text-amber-500">★ {b.rating}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
