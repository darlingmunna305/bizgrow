import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit2, Trash2, Package, Search, Eye } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Button } from '../../components/ui/Button'
import { Input, Textarea } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { DEMO_PRODUCTS } from '../../data/demoData'
import { formatCurrency } from '../../lib/utils'
import toast from 'react-hot-toast'

export default function ProductsPage() {
  const [products, setProducts] = useState(DEMO_PRODUCTS)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', price: '', category: '', description: '', in_stock: true, image: '' })

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

  const openEdit = (product) => {
    setEditing(product)
    setForm({ name: product.name, price: product.price, category: product.category, description: product.description, in_stock: product.in_stock, image: product.image })
    setShowModal(true)
  }

  const openAdd = () => { setEditing(null); setForm({ name: '', price: '', category: '', description: '', in_stock: true, image: '' }); setShowModal(true) }

  const handleSave = () => {
    if (!form.name || !form.price) { toast.error('Name and price are required.'); return }
    if (editing) {
      setProducts(ps => ps.map(p => p.id === editing.id ? { ...p, ...form, price: parseFloat(form.price) } : p))
      toast.success('Product updated!')
    } else {
      setProducts(ps => [...ps, { id: `p-${Date.now()}`, business_id: '1', ...form, price: parseFloat(form.price), views: 0 }])
      toast.success('Product added!')
    }
    setShowModal(false)
  }

  const handleDelete = (id) => { setProducts(ps => ps.filter(p => p.id !== id)); toast.success('Product deleted.') }

  return (
    <DashboardLayout>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-navy-900 dark:text-slate-100">Products and Services</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{products.length} products listed</p>
        </div>
        <Button onClick={openAdd} leftIcon={<Plus className="w-4 h-4" />}>Add Product</Button>
      </div>
      <div className="relative mb-5 max-w-sm">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." className="input pl-10" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-white dark:bg-navy-800 rounded-2xl border border-slate-100 dark:border-navy-700 shadow-card overflow-hidden group"
          >
            <div className="relative h-40 overflow-hidden">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={e => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400&q=80' }}
              />
              <div className="absolute top-2 right-2">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${p.in_stock ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>{p.in_stock ? 'In Stock' : 'Out of Stock'}</span>
              </div>
            </div>
            <div className="p-4">
              <p className="font-semibold text-navy-900 dark:text-slate-100 mb-0.5">{p.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{p.category}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">{p.description}</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-electric-600 dark:text-electric-400 text-lg">{formatCurrency(p.price)}</span>
                <div className="flex items-center gap-1 text-xs text-slate-500"><Eye className="w-3 h-3" /> {p.views}</div>
              </div>
              <div className="flex gap-2 mt-3">
                <Button variant="ghost" size="xs" onClick={() => openEdit(p)} leftIcon={<Edit2 className="w-3.5 h-3.5" />} className="flex-1">Edit</Button>
                <Button variant="danger" size="xs" onClick={() => handleDelete(p.id)} leftIcon={<Trash2 className="w-3.5 h-3.5" />} className="flex-1">Delete</Button>
              </div>
            </div>
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16 text-slate-500">
            <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="font-medium">No products found.</p>
          </div>
        )}
      </div>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Product' : 'Add New Product'}>
        <div className="space-y-4">
          <Input label="Product Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Product name" required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Price (INR)" type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="0.00" required />
            <Input label="Category" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} placeholder="Category" />
          </div>
          <Textarea label="Description" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Product description" rows={3} />
          <Input label="Image URL" value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} placeholder="https://..." hint="Paste an image URL" />
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.in_stock} onChange={e => setForm(f => ({ ...f, in_stock: e.target.checked }))} className="rounded w-4 h-4" />
            <span className="text-sm font-medium text-navy-700 dark:text-slate-300">In Stock</span>
          </label>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={handleSave} className="flex-1">{editing ? 'Update Product' : 'Add Product'}</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  )
}
