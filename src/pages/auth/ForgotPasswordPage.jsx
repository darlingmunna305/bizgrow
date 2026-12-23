import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, ArrowRight, KeyRound } from 'lucide-react'
import { Navbar } from '../../components/layout/Navbar'
import { Button } from '../../components/ui/Button'
import { useAuthStore } from '../../store/authStore'
import toast from 'react-hot-toast'

export default function ForgotPasswordPage() {
  const navigate = useNavigate()
  const sendPasswordReset = useAuthStore((s) => s.sendPasswordReset)
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    try {
      await sendPasswordReset(email.trim())
      toast.success('Password reset email / OTP sent! Check your inbox.')
      navigate(`/verify-otp?email=${encodeURIComponent(email.trim())}&mode=recovery`)
    } catch (err) {
      toast.error(err?.message || 'Unable to send password reset email.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 pt-24 pb-12">
        <div className="w-full max-w-md bg-white dark:bg-navy-800 rounded-3xl p-8 border border-slate-100 dark:border-navy-700 shadow-card">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-electric-50 dark:bg-electric-900/30 text-electric-600 flex items-center justify-center mx-auto mb-4">
              <KeyRound className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-display font-black text-navy-900 dark:text-white">
              Forgot Password
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Enter your registered email to receive a reset link or OTP
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                Registered Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input pl-10"
                />
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full py-3">
              {loading ? 'Sending...' : 'Send Reset OTP / Link'} <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Remembered your password?{' '}
            <Link to="/login" className="text-electric-600 font-semibold hover:underline">
              Back to Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
