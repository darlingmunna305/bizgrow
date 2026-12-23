import { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Send, Sparkles, TrendingUp, AlertTriangle, Lightbulb, CheckCircle, Loader2 } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { DEMO_AI_INSIGHTS } from '../../data/demoData'
import { apiClient } from '../../lib/api'

const PREDEFINED_QUESTIONS = [
  'How can I improve my customer engagement?',
  'Which products should I discount this month?',
  'What promotional strategy for the festive season?',
  'How does my rating compare to competitors?',
  'What are the top market trends in my category?',
]

const AI_RESPONSES = {
  'How can I improve my customer engagement?': 'Based on your business data, here are 3 key strategies:\n\n1. **Respond to reviews promptly** — Businesses that reply within 24 hours see 30% higher return rates.\n\n2. **Run weekly promotions** — Your engagement spikes by 45% during promotional periods.\n\n3. **Share product updates regularly** — Your active customers check the platform 3x per week on average.',
  'Which products should I discount this month?': 'Analysing your product performance:\n\n**Weak performers** (consider 20-30% discount):\n- Cotton Kurti Set — 376 views, 4% conversion (below 12% category average)\n\n**High demand** (maintain pricing):\n- Chicken Biryani — 620 views, strong conversion\n\n**Recommendation**: Bundle the Cotton Kurti with accessories at 15% off to increase average order value.',
}

const getIcon = (type) => {
  if (type === 'opportunity') return <TrendingUp className="w-5 h-5 text-electric-600" />
  if (type === 'warning') return <AlertTriangle className="w-5 h-5 text-amber-600" />
  if (type === 'trend') return <Sparkles className="w-5 h-5 text-purple-600" />
  if (type === 'success') return <CheckCircle className="w-5 h-5 text-emerald-600" />
  return <Lightbulb className="w-5 h-5 text-yellow-600" />
}

const getCardBg = (type) => {
  if (type === 'opportunity') return 'border-electric-200 dark:border-electric-800 bg-electric-50/50 dark:bg-electric-900/10'
  if (type === 'warning') return 'border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-900/10'
  if (type === 'trend') return 'border-purple-200 dark:border-purple-800 bg-purple-50/50 dark:bg-purple-900/10'
  if (type === 'success') return 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-900/10'
  return 'border-slate-200 dark:border-navy-700'
}

function formatResponse(text) {
  return text.split('\n').map((line, i) => {
    if (line.match(/\*\*(.*?)\*\*/)) {
      const parts = line.split(/\*\*(.*?)\*\*/g)
      return <p key={i} className="text-slate-700 dark:text-slate-300">{parts.map((p, j) => j % 2 === 1 ? <strong key={j} className="text-navy-900 dark:text-slate-100">{p}</strong> : p)}</p>
    }
    if (line.trim() === '') return <br key={i} />
    return <p key={i} className="text-slate-700 dark:text-slate-300">{line}</p>
  })
}

export default function AIInsightsPage() {
  const [chatInput, setChatInput] = useState('')
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am your AI Business Assistant. I can help you understand your business performance and suggest actionable strategies. What would you like to know?' }
  ])
  const [loading, setLoading] = useState(false)

  const sendMessage = async (text) => {
    const question = text || chatInput.trim()
    if (!question) return
    setMessages(m => [...m, { role: 'user', content: question }])
    setChatInput('')
    setLoading(true)
    try {
      const res = await apiClient.post('/ai/chat', { message: question })
      const reply = res.data?.reply
      if (reply) {
        setMessages((m) => [...m, { role: 'assistant', content: reply }])
        setLoading(false)
        return
      }
    } catch {
      // Backend offline or unconfigured — use clearly labelled Demo Mode
    }
    await new Promise((r) => setTimeout(r, 600))
    const response = AI_RESPONSES[question] || `Thank you for your question about "${question}".\n\nBased on your business analytics:\n\n📊 Your business is performing well with a 4.8-star rating and 25% view growth this month.\n\n💡 Recommendation: Focus on converting your high view count into customer enquiries by improving product descriptions and running a targeted promotional campaign.\n\n*Note: Demo Mode response. Configure OPENAI_API_KEY on the backend for live AI insights.*`
    setMessages((m) => [...m, { role: 'assistant', content: response }])
    setLoading(false)
  }

  return (
    <DashboardLayout>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-electric-600 rounded-xl flex items-center justify-center">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold text-navy-900 dark:text-slate-100">AI Business Insights</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Powered by AI — Demo mode active</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-lg font-display font-bold text-navy-900 dark:text-slate-100">Automated Insights</h2>
          {DEMO_AI_INSIGHTS.map((insight, i) => (
            <motion.div key={insight.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className={`p-5 rounded-2xl border ${getCardBg(insight.type)}`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">{getIcon(insight.type)}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-navy-900 dark:text-slate-100">{insight.title}</h3>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${insight.impact === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : insight.impact === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'}`}>{insight.impact} Impact</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">{insight.message}</p>
                  <button className="text-xs font-semibold text-electric-600 dark:text-electric-400 hover:underline">{insight.action} →</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col h-[650px] bg-white dark:bg-navy-800 rounded-2xl border border-slate-100 dark:border-navy-700 shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-navy-700 flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-electric-600 rounded-lg flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-navy-900 dark:text-slate-100 text-sm">AI Business Assistant</h3>
              <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /><span className="text-xs text-slate-500 dark:text-slate-400">Demo Mode</span></div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
            {messages.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center text-sm font-bold ${msg.role === 'user' ? 'bg-electric-600 text-white' : 'bg-gradient-to-br from-purple-500 to-electric-600 text-white'}`}>
                  {msg.role === 'user' ? 'U' : '🤖'}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-1 ${msg.role === 'user' ? 'bg-electric-600 text-white rounded-tr-sm' : 'bg-slate-50 dark:bg-navy-700 text-slate-700 dark:text-slate-300 rounded-tl-sm'}`}>
                  {msg.role === 'assistant' ? formatResponse(msg.content) : <p>{msg.content}</p>}
                </div>
              </motion.div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-electric-600 flex items-center justify-center text-white text-sm flex-shrink-0">🤖</div>
                <div className="bg-slate-50 dark:bg-navy-700 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-electric-500" />
                  <span className="text-sm text-slate-500 dark:text-slate-400">Analysing your business data...</span>
                </div>
              </div>
            )}
          </div>
          <div className="p-3 border-t border-slate-100 dark:border-navy-700">
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin mb-3">
              {PREDEFINED_QUESTIONS.map(q => (
                <button key={q} onClick={() => sendMessage(q)} disabled={loading} className="flex-shrink-0 text-xs px-3 py-1.5 bg-electric-50 dark:bg-electric-900/20 text-electric-700 dark:text-electric-400 border border-electric-200 dark:border-electric-800 rounded-full hover:bg-electric-100 dark:hover:bg-electric-900/40 transition-colors disabled:opacity-50">{q}</button>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }} placeholder="Ask about your business..." disabled={loading} className="flex-1 px-4 py-2.5 text-sm bg-slate-100 dark:bg-navy-700 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-electric-500 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 disabled:opacity-60" />
              <button onClick={() => sendMessage()} disabled={loading || !chatInput.trim()} className="p-2.5 bg-electric-600 text-white rounded-xl hover:bg-electric-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
