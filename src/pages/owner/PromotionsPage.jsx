import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Megaphone, Trash2, Calendar } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Button } from '../../components/ui/Button'
import { Input, Textarea } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { DEMO_PROMOTIONS } from '../../data/demoData'
import { formatDate } from '../../lib/utils'
import toast from 'react-hot-toast'

export default function PromotionsPage() {
  const [promotions, setPromotions] = useState(DEMO_PROMOTIONS)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', discount: '', discount_type: 'percentage', start_date: '', end_date: '', is_active: true })

  const handleCreate = () => {
    if (!form.title || !form.start_date || !form.end_date) { toast.error('Please fill all required fields.'); return }
    setPromotions(p => [...p, { id: `promo-${Date.now()}`, business_id: '1', ...form, discount: parseFloat(form.discount) || null }])
    toast.success('Campaign created!')
    setShowModal(false)
    setForm({ title: '', description: '', discount: '', discount_type: 'percentage', start_date: '', end_date: '', is_active: true })
  }

  const toggleActive = (id) => { setPromotions(ps => ps.map(p => p.id === id ? { ...p, is_active: !p.is_active } : p)); toast.success('Campaign status updated.') }
  const deletePromo = (id) => { setPromotions(ps => ps.filter(p => p.id !== id)); toast.success('Campaign deleted.') }

  return (
    <DashboardLayout>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-navy-900 dark:text-slate-100">Promotional Campaigns</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{promotions.filter(p => p.is_active).length} active campaigns</p>
        </div>
        <Button onClick={() => setShowModal(true)} leftIcon={<Plus className="w-4 h-4" />}>New Campaign</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {promotions.map((promo, i) => (
          <motion.div key={promo.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="bg-white dark:bg-navy-800 rounded-2xl border border-slate-100 dark:border-navy-700 shadow-card overflow-hidden"
          >
            <div className={`px-5 py-4 ${promo.is_active ? 'bg-gradient-to-r from-electric-600 to-electric-700' : 'bg-slate-200 dark:bg-navy-700'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Megaphone className={`w-5 h-5 ${promo.is_active ? 'text-white' : 'text-slate-500'}`} />
                  <span className={`text-sm font-semibold ${promo.is_active ? 'text-white' : 'text-slate-600 dark:text-slate-400'}`}>{promo.is_active ? 'Active' : 'Inactive'}</span>
                </div>
                {promo.discount && <span className={`font-bold text-xl ${promo.is_active ? 'text-white' : 'text-slate-600 dark:text-slate-400'}`}>{promo.discount}{promo.discount_type === 'percentage' ? '%' : ''}<span className="text-sm font-normal ml-0.5">OFF</span></span>}
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-bold text-navy-900 dark:text-slate-100 mb-1">{promo.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">{promo.description}</p>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-4">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(promo.start_date)} - {formatDate(promo.end_date)}
              </div>
              <div className="flex gap-2">
                <button onClick={() => toggleActive(promo.id)} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors ${promo.is_active ? 'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400'}`}>
                  {promo.is_active ? 'Pause' : 'Activate'}
                </button>
                <button onClick={() => deletePromo(promo.id)} className="p-2 rounded-xl bg-slate-100 dark:bg-navy-700 text-slate-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create New Campaign">
        <div className="space-y-4">
          <Input label="Campaign Title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g., Weekend Special Offer" required />
          <Textarea label="Description" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe your offer..." rows={3} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Discount" type="number" value={form.discount} onChange={e => setForm(f => ({ ...f, discount: e.target.value }))} placeholder="e.g., 20" />
            <div>
              <label className="label">Discount Type</label>
              <select value={form.discount_type} onChange={e => setForm(f => ({ ...f, discount_type: e.target.value }))} className="input">
                <option value="percentage">Percentage (%)</option>
                <option value="flat">Flat Amount</option>
                <option value="emi">EMI Offer</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Start Date" type="date" value={form.start_date} onChange={e => setForm(f => ({ ...f, start_date: e.target.value }))} required />
            <Input label="End Date" type="date" value={form.end_date} onChange={e => setForm(f => ({ ...f, end_date: e.target.value }))} required />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.is_active} onChange={e => setForm(f => ({ ...f, is_active: e.target.checked }))} className="rounded w-4 h-4" />
            <span className="text-sm font-medium text-navy-700 dark:text-slate-300">Activate immediately</span>
          </label>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={handleCreate} className="flex-1">Create Campaign</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  )
}
