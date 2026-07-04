import express from 'express'
import { asyncHandler } from '../utils/asyncHandler.js'
import { authMiddleware } from '../middleware/auth.js'
import { Product } from '../models/Product.js'

const router = express.Router()
router.use(authMiddleware)

router.get('/', asyncHandler(async (req, res) => {
  const products = await Product.find().sort({ name: 1 })
  res.json(products)
}))

router.post('/', asyncHandler(async (req, res) => {
  const product = await Product.create(req.body)
  res.status(201).json(product)
}))

router.put('/:id', asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!product) return res.status(404).json({ error: 'Product not found.' })
  res.json(product)
}))

router.delete('/:id', asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id)
  if (!product) return res.status(404).json({ error: 'Product not found.' })
  res.status(204).end()
}))

export default router
