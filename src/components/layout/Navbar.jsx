import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  TrendingUp,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
  Heart,
} from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { cn } from '../../lib/utils'

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Explore Businesses', path: '/explore' },
  { name: 'Promotions', path: '/promotions' },
  { name: 'Market Insights', path: '/market-insights' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
]

export function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuthStore()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const isLanding = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const dashboardPath =
    user?.role === 'admin'
      ? '/admin'
      : user?.role === 'owner'
        ? '/owner'
        : '/customer'

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled || !isLanding
          ? 'bg-white/90 dark:bg-navy-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-navy-800 shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric-600 to-emerald-500 flex items-center justify-center shadow-md shadow-electric-600/25 group-hover:scale-105 transition-transform">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <span
            className={cn(
              'font-display font-extrabold text-xl tracking-tight transition-colors',
              scrolled || !isLanding
                ? 'text-navy-900 dark:text-white'
                : 'text-white'
            )}
          >
            Biz<span className="text-electric-500">Grow</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                  active
                    ? scrolled || !isLanding
                      ? 'text-electric-600 dark:text-electric-400'
                      : 'text-white'
                    : scrolled || !isLanding
                      ? 'text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white'
                      : 'text-white/80 hover:text-white'
                )}
              >
                {item.name}
                {active && (
                  <motion.div
                    layoutId="navbar-active-indicator"
                    className={cn(
                      'absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full',
                      scrolled || !isLanding ? 'bg-electric-600 dark:bg-electric-400' : 'bg-emerald-400'
                    )}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {isAuthenticated && user ? (
            <div className="flex items-center gap-2.5">
              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-electric-600 text-white text-sm font-semibold hover:bg-electric-700 transition-colors shadow-sm"
              >
                {user.role === 'admin' ? (
                  <ShieldCheck className="w-4 h-4" />
                ) : user.role === 'owner' ? (
                  <LayoutDashboard className="w-4 h-4" />
                ) : (
                  <Heart className="w-4 h-4" />
                )}
                {user.role === 'admin'
                  ? 'Admin Panel'
                  : user.role === 'owner'
                    ? 'Owner Dashboard'
                    : 'Customer Portal'}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                title="Sign out"
                className={cn(
                  'p-2 rounded-xl transition-colors',
                  scrolled || !isLanding
                    ? 'text-slate-500 hover:text-red-600 hover:bg-red-50 dark:text-slate-400 dark:hover:bg-navy-800'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                )}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-semibold transition-colors',
                  scrolled || !isLanding
                    ? 'text-navy-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-navy-800'
                    : 'text-white hover:bg-white/10'
                )}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-xl bg-electric-600 hover:bg-electric-700 text-white text-sm font-semibold shadow-md shadow-electric-600/25 transition-all hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className={cn(
              'p-2 rounded-xl transition-colors',
              scrolled || !isLanding
                ? 'text-navy-900 dark:text-white'
                : 'text-white'
            )}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-navy-900 border-b border-slate-200 dark:border-navy-800 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors',
                    pathname === item.path
                      ? 'bg-electric-50 dark:bg-electric-900/30 text-electric-600 dark:text-electric-400'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800'
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-slate-100 dark:border-navy-800 flex flex-col gap-2">
                {isAuthenticated && user ? (
                  <>
                    <Link
                      to={dashboardPath}
                      className="w-full text-center px-4 py-2.5 rounded-xl bg-electric-600 text-white text-sm font-semibold"
                    >
                      Go to Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-center px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-200 text-sm font-semibold"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="w-full text-center px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white text-sm font-semibold"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="w-full text-center px-4 py-2.5 rounded-xl bg-electric-600 text-white text-sm font-semibold"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
