import { Router } from 'express'
import { supabaseAdmin } from '../middleware/auth.js'

const router = Router()

router.get('/overview', async (req, res) => {
  const range = req.query.range || 'monthly'
  try {
    if (supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('analytics')
        .select('*')
        .order('metric_date', { ascending: true })
        .limit(30)
      if (!error && data?.length) {
        return res.json({ range, data, isDemoData: false })
      }
    }

    return res.json({
      range,
      isDemoData: true,
      note: 'Simulated demonstration analytics data',
      summary: {
        totalViews: 12480,
        monthlyRevenue: 729000,
        engagementRate: 82.4,
        conversionLift: 25,
      },
    })
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Analytics query failed' })
  }
})

export default router
