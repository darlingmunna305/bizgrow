import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import businessesRouter from './routes/businesses.js'
import analyticsRouter from './routes/analytics.js'
import aiRouter from './routes/ai.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(helmet())
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
)
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'bizgrow-api',
    supabaseConfigured: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY),
    aiConfigured: Boolean(process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY),
  })
})

app.use('/api/businesses', businessesRouter)
app.use('/api/analytics', analyticsRouter)
app.use('/api/ai', aiRouter)

app.use((_req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`BizGrow API server listening on http://localhost:${PORT}`)
})
