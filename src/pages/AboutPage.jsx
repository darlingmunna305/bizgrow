import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { TrendingUp, Target, Users, Lightbulb } from 'lucide-react'
import { motion } from 'framer-motion'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-navy-950">
      <Navbar />
      <div className="pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="w-16 h-16 bg-gradient-to-br from-electric-600 to-navy-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl"><TrendingUp className="w-8 h-8 text-white" /></div>
            <h1 className="text-4xl md:text-5xl font-display font-black text-navy-900 dark:text-slate-100 mb-4">About BizGrow</h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">A college community project dedicated to empowering local businesses with the tools they need to grow in the digital age.</p>
          </div>
          <div className="prose max-w-none dark:prose-invert prose-slate mb-16">
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-6">BizGrow was created as part of a Local Business Promotion and Market Analytics project to bridge the gap between local businesses and their communities. We believe every local business deserves access to powerful digital tools previously only available to large enterprises.</p>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">Our platform combines modern web technologies with AI-powered analytics to help business owners understand their customers, optimise their promotions and make data-driven decisions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Target, title: 'Our Mission', desc: 'Empower every local business with professional digital tools to compete and grow in the modern economy.', color: 'bg-electric-100 dark:bg-electric-900/30 text-electric-600 dark:text-electric-400' },
              { icon: Users, title: 'Our Community', desc: 'Building bridges between local business owners and customers to strengthen community economies.', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' },
              { icon: Lightbulb, title: 'Our Innovation', desc: 'Combining AI analytics, market insights and smart promotion tools into one accessible platform.', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' },
            ].map(({ icon: Icon, title, desc, color }, i) => (
              <motion.div key={title} initial={{ opacity: 1, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ delay: i * 0.08 }}
                className="bg-slate-50 dark:bg-navy-800 rounded-2xl p-6 border border-slate-100 dark:border-navy-700 text-center"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${color}`}><Icon className="w-6 h-6" /></div>
                <h3 className="font-bold text-navy-900 dark:text-slate-100 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="bg-gradient-to-br from-navy-900 to-electric-900 rounded-3xl p-10 text-center">
            <h2 className="text-2xl font-display font-bold text-white mb-3">Technology Stack</h2>
            <p className="text-slate-300 mb-6">Built with modern, industry-standard technologies</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['React.js', 'Tailwind CSS', 'Node.js', 'Supabase', 'Recharts', 'GSAP', 'Framer Motion', 'Lucide React'].map(t => (
                <span key={t} className="bg-white/10 border border-white/20 text-white text-sm font-medium px-4 py-2 rounded-full">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
