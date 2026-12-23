import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Store,
  Package,
  Megaphone,
  BarChart3,
  Brain,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  Bell,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react'
import { useAuthStore, usePortalStore } from '../../store'
import { cn } from '../../lib/utils'

const OWNER_LINKS = [
  { name: 'Overview', path: '/owner', icon: LayoutDashboard },
  { name: 'Business Profile', path: '/owner/business', icon: Store },
  { name: 'Products & Services', path: '/owner/products', icon: Package },
  { name: 'Promotions', path: '/owner/promotions', icon: Megaphone },
  { name: 'Enquiries', path: '/owner/enquiries', icon: MessageSquare },
  { name: 'Market Analytics', path: '/owner/analytics', icon: BarChart3 },
  { name: 'AI Insights', path: '/owner/ai-insights', icon: Brain },
  { name: 'Customer Reviews', path: '/owner/reviews', icon: MessageSquare },
]

const ADMIN_LINKS = [
  { name: 'Admin Overview', path: '/admin', icon: ShieldCheck },
  { name: 'Explore Portal', path: '/explore', icon: ExternalLink },
]

export function DashboardLayout({ children, mode = 'owner' }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const { notifications, markAllNotificationsRead } = usePortalStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)

  const links = mode === 'admin' ? ADMIN_LINKS : OWNER_LINKS
  const unreadCount = notifications.filter((n) => !n.read).length

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex">
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-navy-900 border-r border-slate-200 dark:border-navy-800 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100 dark:border-navy-800">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-electric-600 to-emerald-500 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-extrabold text-lg text-navy-900 dark:text-white">
              Biz<span className="text-electric-500">Grow</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-slate-400 hover:text-navy-900 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 flex-1 overflow-y-auto space-y-1">
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            {mode === 'admin' ? 'Administration' : 'Business Portal'}
          </p>
          {links.map(({ name, path, icon: Icon }) => {
            const active = pathname === path
            return (
              <Link
                key={path}
                to={path}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all',
                  active
                    ? 'bg-electric-600 text-white shadow-md shadow-electric-600/25'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800'
                )}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {name}
              </Link>
            )
          })}
        </div>

        <div className="p-4 border-t border-slate-100 dark:border-navy-800 space-y-2">
          <Link
            to="/explore"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Customer Portal
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white/90 dark:bg-navy-900/90 backdrop-blur-md border-b border-slate-200 dark:border-navy-800 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
              Demo Mode Active
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-navy-800 rounded-2xl border border-slate-200 dark:border-navy-700 shadow-xl p-4 z-50">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-bold text-sm text-navy-900 dark:text-white">
                      Notifications
                    </p>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-xs text-electric-600 dark:text-electric-400 font-semibold"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={cn(
                          'p-2.5 rounded-xl text-xs',
                          n.read
                            ? 'bg-slate-50 dark:bg-navy-900/40 text-slate-500'
                            : 'bg-electric-50 dark:bg-electric-900/20 text-navy-900 dark:text-slate-100'
                        )}
                      >
                        <p className="font-semibold">{n.title}</p>
                        <p className="mt-0.5 opacity-80">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-navy-700">
              <div className="w-8 h-8 rounded-full bg-electric-600 text-white flex items-center justify-center text-xs font-bold">
                {(user?.name || 'P').charAt(0)}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-navy-900 dark:text-white leading-none">
                  {user?.name || 'Priya Nair'}
                </p>
                <p className="text-[11px] text-slate-500 capitalize">{user?.role || mode}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {children}
        </main>
      </div>
    </div>
  )
}
