import { useState } from 'react'
import { User, Lock, Save } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { useAuthStore } from '../store/authStore'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user, updateProfile, updatePassword } = useAuthStore()
  const [form, setForm] = useState({
    full_name: user?.full_name || user?.name || '',
    mobile_number: user?.mobile_number || '',
    city: user?.city || 'Mangalore',
  })
  const [passForm, setPassForm] = useState({ next: '', confirm: '' })
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingPass, setSavingPass] = useState(false)

  const handleProfileSave = async (e) => {
    e.preventDefault()
    setSavingProfile(true)
    try {
      await updateProfile(form)
      toast.success('Profile updated!')
    } catch (err) {
      toast.error(err?.message || 'Failed to update profile.')
    } finally {
      setSavingProfile(false)
    }
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    if (passForm.next.length < 8) {
      toast.error('New password must be at least 8 characters.')
      return
    }
    if (passForm.next !== passForm.confirm) {
      toast.error('Passwords do not match.')
      return
    }
    setSavingPass(true)
    try {
      await updatePassword(passForm.next)
      toast.success('Password changed successfully!')
      setPassForm({ next: '', confirm: '' })
    } catch (err) {
      toast.error(err?.message || 'Failed to change password.')
    } finally {
      setSavingPass(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 pt-24 pb-16 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-black text-navy-900 dark:text-white">
              Account Profile
            </h1>
            <p className="text-sm text-slate-500">{user?.email}</p>
          </div>
          <Badge variant="primary" className="capitalize">
            {user?.role || 'customer'}
          </Badge>
        </div>

        <Card className="p-6">
          <h2 className="text-lg font-display font-bold text-navy-900 dark:text-white mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-electric-600" /> Personal Details
          </h2>
          <form onSubmit={handleProfileSave} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  className="input"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={form.mobile_number}
                  onChange={(e) => setForm({ ...form, mobile_number: e.target.value })}
                  className="input"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                City
              </label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="input"
              />
            </div>
            <Button type="submit" disabled={savingProfile}>
              <Save className="w-4 h-4" /> {savingProfile ? 'Saving...' : 'Save Profile'}
            </Button>
          </form>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-display font-bold text-navy-900 dark:text-white mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-emerald-600" /> Change Password
          </h2>
          <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
            <div>
              <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                New Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={passForm.next}
                onChange={(e) => setPassForm({ ...passForm, next: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={passForm.confirm}
                onChange={(e) => setPassForm({ ...passForm, confirm: e.target.value })}
                className="input"
              />
            </div>
            <Button type="submit" variant="emerald" disabled={savingPass}>
              {savingPass ? 'Updating...' : 'Update Password'}
            </Button>
          </form>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
