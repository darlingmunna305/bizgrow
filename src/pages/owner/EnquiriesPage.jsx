import { useEffect, useState } from 'react'
import { MessageSquare, Mail, Calendar } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { useAuthStore, usePortalStore } from '../../store'
import { fetchEnquiriesFromDB } from '../../lib/db'
import { formatDate } from '../../lib/utils'

export default function EnquiriesPage() {
  const user = useAuthStore((s) => s.user)
  const businesses = usePortalStore((s) => s.businesses)
  const myBiz = businesses.find((b) => b.owner_id === user?.id) || businesses[0]
  const [enquiries, setEnquiries] = useState([])

  useEffect(() => {
    if (!myBiz?.id) return
    fetchEnquiriesFromDB({ businessId: myBiz.id })
      .then((rows) => {
        if (rows) setEnquiries(rows)
      })
      .catch(() => {})
  }, [myBiz?.id])

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl font-display font-bold text-navy-900 dark:text-white flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-electric-600" />
          Customer Enquiries
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Messages and leads submitted by customers on your business profile.
        </p>
      </div>

      {enquiries.length === 0 ? (
        <Card className="p-10 text-center text-slate-500 text-sm">
          No customer enquiries received yet. Enquiries submitted via your public listing will appear here.
        </Card>
      ) : (
        <div className="space-y-3">
          {enquiries.map((eq) => (
            <Card key={eq.id} className="p-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-bold text-navy-900 dark:text-white">{eq.sender_name}</p>
                  <Badge variant={eq.status === 'replied' ? 'success' : 'primary'}>
                    {eq.status}
                  </Badge>
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mb-2">
                  <Mail className="w-3.5 h-3.5" /> {eq.sender_email}
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300">{eq.message}</p>
              </div>
              <span className="text-xs text-slate-400 inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {formatDate(eq.created_at)}
              </span>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
