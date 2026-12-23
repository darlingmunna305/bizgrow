import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  TrendingUp,
  User,
  Building2,
  Mail,
  Lock,
  Phone,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
} from 'lucide-react'
import { Navbar } from '../../components/layout/Navbar'
import { Button } from '../../components/ui/Button'
import { useAuthStore } from '../../store/authStore'
import { isSupabaseConfigured } from '../../lib/supabase'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const registerWithEmail = useAuthStore((s) => s.registerWithEmail)

  const initialRole = params.get('role') === 'owner' ? 'owner' : 'customer'
  const [role, setRole] = useState(initialRole)
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.fullName.trim()) {
      toast.error('Please enter your full name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      toast.error('Please enter a valid email address.')
      return
    }
    if (!/^[+\d\s-]{10,15}$/.test(form.mobileNumber.trim())) {
      toast.error('Please enter a valid mobile number (10-15 digits).')
      return
    }
    if (form.password.length < 8) {
      toast.error('Password must be at least 8 characters long.')
      return
    }
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match.')
      return
    }
    if (!form.acceptTerms) {
      toast.error('Please accept the Terms and Conditions.')
      return
    }

    setLoading(true)
    try {
      await registerWithEmail({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        mobileNumber: form.mobileNumber.trim(),
        password: form.password,
        role,
      })
      toast.success('Verification OTP sent to your email!')
      navigate(`/verify-otp?email=${encodeURIComponent(form.email.trim())}&mode=signup`)
    } catch (err) {
      toast.error(err?.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg bg-white dark:bg-navy-800 rounded-3xl p-8 border border-slate-100 dark:border-navy-700 shadow-card"
        >
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-electric-600 to-emerald-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-electric-600/25">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-display font-black text-navy-900 dark:text-white">
              Create your BizGrow Account
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Register with email OTP verification via Supabase Auth
            </p>
          </div>

          {!isSupabaseConfigured && (
            <div className="mb-5 p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>
                Supabase credentials are not configured yet. Add <code>VITE_SUPABASE_URL</code> and{' '}
                <code>VITE_SUPABASE_ANON_KEY</code> to <code>bizgrow/.env</code> to enable real registration and email OTP.
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setRole('customer')}
              className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
                role === 'customer'
                  ? 'border-electric-600 bg-electric-50/60 dark:bg-electric-900/20'
                  : 'border-slate-200 dark:border-navy-700'
              }`}
            >
              <User className="w-5 h-5 text-electric-600 mb-1.5" />
              <p className="font-bold text-sm text-navy-900 dark:text-white">Customer</p>
              <p className="text-xs text-slate-500">Discover & review businesses</p>
            </button>
            <button
              type="button"
              onClick={() => setRole('owner')}
              className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
                role === 'owner'
                  ? 'border-emerald-600 bg-emerald-50/60 dark:bg-emerald-900/20'
                  : 'border-slate-200 dark:border-navy-700'
              }`}
            >
              <Building2 className="w-5 h-5 text-emerald-600 mb-1.5" />
              <p className="font-bold text-sm text-navy-900 dark:text-white">Business Owner</p>
              <p className="text-xs text-slate-500">Promote & analyse growth</p>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Aarav Sharma"
                className="input"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="input pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={form.mobileNumber}
                    onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="input pl-10"
                  />
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                  Password (min 8 chars)
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••••"
                    className="input pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    aria-label="Toggle password visibility"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    placeholder="••••••••"
                    className="input pl-10"
                  />
                </div>
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={form.acceptTerms}
                onChange={(e) => setForm({ ...form, acceptTerms: e.target.checked })}
                className="mt-0.5 w-4 h-4 accent-electric-600 rounded"
              />
              <span>
                I agree to the{' '}
                <Link to="/terms" className="text-electric-600 hover:underline font-semibold">
                  Terms and Conditions
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-electric-600 hover:underline font-semibold">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            <Button type="submit" disabled={loading} className="w-full py-3">
              {loading ? 'Sending Verification OTP...' : 'Create Account'} <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-center text-sm text-slate-600 dark:text-slate-400 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-electric-600 dark:text-electric-400 font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
