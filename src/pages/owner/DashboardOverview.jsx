import { motion } from 'framer-motion'
import { Eye, Users, Star, TrendingUp, Package, Megaphone, ArrowRight, Brain } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { StatCard } from '../../components/ui/Card'
import { VisitorsChart, RevenueChart } from '../../components/charts/AnalyticsCharts'
import { DEMO_ANALYTICS, DEMO_AI_INSIGHTS, DEMO_NOTIFICATIONS } from '../../data/demoData'
import { useAuthStore } from '../../store'

export default function DashboardOverview() {
  const { user } = useAuthStore()
  const stats = DEMO_ANALYTICS.overview

  return (
    <DashboardLayout>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-navy-900 dark:text-slate-100">Welcome back, {user?.name?.split(' ')[0] || 'Owner'} 👋</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Here&apos;s what&apos;s happening with your business today. <span className="text-amber-600 dark:text-amber-400 font-medium">(Simulated Demo Data)</span></p>
        </div>
        <Link to="/owner/promotions" className="inline-flex items-center gap-2 px-6 py-3 bg-electric-600 text-white font-semibold rounded-xl hover:bg-electric-700 transition-all shadow-lg shadow-electric-600/25 hover:-translate-y-0.5">
          <Megaphone className="w-4 h-4" /> New Campaign
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard icon={<Eye className="w-6 h-6" />} label="Total Profile Views" value={stats.total_views.toLocaleString()} change={stats.views_change} changeType="up" iconBg="bg-electric-100 dark:bg-electric-900/30" iconColor="text-electric-600 dark:text-electric-400" />
        <StatCard icon={<Users className="w-6 h-6" />} label="Total Customers" value={stats.total_customers.toLocaleString()} change={stats.customers_change} changeType="up" iconBg="bg-emerald-100 dark:bg-emerald-900/30" iconColor="text-emerald-600 dark:text-emerald-400" />
        <StatCard icon={<Package className="w-6 h-6" />} label="Product Views" value={stats.total_products.toLocaleString()} change={stats.products_change} changeType="up" iconBg="bg-purple-100 dark:bg-purple-900/30" iconColor="text-purple-600 dark:text-purple-400" />
        <StatCard icon={<TrendingUp className="w-6 h-6" />} label="Engagement Rate" value={`${stats.engagement_rate}%`} change={Math.abs(stats.engagement_change)} changeType="down" iconBg="bg-orange-100 dark:bg-orange-900/30" iconColor="text-orange-600 dark:text-orange-400" />
        <StatCard icon={<Star className="w-6 h-6" />} label="Avg Rating" value={stats.avg_rating} iconBg="bg-amber-100 dark:bg-amber-900/30" iconColor="text-amber-600 dark:text-amber-400" />
        <StatCard icon={<Megaphone className="w-6 h-6" />} label="Total Reviews" value={stats.total_reviews.toLocaleString()} iconBg="bg-pink-100 dark:bg-pink-900/30" iconColor="text-pink-600 dark:text-pink-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VisitorsChart data={DEMO_ANALYTICS.daily_visitors} />
        <RevenueChart data={DEMO_ANALYTICS.monthly_revenue} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-navy-800 rounded-2xl border border-slate-100 dark:border-navy-700 shadow-card p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-500" />
              <h3 className="font-display font-bold text-navy-900 dark:text-slate-100">AI Insights</h3>
            </div>
            <Link to="/owner/ai-insights" className="text-xs text-electric-600 dark:text-electric-400 font-medium flex items-center gap-1 hover:gap-2 transition-all">View All <ArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="space-y-3">
            {DEMO_AI_INSIGHTS.slice(0, 3).map(insight => (
              <motion.div key={insight.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                className="flex gap-3 p-3 bg-slate-50 dark:bg-navy-700/50 rounded-xl border border-slate-100 dark:border-navy-700/50 hover:border-electric-200 dark:hover:border-electric-700 transition-colors cursor-pointer group"
              >
                <span className="text-xl flex-shrink-0">{insight.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-navy-900 dark:text-slate-100 group-hover:text-electric-600 dark:group-hover:text-electric-400 transition-colors">{insight.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">{insight.message}</p>
                </div>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 h-fit ${insight.impact === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400' : insight.impact === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' : 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'}`}>{insight.impact}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-navy-800 rounded-2xl border border-slate-100 dark:border-navy-700 shadow-card p-6">
          <h3 className="font-display font-bold text-navy-900 dark:text-slate-100 mb-5">Recent Activity</h3>
          <div className="space-y-3">
            {DEMO_NOTIFICATIONS.map(n => (
              <div key={n.id} className={`flex gap-3 p-3 rounded-xl transition-colors ${n.read ? 'bg-slate-50 dark:bg-navy-700/30' : 'bg-electric-50 dark:bg-electric-900/15 border border-electric-100 dark:border-electric-800/50'}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-sm ${n.type === 'review' ? 'bg-amber-100 text-amber-600' : n.type === 'ai' ? 'bg-purple-100 text-purple-600' : 'bg-electric-100 text-electric-600'}`}>
                  {n.type === 'review' ? '★' : n.type === 'ai' ? '🤖' : n.type === 'promo' ? '📢' : '🔔'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-navy-900 dark:text-slate-100">{n.message}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{n.time}</p>
                </div>
                {!n.read && <span className="w-2 h-2 bg-electric-500 rounded-full flex-shrink-0 mt-1.5" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
