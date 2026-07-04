import express from 'express'
import { asyncHandler } from '../utils/asyncHandler.js'
import { authMiddleware } from '../middleware/auth.js'
import { Category } from '../models/Category.js'

const router = express.Router()
router.use(authMiddleware)

router.get('/', asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ name: 1 })
  res.json(categories)
}))

router.post('/', asyncHandler(async (req, res) => {
  const category = await Category.create(req.body)
  res.status(201).json(category)
}))

router.put('/:id', asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!category) return res.status(404).json({ error: 'Category not found.' })
  res.json(category)
}))

router.delete('/:id', asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndDelete(req.params.id)
  if (!category) return res.status(404).json({ error: 'Category not found.' })
  res.status(204).end()
}))

export default router
