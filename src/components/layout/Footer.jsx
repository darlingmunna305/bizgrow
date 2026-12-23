import { Link } from 'react-router-dom'
import { TrendingUp, Mail, MapPin, Phone } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric-600 to-emerald-500 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-extrabold text-xl text-white">
                Biz<span className="text-electric-400">Grow</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Local Business Promotion and Market Analytics Portal empowering community businesses with AI-driven insights and customer discovery.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/explore" className="hover:text-electric-400 transition-colors">
                  Explore Businesses
                </Link>
              </li>
              <li>
                <Link to="/market-insights" className="hover:text-electric-400 transition-colors">
                  Market Insights
                </Link>
              </li>
              <li>
                <Link to="/register?role=owner" className="hover:text-electric-400 transition-colors">
                  Register Your Business
                </Link>
              </li>
              <li>
                <Link to="/owner" className="hover:text-electric-400 transition-colors">
                  Owner Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Company & Legal
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-electric-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-electric-400 transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-electric-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-electric-400 transition-colors">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-electric-400 flex-shrink-0 mt-0.5" />
                <span>MG Road, Lalbagh, Mangalore 575003, Karnataka</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-electric-400 flex-shrink-0" />
                <span>hello@bizgrow.portal</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-electric-400 flex-shrink-0" />
                <span>+91 824 227 9200</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {CURRENT_YEAR} BizGrow – Local Business Promotion & Market Analytics Portal. All rights reserved.</p>
          <p>Built with React, Tailwind CSS, Recharts, GSAP, Framer Motion & Supabase.</p>
        </div>
      </div>
    </footer>
  )
}
