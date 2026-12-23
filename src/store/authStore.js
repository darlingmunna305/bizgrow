import { create } from 'zustand'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

const requireSupabase = () => {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase is not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in bizgrow/.env.'
    )
  }
}

export const useAuthStore = create((set, get) => ({
  user: null,
  profile: null,
  session: null,
  authLoading: true,
  isAuthenticated: false,
  favourites: [],
  recentlyViewed: [],

  initAuth: async () => {
    if (!isSupabaseConfigured || !supabase) {
      set({ user: null, profile: null, session: null, isAuthenticated: false, authLoading: false })
      return
    }

    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        await get().loadUserProfile(session.user, session)
      } else {
        set({ user: null, profile: null, session: null, isAuthenticated: false, authLoading: false })
      }

      supabase.auth.onAuthStateChange(async (_event, nextSession) => {
        if (nextSession?.user) {
          await get().loadUserProfile(nextSession.user, nextSession)
        } else {
          set({
            user: null,
            profile: null,
            session: null,
            isAuthenticated: false,
            favourites: [],
            authLoading: false,
          })
        }
      })
    } catch {
      set({ authLoading: false })
    }
  },

  loadUserProfile: async (authUser, session) => {
    try {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .maybeSingle()

      const mergedUser = {
        id: authUser.id,
        email: authUser.email,
        name: profileData?.full_name || authUser.user_metadata?.full_name || authUser.email?.split('@')[0],
        full_name: profileData?.full_name || authUser.user_metadata?.full_name || '',
        mobile_number: profileData?.mobile_number || authUser.user_metadata?.mobile_number || '',
        role: profileData?.role || authUser.user_metadata?.role || 'customer',
        city: profileData?.city || 'Mangalore',
        status: profileData?.status || 'active',
      }

      const { data: favRows } = await supabase
        .from('favourites')
        .select('business_id')
        .eq('user_id', authUser.id)

      set({
        user: mergedUser,
        profile: mergedUser,
        session,
        isAuthenticated: true,
        favourites: (favRows || []).map((f) => f.business_id),
        authLoading: false,
      })
    } catch {
      set({
        user: {
          id: authUser.id,
          email: authUser.email,
          name: authUser.user_metadata?.full_name || authUser.email?.split('@')[0],
          role: authUser.user_metadata?.role || 'customer',
        },
        session,
        isAuthenticated: true,
        authLoading: false,
      })
    }
  },

  registerWithEmail: async ({ fullName, email, mobileNumber, password, role }) => {
    requireSupabase()
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          mobile_number: mobileNumber,
          role,
        },
        emailRedirectTo: `${window.location.origin}/verify-otp`,
      },
    })
    if (error) throw error
    return data
  },

  verifyEmailOtp: async ({ email, token, type = 'signup' }) => {
    requireSupabase()
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token,
      type,
    })
    if (error) throw error
    if (data?.user && data?.session) {
      await get().loadUserProfile(data.user, data.session)
    }
    return data
  },

  resendOtp: async ({ email, type = 'signup' }) => {
    requireSupabase()
    if (type === 'recovery') {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })
      if (error) throw error
      return
    }
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
    })
    if (error) throw error
  },

  loginWithEmail: async ({ email, password }) => {
    requireSupabase()
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    if (data?.user && data?.session) {
      await get().loadUserProfile(data.user, data.session)
    }
    return get().user
  },

  sendPasswordReset: async (email) => {
    requireSupabase()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    if (error) throw error
  },

  updatePassword: async (newPassword) => {
    requireSupabase()
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    if (error) throw error
  },

  updateProfile: async ({ full_name, mobile_number, city }) => {
    requireSupabase()
    const userId = get().user?.id
    if (!userId) throw new Error('You must be signed in.')
    const { error } = await supabase
      .from('profiles')
      .update({ full_name, mobile_number, city, updated_at: new Date().toISOString() })
      .eq('id', userId)
    if (error) throw error

    set((s) => ({
      user: s.user ? { ...s.user, name: full_name, full_name, mobile_number, city } : null,
      profile: s.profile ? { ...s.profile, name: full_name, full_name, mobile_number, city } : null,
    }))
  },

  logout: async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut()
    }
    set({ user: null, profile: null, session: null, isAuthenticated: false, favourites: [] })
  },

  toggleFavourite: async (businessId) => {
    const { user, favourites } = get()
    if (!user) {
      throw new Error('Please sign in to save favourite businesses.')
    }
    const exists = favourites.includes(businessId)
    if (isSupabaseConfigured && supabase) {
      if (exists) {
        await supabase
          .from('favourites')
          .delete()
          .eq('user_id', user.id)
          .eq('business_id', businessId)
      } else {
        await supabase.from('favourites').insert({ user_id: user.id, business_id: businessId })
      }
    }
    const next = exists ? favourites.filter((id) => id !== businessId) : [...favourites, businessId]
    set({ favourites: next })
    return !exists
  },

  addRecentlyViewed: (businessId) => {
    const current = get().recentlyViewed.filter((id) => id !== businessId)
    set({ recentlyViewed: [businessId, ...current].slice(0, 6) })
  },
}))
