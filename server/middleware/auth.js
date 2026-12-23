import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

export const supabaseAdmin =
  supabaseUrl && supabaseServiceKey
    ? createClient(supabaseUrl, supabaseServiceKey)
    : null

export async function authenticateRequest(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    // Allow demo mode header when Supabase is not configured
    const demoRole = req.headers['x-demo-role']
    if (!supabaseAdmin && demoRole) {
      req.user = { id: 'demo-user', role: demoRole, isDemo: true }
      return next()
    }
    return res.status(401).json({ error: 'Missing or invalid authorization token' })
  }

  if (!supabaseAdmin) {
    return res.status(503).json({ error: 'Supabase auth is not configured on server' })
  }

  const token = authHeader.slice(7)
  const { data, error } = await supabaseAdmin.auth.getUser(token)
  if (error || !data?.user) {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }

  req.user = {
    id: data.user.id,
    email: data.user.email,
    role: data.user.user_metadata?.role || 'customer',
  }
  return next()
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden: insufficient permissions' })
    }
    return next()
  }
}
