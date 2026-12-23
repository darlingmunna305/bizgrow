import { create } from 'zustand'
import {
  DEMO_BUSINESSES,
  DEMO_PRODUCTS,
  DEMO_PROMOTIONS,
  DEMO_REVIEWS,
  BUSINESS_CATEGORIES,
} from '../data/demoData'

const normalizeBusiness = (b) => ({
  ...b,
  is_verified: b.is_verified ?? b.verified ?? false,
  is_open: b.is_open ?? b.isOpen ?? true,
  total_reviews: b.total_reviews ?? b.reviewCount ?? 0,
  total_views: b.total_views ?? b.views ?? 0,
  operating_hours: b.operating_hours || {
    mon: b.hours || '9:00 AM – 9:00 PM',
    tue: b.hours || '9:00 AM – 9:00 PM',
    wed: b.hours || '9:00 AM – 9:00 PM',
    thu: b.hours || '9:00 AM – 9:00 PM',
    fri: b.hours || '9:00 AM – 10:00 PM',
    sat: b.hours || '9:00 AM – 10:00 PM',
    sun: '10:00 AM – 9:00 PM',
  },
})

const normalizeProduct = (p) => ({
  ...p,
  business_id: p.business_id ?? p.businessId,
  in_stock: p.in_stock ?? p.inStock ?? true,
})

const normalizeReview = (r) => ({
  ...r,
  business_id: r.business_id ?? r.businessId,
  user_id: r.user_id ?? r.userId,
  user_name: r.user_name ?? r.userName,
  created_at: r.created_at ?? r.createdAt,
  owner_reply: r.owner_reply ?? r.ownerReply ?? null,
})

export const usePortalStore = create((set) => ({
  businesses: DEMO_BUSINESSES.map(normalizeBusiness),
  products: DEMO_PRODUCTS.map(normalizeProduct),
  promotions: DEMO_PROMOTIONS,
  reviews: DEMO_REVIEWS.map(normalizeReview),
  categories: BUSINESS_CATEGORIES,
  users: [
    { id: 'demo-customer-1', name: 'Aarav Sharma', email: 'customer@bizgrow.demo', role: 'customer', status: 'active', joined: '2026-09-14' },
    { id: 'demo-owner-1', name: 'Priya Nair', email: 'owner@bizgrow.demo', role: 'owner', status: 'active', joined: '2026-08-02' },
    { id: 'user-2', name: 'Meera Krishnan', email: 'meera@example.com', role: 'customer', status: 'active', joined: '2026-10-19' },
    { id: 'user-4', name: 'Vikram Joshi', email: 'vikram@fixitpro.in', role: 'owner', status: 'active', joined: '2026-11-28' },
  ],
  notifications: [
    { id: 'n-1', title: 'New 5-star review received', message: 'Aarav Sharma reviewed Spice Garden Restaurant.', read: false, createdAt: '2026-12-12' },
    { id: 'n-2', title: 'Campaign milestone reached', message: 'Weekend Family Combo passed 8,000 impressions.', read: false, createdAt: '2026-12-14' },
    { id: 'n-3', title: 'AI Weekly Insight ready', message: 'Product views grew 25% — check recommended actions.', read: true, createdAt: '2026-12-16' },
  ],

  // Business actions
  updateBusiness: (id, patch) =>
    set((s) => ({
      businesses: s.businesses.map((b) => (b.id === id ? normalizeBusiness({ ...b, ...patch }) : b)),
    })),

  addBusiness: (biz) =>
    set((s) => ({
      businesses: [normalizeBusiness({ id: `biz-${Date.now()}`, rating: 5.0, reviewCount: 0, views: 0, status: 'pending', verified: false, ...biz }), ...s.businesses],
    })),

  // Product actions
  addProduct: (product) =>
    set((s) => ({
      products: [normalizeProduct({ id: `prod-${Date.now()}`, views: 0, sales: 0, ...product }), ...s.products],
    })),
  updateProduct: (id, patch) =>
    set((s) => ({
      products: s.products.map((p) => (p.id === id ? normalizeProduct({ ...p, ...patch }) : p)),
    })),
  deleteProduct: (id) =>
    set((s) => ({ products: s.products.filter((p) => p.id !== id) })),

  // Promotion actions
  addPromotion: (promo) =>
    set((s) => ({
      promotions: [{ id: `promo-${Date.now()}`, impressions: 0, clicks: 0, conversions: 0, status: 'active', ...promo }, ...s.promotions],
    })),
  togglePromotionStatus: (id) =>
    set((s) => ({
      promotions: s.promotions.map((p) =>
        p.id === id ? { ...p, status: p.status === 'active' ? 'paused' : 'active' } : p
      ),
    })),
  deletePromotion: (id) =>
    set((s) => ({ promotions: s.promotions.filter((p) => p.id !== id) })),

  // Review actions
  addReview: (review) =>
    set((s) => ({
      reviews: [normalizeReview({ id: `rev-${Date.now()}`, created_at: new Date().toISOString().slice(0, 10), reported: false, ...review }), ...s.reviews],
    })),
  updateReview: (id, patch) =>
    set((s) => ({
      reviews: s.reviews.map((r) => (r.id === id ? normalizeReview({ ...r, ...patch }) : r)),
    })),
  deleteReview: (id) =>
    set((s) => ({ reviews: s.reviews.filter((r) => r.id !== id) })),
  replyToReview: (id, reply) =>
    set((s) => ({
      reviews: s.reviews.map((r) => (r.id === id ? { ...r, owner_reply: reply, ownerReply: reply } : r)),
    })),
  reportReview: (id) =>
    set((s) => ({
      reviews: s.reviews.map((r) => (r.id === id ? { ...r, reported: true } : r)),
    })),

  // Admin actions
  setBusinessStatus: (id, status) =>
    set((s) => ({
      businesses: s.businesses.map((b) =>
        b.id === id ? { ...b, status, verified: status === 'approved', is_verified: status === 'approved' } : b
      ),
    })),
  toggleUserStatus: (id) =>
    set((s) => ({
      users: s.users.map((u) => (u.id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u)),
    })),
  addCategory: (name) =>
    set((s) => ({
      categories: [...s.categories, { id: name.toLowerCase().replace(/\s+/g, '-'), name, icon: 'Store', count: 0 }],
    })),
  markAllNotificationsRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    })),
}))
