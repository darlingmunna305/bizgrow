import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Please complete all required fields.')
      return
    }
    setSent(true)
    toast.success('Thank you! Our team will get back to you within 24 hours.')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 pt-28 pb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl font-display font-black text-navy-900 dark:text-white mb-3">
            Contact BizGrow
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Have questions about onboarding your local business, analytics, or partnerships? Reach out to our support team.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            {[
              { icon: Mail, title: 'Email Support', value: 'hello@bizgrow.portal', sub: 'Replies within 24 hours' },
              { icon: Phone, title: 'Phone Helpline', value: '+91 824 227 9200', sub: 'Mon–Sat, 9 AM – 7 PM IST' },
              { icon: MapPin, title: 'Local Hub', value: 'MG Road, Lalbagh', sub: 'Mangalore 575003, Karnataka' },
            ].map(({ icon: Icon, title, value, sub }) => (
              <Card key={title} className="p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-electric-50 dark:bg-electric-900/30 text-electric-600 dark:text-electric-400 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">{title}</p>
                  <p className="font-bold text-navy-900 dark:text-white">{value}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{sub}</p>
                </div>
              </Card>
            ))}
          </div>

          <Card className="lg:col-span-2 p-8">
            {sent ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                <h2 className="text-2xl font-display font-bold text-navy-900 dark:text-white mb-2">
                  Message Received!
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  We&apos;ve logged your enquiry and will respond shortly.
                </p>
                <Button onClick={() => setSent(false)}>Send Another Message</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Aarav Sharma"
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="aarav@example.com"
                      className="input"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Business listing / Analytics / General enquiry"
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-700 dark:text-slate-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="input resize-none"
                  />
                </div>
                <Button type="submit" size="lg">
                  <Send className="w-4 h-4" /> Send Message
                </Button>
              </form>
            )}
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
