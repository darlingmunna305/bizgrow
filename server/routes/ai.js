import { Router } from 'express'

const router = Router()

const DEMO_RESPONSES = [
  'Your product views increased by 25% this month, but customer enquiries remained unchanged. Consider improving product descriptions and introducing limited-time promotional offers.',
  'Tuesday and Wednesday afternoons (1 PM – 4 PM) show 34% lower traffic. A ₹299 Express Lunch Combo with a 15% promo code can boost off-peak orders.',
  '92% of your customer reviews are positive, with wait times on Saturday evenings being the main friction point. Adding advance table booking can lift your average rating to 4.9.',
]

router.post('/chat', async (req, res) => {
  const { message, businessName = 'Your Business' } = req.body || {}
  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'Prompt message is required' })
  }

  const openAiKey = process.env.OPENAI_API_KEY
  if (openAiKey) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: `You are BizGrow AI, a concise local business growth & market analytics advisor for ${businessName}.`,
            },
            { role: 'user', content: message.trim() },
          ],
          max_tokens: 280,
        }),
      })
      if (response.ok) {
        const json = await response.json()
        const reply = json.choices?.[0]?.message?.content
        if (reply) {
          return res.json({ reply, isDemoMode: false })
        }
      }
    } catch {
      // Fall through to clearly labelled demo mode
    }
  }

  const q = message.toLowerCase()
  let reply = DEMO_RESPONSES[0]
  if (q.includes('discount') || q.includes('promo') || q.includes('offer')) {
    reply = DEMO_RESPONSES[1]
  } else if (q.includes('review') || q.includes('rating') || q.includes('customer')) {
    reply = DEMO_RESPONSES[2]
  }

  return res.json({
    reply,
    isDemoMode: true,
    note: 'Demo Mode: Configure OPENAI_API_KEY on the server for live AI responses.',
  })
})

export default router
