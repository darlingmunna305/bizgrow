import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { 
  TrendingUp, ArrowRight, Star, Building2, Users, 
  BarChart3, Brain, Shield, Megaphone, ChevronRight,
  CheckCircle2, Zap, Target, Eye
} from 'lucide-react'
import { useInView as useInViewHook } from 'react-intersection-observer'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { BusinessCard } from '../components/business/BusinessCard'
import { 
  DEMO_BUSINESSES, DEMO_TESTIMONIALS, DEMO_PLATFORM_STATS 
} from '../data/demoData'

function StatItem({ value, label, suffix = '', prefix = '' }) {
  const [ref, inView] = useInViewHook({ threshold: 0.2, triggerOnce: true })
  const target = typeof value === 'number' ? value : parseFloat(value) || 0
  const isDecimal = !Number.isInteger(target)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    let frameId
    const duration = 1200
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = target * eased
      setDisplay(isDecimal ? Number(current.toFixed(1)) : Math.round(current))
      if (progress < 1) frameId = requestAnimationFrame(tick)
    }
    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [inView, target, isDecimal])

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-display font-black text-white mb-2">
        {prefix}
        {display.toLocaleString('en-IN')}
        {suffix}
      </div>
      <div className="text-slate-300 text-sm font-medium">{label}</div>
    </div>
  )
}

