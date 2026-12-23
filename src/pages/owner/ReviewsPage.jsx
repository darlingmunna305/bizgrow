import { useState } from 'react'
import { ThumbsUp, Reply } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Card } from '../../components/ui/Card'
import { DEMO_REVIEWS } from '../../data/demoData'
import { formatDate } from '../../lib/utils'
import toast from 'react-hot-toast'

export default function ReviewsPage() {
  const [reviews] = useState(DEMO_REVIEWS)
  const [replyText, setReplyText] = useState({})
  const [showReply, setShowReply] = useState({})

  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
  const dist = [5,4,3,2,1].map(s => ({ stars: s, count: reviews.filter(r => r.rating === s).length }))

  const submitReply = (id) => {
    if (!replyText[id]?.trim()) { toast.error('Please type a reply.'); return }
    toast.success('Reply posted! (Demo mode)')
    setReplyText(t => ({ ...t, [id]: '' }))
    setShowReply(s => ({ ...s, [id]: false }))
  }

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-display font-bold text-navy-900 dark:text-slate-100 mb-6">Customer Reviews</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="flex flex-col items-center justify-center text-center">
          <div className="text-6xl font-display font-black text-navy-900 dark:text-slate-100 mb-1">{avgRating}</div>
          <div className="flex justify-center text-amber-400 text-2xl mb-1">{'★'.repeat(Math.round(avgRating))}{'☆'.repeat(5 - Math.round(avgRating))}</div>
          <p className="text-sm text-slate-500">{reviews.length} total reviews</p>
        </Card>
        <Card className="lg:col-span-2">
          <h3 className="font-bold text-navy-900 dark:text-slate-100 mb-4">Rating Distribution</h3>
          <div className="space-y-3">
            {dist.map(({ stars, count }) => (
              <div key={stars} className="flex items-center gap-3 text-sm">
                <span className="w-16 text-slate-600 dark:text-slate-400 font-medium">{stars} stars</span>
                <div className="flex-1 bg-slate-100 dark:bg-navy-700 rounded-full h-2">
                  <div className="bg-amber-400 h-2 rounded-full transition-all" style={{ width: `${reviews.length ? (count / reviews.length) * 100 : 0}%` }} />
                </div>
                <span className="w-6 text-slate-500 dark:text-slate-400 text-right">{count}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="space-y-4">
        {reviews.map(r => (
          <Card key={r.id} className="p-5">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-electric-100 dark:bg-electric-900/30 rounded-full flex items-center justify-center text-electric-700 dark:text-electric-400 font-bold flex-shrink-0">{r.user_name.charAt(0)}</div>
                <div>
                  <p className="font-semibold text-navy-900 dark:text-slate-100">{r.user_name}</p>
                  <p className="text-xs text-slate-500">{formatDate(r.created_at)}</p>
                </div>
              </div>
              <div className="flex text-amber-400">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
            </div>
            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-4">{r.comment}</p>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {r.helpful} found helpful</span>
              <button onClick={() => setShowReply(s => ({ ...s, [r.id]: !s[r.id] }))} className="flex items-center gap-1.5 text-xs text-electric-600 dark:text-electric-400 font-medium hover:underline">
                <Reply className="w-3.5 h-3.5" /> Reply
              </button>
            </div>
            {showReply[r.id] && (
              <div className="mt-3 pl-4 border-l-2 border-electric-200 dark:border-electric-800">
                <textarea value={replyText[r.id] || ''} onChange={e => setReplyText(t => ({ ...t, [r.id]: e.target.value }))} placeholder="Write your reply as the business owner..." className="input resize-none mb-2" rows={3} />
                <div className="flex gap-2">
                  <button onClick={() => setShowReply(s => ({ ...s, [r.id]: false }))} className="text-xs px-4 py-2 rounded-lg bg-slate-100 dark:bg-navy-700 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-navy-600 transition-colors">Cancel</button>
                  <button onClick={() => submitReply(r.id)} className="text-xs px-4 py-2 rounded-lg bg-electric-600 text-white hover:bg-electric-700 transition-colors font-medium">Post Reply</button>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </DashboardLayout>
  )
}
