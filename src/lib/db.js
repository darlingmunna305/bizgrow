import { supabase, isSupabaseConfigured } from './supabase'

export async function fetchBusinessesFromDB({ onlyApproved = true } = {}) {
  if (!isSupabaseConfigured || !supabase) return null
  let query = supabase.from('businesses').select('*').order('created_at', { ascending: false })
  if (onlyApproved) query = query.eq('status', 'approved')
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function createBusinessInDB(payload) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.')
  }
  const { data, error } = await supabase.from('businesses').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function updateBusinessInDB(id, patch) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured.')
  }
  const { data, error } = await supabase.from('businesses').update(patch).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function fetchProductsFromDB(businessId) {
  if (!isSupabaseConfigured || !supabase) return null
  let q = supabase.from('products_services').select('*').order('created_at', { ascending: false })
  if (businessId) q = q.eq('business_id', businessId)
  const { data, error } = await q
  if (error) throw error
  return data
}

export async function createProductInDB(payload) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.')
  const { data, error } = await supabase.from('products_services').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function deleteProductInDB(id) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.')
  const { error } = await supabase.from('products_services').delete().eq('id', id)
  if (error) throw error
}

export async function fetchPromotionsFromDB(businessId) {
  if (!isSupabaseConfigured || !supabase) return null
  let q = supabase.from('promotions').select('*, businesses(name, city, category)').order('created_at', { ascending: false })
  if (businessId) q = q.eq('business_id', businessId)
  const { data, error } = await q
  if (error) throw error
  return data
}

export async function createPromotionInDB(payload) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.')
  const { data, error } = await supabase.from('promotions').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function fetchReviewsFromDB(businessId) {
  if (!isSupabaseConfigured || !supabase) return null
  let q = supabase.from('reviews').select('*, profiles(full_name)').order('created_at', { ascending: false })
  if (businessId) q = q.eq('business_id', businessId)
  const { data, error } = await q
  if (error) throw error
  return data
}

export async function createReviewInDB(payload) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.')
  const { data, error } = await supabase.from('reviews').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function createEnquiryInDB(payload) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.')
  const { data, error } = await supabase.from('enquiries').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function fetchEnquiriesFromDB({ businessId, userId } = {}) {
  if (!isSupabaseConfigured || !supabase) return null
  let q = supabase.from('enquiries').select('*, businesses(name)').order('created_at', { ascending: false })
  if (businessId) q = q.eq('business_id', businessId)
  if (userId) q = q.eq('user_id', userId)
  const { data, error } = await q
  if (error) throw error
  return data
}

export async function logAnalyticsEvent({ businessId = null, userId = null, eventType, searchQuery = null, category = null, city = null }) {
  if (!isSupabaseConfigured || !supabase) return
  try {
    await supabase.from('analytics_events').insert({
      business_id: businessId,
      user_id: userId,
      event_type: eventType,
      search_query: searchQuery,
      category,
      city,
    })
  } catch {
    // Non-blocking analytics logging
  }
}

export async function fetchAdminStatsFromDB() {
  if (!isSupabaseConfigured || !supabase) return null
  const [profilesRes, bizRes, promoRes, catRes, eventsRes] = await Promise.all([
    supabase.from('profiles').select('*').order('created_at', { ascending: false }),
    supabase.from('businesses').select('*').order('created_at', { ascending: false }),
    supabase.from('promotions').select('*').order('created_at', { ascending: false }),
    supabase.from('business_categories').select('*').order('name'),
    supabase.from('analytics_events').select('*').order('created_at', { ascending: false }).limit(200),
  ])
  return {
    profiles: profilesRes.data || [],
    businesses: bizRes.data || [],
    promotions: promoRes.data || [],
    categories: catRes.data || [],
    events: eventsRes.data || [],
  }
}