function FeatureCard({ icon: Icon, title, description, color, delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 1, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-white dark:bg-navy-800 rounded-2xl p-6 border border-slate-100 dark:border-navy-700 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-display font-bold text-navy-900 dark:text-slate-100 mb-2 group-hover:text-electric-600 dark:group-hover:text-electric-400 transition-colors">
        {title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
    </motion.div>
  )
}

function HowItWorksStep({ number, title, description, delay }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 1, x: 0 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="flex gap-5"
    >
      <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-electric-600 text-white font-display font-bold text-lg flex items-center justify-center shadow-lg shadow-electric-600/30">
        {number}
      </div>
      <div>
        <h3 className="font-display font-bold text-navy-900 dark:text-slate-100 text-lg mb-1">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-navy-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[720px] lg:min-h-screen flex items-center overflow-hidden animated-gradient">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/20 via-transparent to-navy-950/40" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-electric-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-float" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="inline-flex items-center gap-2 bg-white/[0.07] backdrop-blur-sm border border-white/15 text-white/90 text-sm font-semibold px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
                Mangalore&apos;s local business platform
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-[68px] font-display font-black text-white leading-[1.02] tracking-tight mb-6">
                Discover local.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-300 via-sky-300 to-emerald-300">
                  Grow with insight.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-8 max-w-xl">
                Find trusted businesses across Mangalore and give local owners the analytics, visibility and smart tools to grow.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link to="/explore" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-navy-900 font-bold rounded-xl hover:bg-slate-100 transition-all duration-200 hover:-translate-y-0.5 shadow-xl">
                  <Building2 className="w-5 h-5" /> Explore Businesses
                </Link>
                <Link to="/register?role=owner" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-electric-600 text-white font-bold rounded-xl hover:bg-electric-500 transition-all duration-200 hover:-translate-y-0.5 shadow-xl shadow-electric-900/30">
                  List your business <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
                {['Free to explore', 'Verified listings', 'Local market insights'].map(t => (
                  <div key={t} className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" /> {t}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="hidden lg:block relative">
              <div className="relative animate-float">
                <div className="glass rounded-2xl p-6 shadow-2xl">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="text-xs text-white/60 font-medium">Business Analytics</p>
                      <p className="text-white font-bold text-lg">Spice Garden Restaurant</p>
                    </div>
                    <span className="bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-400/30">▲ 25% this month</span>
                  </div>
                  <div className="flex items-end gap-2 h-28 mb-4">
                    {[40, 65, 50, 80, 70, 95, 85].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-lg transition-all" style={{ height: `${h}%`, background: i === 5 ? 'linear-gradient(to top, #3b82f6, #60a5fa)' : 'rgba(255,255,255,0.15)' }} />
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-white/50">
                    {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <span key={d}>{d}</span>)}
                  </div>
                </div>
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3, delay: 0.5 }} className="absolute -top-6 -right-6 glass rounded-xl p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-emerald-300" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-xl">4.8★</p>
                      <p className="text-white/60 text-xs">Avg Rating</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 3.5, delay: 1 }} className="absolute -bottom-6 -left-6 glass rounded-xl p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-electric-500/20 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-electric-300" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-xl">1,842</p>
                      <p className="text-white/60 text-xs">Customers</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L1440 80L1440 20C1200 70 960 0 720 40C480 80 240 10 0 50V80Z" className="fill-white dark:fill-navy-950" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-br from-navy-900 to-electric-900 relative overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-10" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <StatItem value={DEMO_PLATFORM_STATS.total_businesses} label="Registered Businesses" suffix="+" />
            <StatItem value={DEMO_PLATFORM_STATS.active_customers} label="Active Customers" suffix="+" />
            <StatItem value={DEMO_PLATFORM_STATS.products_listed} label="Products Listed" suffix="+" />
            <StatItem value={73.6} label="Customer Engagement" suffix="%" />
          </div>
          <p className="text-center text-slate-500 text-xs mt-8">* Simulated demonstration data</p>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="py-20 bg-slate-50 dark:bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-electric-50 dark:bg-electric-900/20 text-electric-700 dark:text-electric-400 text-sm font-semibold px-4 py-2 rounded-full mb-4">
              <Building2 className="w-4 h-4" /> Featured Local Businesses
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-navy-900 dark:text-slate-100 mb-4">Discover Local Gems</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Explore verified local businesses, compare services and find exactly what you need.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {DEMO_BUSINESSES.slice(0, 6).map((b, i) => <BusinessCard key={b.id} business={b} index={i} />)}
          </div>
          <div className="text-center">
            <Link to="/explore" className="inline-flex items-center gap-2 px-8 py-4 bg-electric-600 text-white font-bold rounded-xl hover:bg-electric-700 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-electric-600/30">
              View All Businesses <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white dark:bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-sm font-semibold px-4 py-2 rounded-full mb-6">
                <Target className="w-4 h-4" /> How It Works
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-navy-900 dark:text-slate-100 mb-4">Four Simple Steps to Business Growth</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">Getting started with BizGrow is straightforward. Register, promote, analyse and grow.</p>
              <div className="space-y-8">
                {[
                  { number: '01', title: 'Register Your Business', description: 'Create your business profile in minutes. Add photos, descriptions, contact details and product listings easily.' },
                  { number: '02', title: 'Promote Your Products', description: 'Create eye-catching promotional campaigns, set discounts and reach thousands of local customers.' },
                  { number: '03', title: 'Understand Your Market', description: 'Access real-time analytics, competitor insights and customer behaviour data to make informed decisions.' },
                  { number: '04', title: 'Grow Your Business', description: 'Use AI-powered recommendations to optimise your strategy and achieve measurable business growth.' },
                ].map((step, i) => <HowItWorksStep key={step.number} {...step} delay={i * 0.15} />)}
              </div>
            </div>
            <div className="hidden lg:flex items-center justify-center">
              <div className="w-full rounded-3xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 p-5 shadow-card-hover">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-600 dark:text-electric-400">Business overview</p>
                    <p className="mt-1 text-lg font-display font-bold text-navy-900 dark:text-white">This week</p>
                  </div>
                  <span className="px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold">+18.4%</span>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[['2.4K','Views'], ['684','Engaged'], ['32','Leads']].map(([value, label]) => (
                    <div key={label} className="rounded-xl bg-slate-50 dark:bg-navy-900 px-3 py-4">
                      <p className="text-lg font-display font-black text-navy-900 dark:text-white">{value}</p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="h-36 flex items-end gap-2 rounded-2xl border border-slate-100 dark:border-navy-700 bg-slate-50/70 dark:bg-navy-900/60 px-4 pb-4 pt-6">
                  {[42, 58, 51, 72, 64, 88, 82].map((height, i) => (
                    <div key={i} className="flex-1 flex items-end">
                      <div
                        className={`w-full rounded-t-md ${i === 5 ? 'bg-electric-600' : 'bg-electric-200 dark:bg-navy-700'}`}
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  ))}
                </div>
                <Link to="/register?role=owner" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-electric-600 dark:text-electric-400 hover:gap-3 transition-all">
                  Open owner dashboard <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50 dark:bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 text-sm font-semibold px-4 py-2 rounded-full mb-4">
              <Zap className="w-4 h-4" /> Platform Features
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-navy-900 dark:text-slate-100 mb-4">Everything You Need to Succeed</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">A complete toolkit for local business promotion, analytics and customer management.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Megaphone, title: 'Business Promotion', description: 'Create campaigns, run discounts and reach more local customers with targeted promotional tools.', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400', delay: 0 },
              { icon: BarChart3, title: 'Market Analytics', description: 'Track visitors, revenue, engagement and competitor performance with interactive dashboards.', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400', delay: 0.1 },
              { icon: Users, title: 'Customer Insights', description: 'Understand customer demographics, preferences and behaviour to optimise your offerings.', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400', delay: 0.2 },
              { icon: Eye, title: 'Competitor Analysis', description: 'Compare ratings, prices and engagement against local competitors to stay ahead.', color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400', delay: 0.3 },
              { icon: Brain, title: 'AI Recommendations', description: 'Get personalised, actionable recommendations powered by AI to grow your business faster.', color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400', delay: 0.4 },
              { icon: Shield, title: 'Secure & Reliable', description: 'Enterprise-grade security with role-based access control and encrypted data storage.', color: 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400', delay: 0.5 },
            ].map(f => <FeatureCard key={f.title} {...f} />)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-display font-black text-navy-900 dark:text-slate-100 mb-4">Trusted by Local Business Owners</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DEMO_TESTIMONIALS.map((t, i) => (
              <motion.div key={t.id} initial={{ opacity: 1, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-slate-50 dark:bg-navy-800 rounded-2xl p-6 border border-slate-100 dark:border-navy-700"
              >
                <div className="flex text-amber-400 mb-4">{[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}</div>
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-electric-200 dark:ring-electric-800"
                    onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=3b82f6&color=fff` }}
                  />
                  <div>
                    <p className="font-semibold text-sm text-navy-900 dark:text-slate-100">{t.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.business}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 animated-gradient relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 1, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }}>
            <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-6">Ready to Grow Your Business?</h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">Join thousands of local businesses using BizGrow to reach more customers.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/register?role=owner" className="inline-flex items-center gap-2 px-10 py-4 bg-white text-navy-900 font-bold rounded-xl hover:bg-slate-100 transition-all duration-200 hover:-translate-y-0.5 shadow-xl text-lg">
                Start for Free <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/explore" className="inline-flex items-center gap-2 px-10 py-4 bg-white/10 text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-200 hover:-translate-y-0.5 text-lg">
                Explore Businesses
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
