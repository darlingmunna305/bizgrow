import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { ShieldCheck, RefreshCw, ArrowRight } from 'lucide-react'
import { Navbar } from '../../components/layout/Navbar'
import { Button } from '../../components/ui/Button'
import { useAuthStore } from '../../store/authStore'
import toast from 'react-hot-toast'

export default function VerifyOtpPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { verifyEmailOtp, resendOtp } = useAuthStore()

  const initialEmail = params.get('email') || ''
  const mode = params.get('mode') === 'recovery' ? 'recovery' : 'signup'

  const [email, setEmail] = useState(initialEmail)
  const [token, setToken] = useState('')
  const [cooldown, setCooldown] = useState(60)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (cooldown <= 0) return
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [cooldown])

  const handleVerify = async (e) => {
    e.preventDefault()
    if (!email.trim() || token.trim().length < 6) {
      toast.error('Enter your email and the 6-digit OTP sent to your inbox.')
      return
    }
    setLoading(true)
    try {
      const data = await verifyEmailOtp({
        email: email.trim(),
        token: token.trim(),
        type: mode,
      })
      toast.success('Email verified successfully!')
      if (mode === 'recovery') {
        navigate('/reset-password')
      } else {
        const role = data?.user?.user_metadata?.role || 'customer'
        navigate(role === 'owner' ? '/owner' : '/customer')
      }
    } catch (err) {
      toast.error(err?.message || 'Invalid or expired OTP.')
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    if (cooldown > 0 || !email.trim()) return
    try {
      await resendOtp({ email: email.trim(), type: mode })
      setCooldown(60)
      toast.success('A new verification OTP has been sent to your email.')
    } catch (err) {
      toast.error(err?.message || 'Failed to resend OTP.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 pt-24 pb-12">
        <div className="w-full max-w-md bg-white dark:bg-navy-800 rounded-3xl p-8 border border-slate-100 dark:border-navy-700 shadow-card">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-electric-50 dark:bg-electric-900/30 text-electric-600 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-display font-black text-navy-900 dark:text-white">
              Verify Email OTP
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Enter the verification code sent to your email address
            </p>
          </div>

          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                6-Digit OTP Code
              </label>
              <input
                type="text"
                required
                maxLength={8}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="123456"
                className="input text-center tracking-[0.35em] font-mono text-lg"
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full py-3">
              {loading ? 'Verifying...' : 'Verify OTP'} <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <div className="mt-5 flex items-center justify-between text-xs">
            <button
              type="button"
              disabled={cooldown > 0}
              onClick={handleResend}
              className="inline-flex items-center gap-1.5 font-semibold text-electric-600 dark:text-electric-400 disabled:opacity-50"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {cooldown > 0 ? `Resend OTP in ${cooldown}s` : 'Resend OTP'}
            </button>
            <Link to="/login" className="text-slate-500 hover:underline">
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
