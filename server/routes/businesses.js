import { Router } from 'express'
import { supabaseAdmin, authenticateRequest, requireRole } from '../middleware/auth.js'

const router = Router()

const FALLBACK_BUSINESSES = [
  {
    id: 'biz-1',
    name: 'Spice Garden Restaurant',
    category: 'Restaurants',
    city: 'Mangalore',
    location: 'Neermarga, Near Karavali Institute of Technology, Mangalore',
    rating: 4.8,
    total_reviews: 342,
    total_views: 12480,
    is_verified: true,
    status: 'approved',
  },
]

router.get('/', async (req, res) => {
  try {
    if (supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('businesses')
        .select('*')
        .eq('status', 'approved')
      if (error) throw error
      return res.json({ data, isDemoData: false })
    }
    return res.json({ data: FALLBACK_BUSINESSES, isDemoData: true })
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to fetch businesses' })
  }
})

router.post('/', authenticateRequest, requireRole('owner', 'admin'), async (req, res) => {
  const { name, category, city, address, description } = req.body || {}
  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Business name is required' })
  }

  try {
    if (supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('businesses')
        .insert({
          owner_id: req.user.id,
          name: name.trim(),
          city: city || '',
          address: address || '',
          description: description || '',
          status: 'pending',
        })
        .select()
        .single()
      if (error) throw error
      return res.status(201).json({ data, isDemoData: false })
    }
    return res.status(201).json({
      data: { id: `biz-${Date.now()}`, name: name.trim(), category, city, status: 'pending' },
      isDemoData: true,
    })
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to create business' })
  }
})

export default router
