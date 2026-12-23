import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  BadgeCheck,
  Heart,
  Share2,
  ChevronLeft,
  Pencil,
  Trash2,
  Flag,
  Send,
  MessageSquare,
} from 'lucide-react'
import { Navbar } from '../../components/layout/Navbar'
import { Footer } from '../../components/layout/Footer'
import { StarRating } from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { BusinessMap } from '../../components/map/BusinessMap'
import { usePortalStore } from '../../store/portalStore'
import { useAuthStore } from '../../store/authStore'
import { createEnquiryInDB, createReviewInDB, logAnalyticsEvent } from '../../lib/db'
import { isSupabaseConfigured } from '../../lib/supabase'
import { CATEGORY_COLORS, formatDate, formatCurrency } from '../../lib/utils'
import toast from 'react-hot-toast'

export default function BusinessDetailPage() {
  const { id } = useParams()
  const { businesses, products: allProducts, reviews: allReviews, addReview, updateReview, deleteReview, reportReview } = usePortalStore()
  const { user, favourites, toggleFavourite, addRecentlyViewed } = useAuthStore()

  const business = businesses.find((b) => b.id === id) || businesses[0]
  const products = allProducts.filter((p) => p.business_id === business?.id)
  const reviews = allReviews.filter((r) => r.business_id === business?.id)
  const colors = CATEGORY_COLORS[business?.category] || CATEGORY_COLORS.other
  const liked = business ? favourites.includes(business.id) : false

  const [activeTab, setActiveTab] = useState('overview')
  const [reviewForm, setReviewForm] = useState({ rating: 0, comment: '' })
  const [editingReviewId, setEditingReviewId] = useState(null)
  const [contactOpen, setContactOpen] = useState(false)
  const [contactMsg, setContactMsg] = useState({ name: user?.name || '', email: user?.email || '', message: '' })

  useEffect(() => {
    if (business?.id) {
      addRecentlyViewed(business.id)
      logAnalyticsEvent({
        businessId: business.id,
        userId: user?.id || null,
        eventType: 'profile_view',
        category: business.category,
        city: business.city,
      })
    }
  }, [business?.id, business?.category, business?.city, user?.id, addRecentlyViewed])

  if (!business) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Business not found.</p>
      </div>
    )
  }

  const currentUserId = user?.id || 'guest-user'
  const hasReviewed = reviews.some((r) => r.user_id === currentUserId)

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    if (!reviewForm.rating) {
      toast.error('Please select a star rating.')
      return
    }
    if (!reviewForm.comment.trim()) {
      toast.error('Please write a short review comment.')
      return
    }
    if (editingReviewId) {
      updateReview(editingReviewId, { rating: reviewForm.rating, comment: reviewForm.comment.trim() })
      toast.success('Review updated!')
      setEditingReviewId(null)
    } else {
      if (hasReviewed) {
        toast.error('You have already reviewed this business. Edit your existing review instead.')
        return
      }
      if (isSupabaseConfigured && user?.id) {
        try {
          await createReviewInDB({
            business_id: business.id,
            user_id: user.id,
            rating: reviewForm.rating,
            comment: reviewForm.comment.trim(),
          })
        } catch (err) {
          toast.error(err?.message || 'Could not save review to database.')
          return
        }
      }
      addReview({
        business_id: business.id,
        user_id: currentUserId,
        user_name: user?.name || 'Guest Customer',
        rating: reviewForm.rating,
        comment: reviewForm.comment.trim(),
      })
      toast.success('Review submitted!')
    }
    setReviewForm({ rating: 0, comment: '' })
  }

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    if (!contactMsg.message.trim()) {
      toast.error('Please enter your message.')
      return
    }
    if (isSupabaseConfigured) {
      try {
        await createEnquiryInDB({
          business_id: business.id,
          user_id: user?.id || null,
          sender_name: contactMsg.name.trim(),
          sender_email: contactMsg.email.trim(),
          message: contactMsg.message.trim(),
        })
        await logAnalyticsEvent({
          businessId: business.id,
          userId: user?.id || null,
          eventType: 'enquiry',
          category: business.category,
          city: business.city,
        })
      } catch (err) {
        toast.error(err?.message || 'Failed to send enquiry.')
        return
      }
    }
    toast.success(`Enquiry sent to ${business.name}!`)
    setContactOpen(false)
    setContactMsg({ ...contactMsg, message: '' })
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950">
      <Navbar />
      <div className="pt-16">
        <div className="relative h-72 md:h-96 overflow-hidden">
          <img
            src={business.image}
            alt={business.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute top-4 left-4">
            <Link
              to="/explore"
              className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/30 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Back to Explore
            </Link>
          </div>
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              type="button"
              onClick={async () => {
                try {
                  const added = await toggleFavourite(business.id)
                  toast.success(added ? 'Added to favourites!' : 'Removed from favourites')
                } catch (err) {
                  toast.error(err?.message || 'Sign in to save favourites')
                }
              }}
              className={`p-2.5 rounded-xl backdrop-blur-sm transition-colors ${
                liked ? 'bg-rose-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'
              }`}
              aria-label="Toggle favourite"
            >
              <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href)
                toast.success('Business link copied!')
              }}
              className="p-2.5 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-colors"
              aria-label="Share business"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-16 relative z-10 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 ring-4 ring-white dark:ring-navy-700 shadow-lg">
                    <img
                      src={business.logo}
                      alt="logo"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          business.name
                        )}&background=3b82f6&color=fff&size=80`
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h1 className="text-2xl font-display font-black text-navy-900 dark:text-slate-100">
                        {business.name}
                      </h1>
                      {business.is_verified && (
                        <BadgeCheck className="w-6 h-6 text-electric-500" title="Verified Business" />
                      )}
                    </div>
                    <span
                      className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${colors.bg} ${colors.text}`}
                    >
                      {business.category}
                    </span>
                    <div className="flex items-center gap-4 mt-3 flex-wrap">
                      <div className="flex items-center gap-2">
                        <StarRating rating={business.rating} />
                        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                          {business.rating} ({business.total_reviews} reviews)
                        </span>
                      </div>
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          business.is_open
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {business.is_open ? 'Open Now' : 'Closed'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-1 mt-6 border-b border-slate-100 dark:border-navy-700">
                  {['overview', 'products', 'reviews'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`px-5 py-3 text-sm font-semibold capitalize border-b-2 -mb-px transition-colors ${
                        activeTab === tab
                          ? 'border-electric-600 text-electric-600 dark:text-electric-400'
                          : 'border-transparent text-slate-500 hover:text-navy-900 dark:hover:text-slate-100'
                      }`}
                    >
                      {tab} {tab === 'products' ? `(${products.length})` : tab === 'reviews' ? `(${reviews.length})` : ''}
                    </button>
                  ))}
                </div>

                <div className="pt-5">
                  {activeTab === 'overview' && (
                    <div>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                        {business.description}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        {[
                          { icon: MapPin, label: 'Address', value: business.address },
                          { icon: Phone, label: 'Phone', value: business.phone },
                          { icon: Mail, label: 'Email', value: business.email },
                          { icon: Globe, label: 'Website', value: business.website || 'Not listed' },
                        ].map(({ icon: Icon, label, value }) => (
                          <div
                            key={label}
                            className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-navy-700/50 rounded-xl"
                          >
                            <Icon className="w-4 h-4 text-electric-500 flex-shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                                {label}
                              </p>
                              <p className="font-medium text-navy-900 dark:text-slate-100 break-words">
                                {value}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'products' && (
                    <div>
                      {products.length === 0 ? (
                        <div className="text-center py-10 text-slate-500">
                          No products listed yet.
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {products.map((p) => (
                            <div
                              key={p.id}
                              className="flex gap-3 p-3 bg-slate-50 dark:bg-navy-700/50 rounded-xl border border-slate-100 dark:border-navy-700"
                            >
                              <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                                <img
                                  src={p.image}
                                  alt={p.name}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    e.target.src =
                                      'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=200&q=80'
                                  }}
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-sm text-navy-900 dark:text-slate-100 mb-0.5">
                                  {p.name}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-2">
                                  {p.description}
                                </p>
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-electric-600 dark:text-electric-400">
                                    {formatCurrency(p.price)}
                                  </span>
                                  <span
                                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                                      p.in_stock
                                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                                        : 'bg-red-100 text-red-700'
                                    }`}
                                  >
                                    {p.in_stock ? 'In Stock' : 'Out of Stock'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'reviews' && (
                    <div className="space-y-5">
                      <form
                        onSubmit={handleReviewSubmit}
                        className="p-4 bg-electric-50 dark:bg-electric-900/20 rounded-xl border border-electric-100 dark:border-electric-800"
                      >
                        <p className="font-semibold text-sm text-navy-900 dark:text-slate-100 mb-3">
                          {editingReviewId ? 'Edit Your Review' : 'Write a Review'}
                        </p>
                        <div className="mb-3">
                          <StarRating
                            rating={reviewForm.rating}
                            interactive
                            size="lg"
                            onChange={(r) => setReviewForm((f) => ({ ...f, rating: r }))}
                          />
                        </div>
                        <textarea
                          value={reviewForm.comment}
                          onChange={(e) =>
                            setReviewForm((f) => ({ ...f, comment: e.target.value }))
                          }
                          placeholder="Share your experience..."
                          className="input resize-none mb-3"
                          rows={3}
                        />
                        <div className="flex items-center gap-2">
                          <Button type="submit" size="sm">
                            {editingReviewId ? 'Update Review' : 'Submit Review'}
                          </Button>
                          {editingReviewId && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setEditingReviewId(null)
                                setReviewForm({ rating: 0, comment: '' })
                              }}
                            >
                              Cancel
                            </Button>
                          )}
                        </div>
                      </form>

                      {reviews.length === 0 ? (
                        <p className="text-center text-slate-500 py-8">No reviews yet.</p>
                      ) : (
                        reviews.map((r) => (
                          <div
                            key={r.id}
                            className="p-4 bg-slate-50 dark:bg-navy-700/50 rounded-xl space-y-3"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 bg-electric-100 dark:bg-electric-900/30 rounded-full flex items-center justify-center text-electric-700 dark:text-electric-400 font-bold text-sm">
                                  {r.user_name.charAt(0)}
                                </div>
                                <div>
                                  <p className="font-semibold text-sm text-navy-900 dark:text-slate-100">
                                    {r.user_name}
                                  </p>
                                  <p className="text-xs text-slate-500">
                                    {formatDate(r.created_at)}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <StarRating rating={r.rating} />
                                {r.user_id === currentUserId ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingReviewId(r.id)
                                        setReviewForm({ rating: r.rating, comment: r.comment })
                                      }}
                                      className="p-1 text-slate-400 hover:text-electric-600"
                                      title="Edit review"
                                    >
                                      <Pencil className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        deleteReview(r.id)
                                        toast.success('Review deleted')
                                      }}
                                      className="p-1 text-slate-400 hover:text-rose-600"
                                      title="Delete review"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      reportReview(r.id)
                                      toast.success('Review flagged for admin moderation')
                                    }}
                                    className="p-1 text-slate-400 hover:text-amber-600"
                                    title="Report review"
                                  >
                                    <Flag className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-300">
                              {r.comment}
                            </p>
                            {r.owner_reply && (
                              <div className="ml-4 pl-3 border-l-2 border-electric-500 text-xs text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-navy-800/60 p-2.5 rounded-r-lg">
                                <span className="font-semibold text-electric-600 dark:text-electric-400 block mb-0.5">
                                  Owner Response
                                </span>
                                {r.owner_reply}
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </Card>
            </div>

            <div className="space-y-5">
              <Card className="p-5">
                <h3 className="font-bold text-navy-900 dark:text-slate-100 mb-4">
                  Contact Business
                </h3>
                <div className="space-y-3">
                  <a
                    href={`tel:${business.phone}`}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-electric-600 text-white rounded-xl font-semibold text-sm hover:bg-electric-700 transition-colors"
                  >
                    <Phone className="w-4 h-4" /> Call Now
                  </a>
                  <button
                    type="button"
                    onClick={() => setContactOpen((v) => !v)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white dark:bg-navy-700 border border-slate-200 dark:border-navy-600 text-navy-700 dark:text-slate-200 rounded-xl font-semibold text-sm hover:border-electric-400 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" /> Message Owner
                  </button>
                </div>

                {contactOpen && (
                  <form onSubmit={handleContactSubmit} className="mt-4 pt-4 border-t border-slate-100 dark:border-navy-700 space-y-3">
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={contactMsg.name}
                      onChange={(e) => setContactMsg({ ...contactMsg, name: e.target.value })}
                      className="input"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Your email"
                      value={contactMsg.email}
                      onChange={(e) => setContactMsg({ ...contactMsg, email: e.target.value })}
                      className="input"
                    />
                    <textarea
                      required
                      rows={3}
                      placeholder="Write your enquiry..."
                      value={contactMsg.message}
                      onChange={(e) => setContactMsg({ ...contactMsg, message: e.target.value })}
                      className="input resize-none"
                    />
                    <Button type="submit" className="w-full" size="sm">
                      <Send className="w-4 h-4" /> Send Enquiry
                    </Button>
                  </form>
                )}
              </Card>

              <Card className="p-5">
                <h3 className="font-bold text-navy-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-electric-500" /> Operating Hours
                </h3>
                <div className="space-y-2">
                  {Object.entries(business.operating_hours || {}).map(([day, hours]) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span className="font-medium text-navy-700 dark:text-slate-300 capitalize">
                        {day}
                      </span>
                      <span
                        className={
                          hours === 'Closed'
                            ? 'text-red-500 font-medium'
                            : 'text-slate-600 dark:text-slate-400'
                        }
                      >
                        {hours}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5">
                <h3 className="font-bold text-navy-900 dark:text-slate-100 mb-4">
                  Location & Map
                </h3>
                <BusinessMap
                  lat={business.lat}
                  lng={business.lng}
                  name={business.name}
                  address={business.address}
                />
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
