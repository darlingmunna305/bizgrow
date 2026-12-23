import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { Card } from '../components/ui/Card'

export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy'
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 pt-28 pb-20">
        <Card className="p-8 md:p-10 space-y-6">
          <h1 className="text-3xl font-display font-black text-navy-900 dark:text-white">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>
          <p className="text-sm text-slate-500">Last updated: December 2026</p>
          <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {isPrivacy ? (
              <>
                <p>
                  BizGrow collects only the information necessary to provide local business discovery, promotional tools, and market analytics.
                </p>
                <p>
                  Customer demographic insights are aggregated and anonymized, and only collected where voluntarily provided. Authentication credentials are encrypted and never exposed in client-side code.
                </p>
                <p>
                  Simulated demonstration metrics are clearly labelled throughout the platform and are never presented as live business results.
                </p>
              </>
            ) : (
              <>
                <p>
                  By accessing BizGrow, you agree to provide accurate business and review information. Duplicate, fraudulent, or abusive reviews may be removed by platform administrators.
                </p>
                <p>
                  Business owners are responsible for the accuracy of their pricing, product availability, and promotional campaign dates.
                </p>
              </>
            )}
          </div>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
