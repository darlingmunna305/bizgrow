import { useState } from 'react'
import { Save, Building2, CheckCircle2 } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input, Textarea } from '../../components/ui/Input'
import { useAuthStore, usePortalStore } from '../../store'
import { createBusinessInDB, updateBusinessInDB } from '../../lib/db'
import { isSupabaseConfigured } from '../../lib/supabase'
import { BUSINESS_CATEGORIES } from '../../lib/utils'
import toast from 'react-hot-toast'

export default function BusinessProfilePage() {
  const user = useAuthStore((s) => s.user)
  const { businesses, updateBusiness, addBusiness } = usePortalStore()
  const myBusiness = businesses.find((b) => b.owner_id === user?.id) || businesses[0]

  const [form, setForm] = useState({
    name: myBusiness?.name || '',
    category: myBusiness?.category || 'Restaurants and Hotels',
    city: myBusiness?.city || 'Mangalore',
    address: myBusiness?.address || '',
    phone: myBusiness?.phone || '',
    email: myBusiness?.email || '',
    website: myBusiness?.website || '',
    maps_url: myBusiness?.maps_url || '',
    opening_time: '09:00 AM',
    closing_time: '09:30 PM',
    description: myBusiness?.description || '',
    image: myBusiness?.image || '',
    logo: myBusiness?.logo || '',
    is_open: myBusiness?.is_open ?? true,
  })
  const [saving, setSaving] = useState(false)

  const handleSave = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      toast.error('Business name is required.')
      return
    }
    setSaving(true)
    const hoursLabel = `${form.opening_time} – ${form.closing_time}`
    try {
      if (isSupabaseConfigured && user?.id) {
        const payload = {
          owner_id: user.id,
          name: form.name.trim(),
          category: form.category,
          city: form.city,
          address: form.address,
          phone: form.phone,
          email: form.email,
          website: form.website,
          maps_url: form.maps_url,
          description: form.description,
          logo_url: form.logo,
          photos: form.image ? [form.image] : [],
          is_open: form.is_open,
          opening_hours: {
            mon: hoursLabel,
            tue: hoursLabel,
            wed: hoursLabel,
            thu: hoursLabel,
            fri: hoursLabel,
            sat: hoursLabel,
            sun: hoursLabel,
          },
        }
        if (myBusiness?.owner_id === user.id) {
          await updateBusinessInDB(myBusiness.id, payload)
        } else {
          const created = await createBusinessInDB(payload)
          addBusiness(created)
        }
      }
      updateBusiness(myBusiness.id, {
        ...form,
        location: form.city,
        hours: hoursLabel,
        isOpen: form.is_open,
      })
      toast.success('Business profile saved!')
    } catch (err) {
      toast.error(err?.message || 'Failed to save business profile.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-navy-900 dark:text-white flex items-center gap-2">
            <Building2 className="w-6 h-6 text-electric-600" />
            Business Profile & Availability
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your public listing, branding, contact details, and open status.
          </p>
        </div>
        {myBusiness?.is_verified && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4" /> Verified Listing
          </span>
        )}
      </div>

      <Card className="p-6">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Business Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <div>
              <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="input"
              >
                {BUSINESS_CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="City / Neighbourhood"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
            <Input
              label="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Business Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Input
              label="Website"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>

          <Input
            label="Full Street Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />

          <div className="grid sm:grid-cols-3 gap-4">
            <Input
              label="Google Maps Link"
              placeholder="https://maps.google.com/..."
              value={form.maps_url}
              onChange={(e) => setForm({ ...form, maps_url: e.target.value })}
            />
            <Input
              label="Opening Time"
              value={form.opening_time}
              onChange={(e) => setForm({ ...form, opening_time: e.target.value })}
            />
            <Input
              label="Closing Time"
              value={form.closing_time}
              onChange={(e) => setForm({ ...form, closing_time: e.target.value })}
            />
          </div>

          <Textarea
            label="Business Description"
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Cover Image URL"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
            <Input
              label="Logo URL"
              value={form.logo}
              onChange={(e) => setForm({ ...form, logo: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-navy-900/60 border border-slate-200 dark:border-navy-700">
            <div>
              <p className="font-semibold text-sm text-navy-900 dark:text-white">
                Business Availability
              </p>
              <p className="text-xs text-slate-500">
                Toggle whether customers see your business as Open Now or Closed.
              </p>
            </div>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_open}
                onChange={(e) => setForm({ ...form, is_open: e.target.checked })}
                className="w-4 h-4 accent-emerald-600"
              />
              <span className="text-sm font-semibold text-navy-900 dark:text-white">
                {form.is_open ? 'Open' : 'Closed'}
              </span>
            </label>
          </div>

          <Button type="submit" size="lg" disabled={saving}>
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </form>
      </Card>
    </DashboardLayout>
  )
}
