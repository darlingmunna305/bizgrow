import { useEffect, useState } from 'react'
import {
  Users,
  Building2,
  Megaphone,
  Flag,
  CheckCircle2,
  XCircle,
  Ban,
  Plus,
  Trash2,
  ShieldCheck,
  Search,
  Activity,
} from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Card, StatCard } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { DemoBanner } from '../../components/ui/DemoBanner'
import { usePortalStore } from '../../store'
import { fetchAdminStatsFromDB } from '../../lib/db'
import { isSupabaseConfigured, supabase } from '../../lib/supabase'
import { formatDate } from '../../lib/utils'
import toast from 'react-hot-toast'

const TABS = ['businesses', 'users', 'categories', 'promotions', 'reviews', 'activity']

export default function AdminDashboard() {
  const {
    businesses: storeBusinesses,
    users: storeUsers,
    categories: storeCategories,
    promotions: storePromotions,
    reviews,
    setBusinessStatus,
    toggleUserStatus,
    addCategory,
    togglePromotionStatus,
    deletePromotion,
    deleteReview,
  } = usePortalStore()

  const [tab, setTab] = useState('businesses')
  const [search, setSearch] = useState('')
  const [newCat, setNewCat] = useState('')
  const [liveData, setLiveData] = useState(null)

  useEffect(() => {
    if (!isSupabaseConfigured) return
    fetchAdminStatsFromDB()
      .then((res) => {
        if (res) setLiveData(res)
      })
      .catch(() => {})
  }, [])

  const businesses = liveData?.businesses?.length ? liveData.businesses : storeBusinesses
  const users = liveData?.profiles?.length ? liveData.profiles : storeUsers
  const categories = liveData?.categories?.length ? liveData.categories : storeCategories
  const promotions = liveData?.promotions?.length ? liveData.promotions : storePromotions
  const events = liveData?.events || []

  const activeBusinesses = businesses.filter((b) => b.status === 'approved').length
  const totalCustomers = users.filter((u) => u.role === 'customer').length
  const activePromos = promotions.filter((p) => p.status === 'active' || p.is_active).length

  const q = search.trim().toLowerCase()
  const filteredBusinesses = businesses.filter(
    (b) => !q || b.name?.toLowerCase().includes(q) || b.category?.toLowerCase().includes(q) || b.city?.toLowerCase().includes(q)
  )
  const filteredUsers = users.filter(
    (u) => !q || (u.full_name || u.name || '').toLowerCase().includes(q) || (u.email || '').toLowerCase().includes(q)
  )

  const handleBusinessModeration = async (id, status, name) => {
    if (isSupabaseConfigured && supabase) {
      await supabase
        .from('businesses')
        .update({ status, is_verified: status === 'approved' })
        .eq('id', id)
    }
    setBusinessStatus(id, status)
    if (liveData) {
      setLiveData((d) => ({
        ...d,
        businesses: d.businesses.map((b) => (b.id === id ? { ...b, status, is_verified: status === 'approved' } : b)),
      }))
    }
    toast.success(`${status === 'approved' ? 'Approved' : 'Rejected'} ${name}`)
  }

  const handleAddCategory = async (e) => {
    e.preventDefault()
    if (!newCat.trim()) return
    const name = newCat.trim()
    if (isSupabaseConfigured && supabase) {
      await supabase
        .from('business_categories')
        .insert({ name, slug: name.toLowerCase().replace(/\s+/g, '-') })
    }
    addCategory(name)
    toast.success(`Category "${name}" added!`)
    setNewCat('')
  }

  return (
    <DashboardLayout mode="admin">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-navy-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-electric-600" />
            Administrator Control Center
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage users, approve businesses, moderate promotions, and monitor platform activity.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search businesses, users..."
            className="input pl-10"
          />
        </div>
      </div>

      {!isSupabaseConfigured && (
        <DemoBanner message="Supabase is not configured. Displaying fallback records; configure VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY for live database administration." />
      )}

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          icon={<Users className="w-5 h-5" />}
          label="Total Registered Users"
          value={users.length}
          iconBg="bg-emerald-100 dark:bg-emerald-900/30"
          iconColor="text-emerald-600"
        />
        <StatCard
          icon={<Building2 className="w-5 h-5" />}
          label="Total Businesses"
          value={businesses.length}
          iconBg="bg-electric-100 dark:bg-electric-900/30"
          iconColor="text-electric-600"
        />
        <StatCard
          icon={<CheckCircle2 className="w-5 h-5" />}
          label="Active Businesses"
          value={activeBusinesses}
          iconBg="bg-teal-100 dark:bg-teal-900/30"
          iconColor="text-teal-600"
        />
        <StatCard
          icon={<Users className="w-5 h-5" />}
          label="Total Customers"
          value={totalCustomers}
          iconBg="bg-indigo-100 dark:bg-indigo-900/30"
          iconColor="text-indigo-600"
        />
        <StatCard
          icon={<Megaphone className="w-5 h-5" />}
          label="Active Promotions"
          value={activePromos}
          iconBg="bg-purple-100 dark:bg-purple-900/30"
          iconColor="text-purple-600"
        />
      </div>

      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-navy-800 pb-3">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${
              tab === t
                ? 'bg-electric-600 text-white shadow-sm'
                : 'bg-white dark:bg-navy-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-navy-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'businesses' && (
        <Card className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-navy-700 text-left text-xs text-slate-500 uppercase">
                <th className="pb-3">Business</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Location</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
              {filteredBusinesses.map((b) => (
                <tr key={b.id}>
                  <td className="py-3.5 font-semibold text-navy-900 dark:text-white">{b.name}</td>
                  <td className="py-3.5 text-slate-600 dark:text-slate-300">{b.category}</td>
                  <td className="py-3.5 text-slate-500">{b.city}</td>
                  <td className="py-3.5">
                    <Badge
                      variant={
                        b.status === 'approved' ? 'success' : b.status === 'rejected' ? 'danger' : 'warning'
                      }
                    >
                      {b.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => handleBusinessModeration(b.id, 'approved', b.name)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBusinessModeration(b.id, 'rejected', b.name)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-semibold"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === 'users' && (
        <Card className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-navy-700 text-left text-xs text-slate-500 uppercase">
                <th className="pb-3">Name</th>
                <th className="pb-3">Email</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
              {filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td className="py-3.5 font-semibold text-navy-900 dark:text-white">
                    {u.full_name || u.name}
                  </td>
                  <td className="py-3.5 text-slate-500">{u.email}</td>
                  <td className="py-3.5 capitalize">{u.role}</td>
                  <td className="py-3.5">
                    <Badge variant={u.status === 'active' ? 'success' : 'danger'}>{u.status}</Badge>
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        toggleUserStatus(u.id)
                        toast.success(`Updated status for ${u.full_name || u.name}`)
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-100 dark:bg-navy-700 text-xs font-semibold text-navy-900 dark:text-white hover:bg-slate-200"
                    >
                      <Ban className="w-3.5 h-3.5" />
                      {u.status === 'active' ? 'Suspend' : 'Reactivate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === 'categories' && (
        <Card className="space-y-5">
          <form onSubmit={handleAddCategory} className="flex gap-3 max-w-md">
            <input
              type="text"
              value={newCat}
              onChange={(e) => setNewCat(e.target.value)}
              placeholder="New category name..."
              className="input"
            />
            <Button type="submit" size="md">
              <Plus className="w-4 h-4" /> Add
            </Button>
          </form>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categories.map((c) => (
              <div
                key={c.id}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-900/50 border border-slate-100 dark:border-navy-700 flex items-center justify-between"
              >
                <span className="font-semibold text-sm text-navy-900 dark:text-white">{c.name}</span>
                {c.count !== undefined && <Badge>{c.count} listings</Badge>}
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'promotions' && (
        <Card className="space-y-3">
          {promotions.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-xl bg-slate-50 dark:bg-navy-900/50 flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <p className="font-bold text-navy-900 dark:text-white">{p.title}</p>
                <p className="text-xs text-slate-500">
                  {p.impressions?.toLocaleString() || 0} impressions · {p.conversions || 0} conversions
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={p.status === 'active' || p.is_active ? 'success' : 'warning'}>
                  {p.status || (p.is_active ? 'active' : 'paused')}
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    togglePromotionStatus(p.id)
                    toast.success('Campaign status updated')
                  }}
                >
                  {p.status === 'active' || p.is_active ? 'Pause' : 'Activate'}
                </Button>
                <button
                  type="button"
                  onClick={() => {
                    deletePromotion(p.id)
                    toast.success('Campaign removed')
                  }}
                  className="p-2 text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </Card>
      )}

      {tab === 'reviews' && (
        <Card className="space-y-3">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="p-4 rounded-xl bg-slate-50 dark:bg-navy-900/50 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="max-w-xl">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-sm text-navy-900 dark:text-white">{r.user_name}</span>
                  <span className="text-xs text-amber-500 font-bold">★ {r.rating}</span>
                  {r.reported && (
                    <Badge variant="danger">
                      <Flag className="w-3 h-3" /> Reported
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">{r.comment}</p>
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  deleteReview(r.id)
                  toast.success('Review deleted')
                }}
              >
                <Trash2 className="w-3.5 h-3.5" /> Remove Review
              </Button>
            </div>
          ))}
        </Card>
      )}

      {tab === 'activity' && (
        <Card className="space-y-3">
          <h2 className="font-display font-bold text-navy-900 dark:text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-electric-500" /> Recent Platform Activity
          </h2>
          {events.length === 0 ? (
            <p className="text-sm text-slate-500">
              No live analytics events recorded yet. Profile views, searches, and enquiries logged in Supabase will appear here.
            </p>
          ) : (
            events.slice(0, 20).map((ev) => (
              <div
                key={ev.id}
                className="p-3 rounded-xl bg-slate-50 dark:bg-navy-900/50 flex items-center justify-between text-xs"
              >
                <span className="font-semibold capitalize text-navy-900 dark:text-white">
                  {ev.event_type.replace('_', ' ')} {ev.category ? `· ${ev.category}` : ''}
                </span>
                <span className="text-slate-400">{formatDate(ev.created_at)}</span>
              </div>
            ))
          )}
        </Card>
      )}
    </DashboardLayout>
  )
}
