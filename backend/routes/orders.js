import express from 'express'
import mongoose from 'mongoose'
import { asyncHandler } from '../utils/asyncHandler.js'
import { authMiddleware } from '../middleware/auth.js'
import { Order } from '../models/Order.js'
import { Product } from '../models/Product.js'

const router = express.Router()
router.use(authMiddleware)

router.get('/', asyncHandler(async (req, res) => {
  const orders = await Order.find().sort({ date: -1 })
  res.json(orders)
}))

router.post('/', asyncHandler(async (req, res) => {
  const { customerId, customerName, items, subtotal, total } = req.body
  if (!customerId || !customerName || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Order payload is invalid.' })
  }

  const session = await mongoose.startSession()
  session.startTransaction()

  try {
    for (const item of items) {
      const product = await Product.findById(item.productId).session(session)
      if (!product) {
        await session.abortTransaction()
        return res.status(400).json({ error: `Product not found: ${item.productId}` })
      }
      if (item.quantity > product.stock) {
        await session.abortTransaction()
        return res.status(400).json({ error: `Insufficient stock for ${product.name}` })
      }
      await Product.findByIdAndUpdate(item.productId, { stock: product.stock - item.quantity }, { session })
    }

    const order = await Order.create([req.body], { session })
    await session.commitTransaction()
    session.endSession()
    res.status(201).json(order[0])
  } catch (error) {
    await session.abortTransaction()
    session.endSession()
    throw error
  }
}))

export default router
