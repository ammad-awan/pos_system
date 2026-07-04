import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'
import { connectDatabase } from './config/mongo.js'
import { errorHandler } from './middleware/errorHandler.js'
import authRoutes from './routes/auth.js'
import categoryRoutes from './routes/categories.js'
import productRoutes from './routes/products.js'
import customerRoutes from './routes/customers.js'
import orderRoutes from './routes/orders.js'

dotenv.config()

const app = express()
const port = Number(process.env.PORT) || 5000
const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173'

app.use(helmet())
app.use(cors({ origin: corsOrigin }))
app.use(express.json({ limit: '10kb' }))

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
})

app.use('/api/auth', authLimiter, authRoutes)
app.use('/api/categories', categoryRoutes)
app.use('/api/products', productRoutes)
app.use('/api/customers', customerRoutes)
app.use('/api/orders', orderRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.all('/api/*', (req, res) => {
  res.status(404).json({ error: 'API route not found.' })
})

app.use(errorHandler)

const startServer = async (listenPort) => {
  const server = app.listen(listenPort, () => {
    console.log(`POS backend listening on http://localhost:${listenPort}`)
  })

  server.on('error', async (error) => {
    if (error.code === 'EADDRINUSE') {
      const fallbackPort = listenPort + 1
      console.warn(`Port ${listenPort} is already in use. Trying ${fallbackPort}...`)
      await startServer(fallbackPort)
      return
    }
    console.error('Server failed to start:', error)
    process.exit(1)
  })
}

connectDatabase().then(() => startServer(port)).catch((error) => {
  console.error('Failed to connect to database:', error)
  process.exit(1)
})
