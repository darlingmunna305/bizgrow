import { useState } from 'react'
import { Download } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import {
  VisitorsChart,
  RevenueChart,
  CategoryPieChart,
  EngagementChart,
  SeasonalChart,
  CompetitorBarChart,
} from '../../components/charts/AnalyticsCharts'
import { StatCard, Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { DemoBanner } from '../../components/ui/DemoBanner'
import { DEMO_ANALYTICS, DEMO_MARKET_TRENDS, DEMO_COMPETITORS } from '../../data/demoData'
import { Button } from '../../components/ui/Button'
import { formatCurrency } from '../../lib/utils'
import toast from 'react-hot-toast'

const PERIODS = ['Daily', 'Weekly', 'Monthly', 'Yearly']

export default function AnalyticsDashboard() {
  const [period, setPeriod] = useState('Monthly')
  const stats = DEMO_ANALYTICS.overview
  const periodKey = period.toLowerCase()
  const activeSeries = DEMO_MARKET_TRENDS[periodKey] || DEMO_MARKET_TRENDS.monthly

  const handleExportCSV = () => {
    const rows = [
      ['Period', 'Label', 'Visitors', 'Revenue (INR)', 'Engagement (%)'],
      ...activeSeries.map((item) => [period, item.label, item.visitors, item.revenue, item.engagement]),
    ]
    const csv = rows.map((r) => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `bizgrow-analytics-${periodKey}.csv`
    link.click()
    URL.revokeObjectURL(url)
    toast.success(`Exported ${period} analytics CSV!`)
  }

  return (
    <DashboardLayout>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-navy-900 dark:text-slate-100">
            Market Analytics Dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Track visitors, sales, customer segments, market trends, and competitors.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-slate-100 dark:bg-navy-800 rounded-xl p-1 gap-0.5">
            {PERIODS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  period === p
                    ? 'bg-white dark:bg-navy-700 text-navy-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-navy-900 dark:hover:text-slate-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExportCSV}
            leftIcon={<Download className="w-4 h-4" />}
          >
            Export CSV
          </Button>
        </div>
      </div>

      <DemoBanner />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<span className="text-xl">👁️</span>}
          label="Total Views"
          value={stats.total_views.toLocaleString()}
          change={stats.views_change}
          changeType="up"
          iconBg="bg-electric-100 dark:bg-electric-900/30"
          iconColor="text-electric-600"
        />
        <StatCard
          icon={<span className="text-xl">👥</span>}
          label="Customers"
          value={stats.total_customers.toLocaleString()}
          change={stats.customers_change}
          changeType="up"
          iconBg="bg-emerald-100 dark:bg-emerald-900/30"
          iconColor="text-emerald-600"
        />
        <StatCard
          icon={<span className="text-xl">📊</span>}
          label="Engagement"
          value={`${stats.engagement_rate}%`}
          change={stats.engagement_change}
          changeType="up"
          iconBg="bg-purple-100 dark:bg-purple-900/30"
          iconColor="text-purple-600"
        />
        <StatCard
          icon={<span className="text-xl">⭐</span>}
          label="Avg Rating"
          value={stats.avg_rating}
          iconBg="bg-amber-100 dark:bg-amber-900/30"
          iconColor="text-amber-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{period} Visitors</CardTitle>
            <span className="text-xs text-slate-400">Simulated</span>
          </CardHeader>
          <VisitorsChart data={activeSeries} />
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{period} Revenue (INR)</CardTitle>
            <span className="text-xs text-slate-400">Simulated</span>
          </CardHeader>
          <RevenueChart data={activeSeries} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Category Demand</CardTitle>
          </CardHeader>
          <CategoryPieChart data={DEMO_ANALYTICS.category_distribution} />
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{period} Engagement Trend</CardTitle>
          </CardHeader>
          <EngagementChart data={activeSeries} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Competitor Benchmark</CardTitle>
            <span className="text-xs bg-electric-50 text-electric-700 dark:bg-electric-900/30 dark:text-electric-300 px-2.5 py-0.5 rounded-full font-semibold">
              Local Peers
            </span>
          </CardHeader>
          <CompetitorBarChart data={DEMO_COMPETITORS} />
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Performing Products</CardTitle>
            <span className="text-xs bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 px-2 py-0.5 rounded-full font-medium">
              Demo Data
            </span>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-navy-700">
                  <th className="text-left pb-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="text-right pb-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Views
                  </th>
                  <th className="text-right pb-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Revenue
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
                {DEMO_ANALYTICS.top_products.map((p) => (
                  <tr key={p.name}>
                    <td className="py-3 font-medium text-navy-900 dark:text-slate-100">{p.name}</td>
                    <td className="py-3 text-right text-slate-600 dark:text-slate-400">
                      {p.views.toLocaleString()}
                    </td>
                    <td className="py-3 text-right font-semibold text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(p.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>New vs Returning Customers</CardTitle>
          </CardHeader>
          <CategoryPieChart data={DEMO_ANALYTICS.customer_split} />
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Seasonal Market Demand</CardTitle>
          </CardHeader>
          <SeasonalChart data={DEMO_ANALYTICS.seasonal_trends} />
        </Card>
      </div>
    </DashboardLayout>
  )
}
