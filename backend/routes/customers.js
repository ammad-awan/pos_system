import express from 'express'
import { asyncHandler } from '../utils/asyncHandler.js'
import { authMiddleware } from '../middleware/auth.js'
import { Customer } from '../models/Customer.js'

const router = express.Router()
router.use(authMiddleware)

router.get('/', asyncHandler(async (req, res) => {
  const customers = await Customer.find().sort({ name: 1 })
  res.json(customers)
}))

router.post('/', asyncHandler(async (req, res) => {
  const customer = await Customer.create(req.body)
  res.status(201).json(customer)
}))

router.put('/:id', asyncHandler(async (req, res) => {
  const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!customer) return res.status(404).json({ error: 'Customer not found.' })
  res.json(customer)
}))

router.delete('/:id', asyncHandler(async (req, res) => {
  const customer = await Customer.findByIdAndDelete(req.params.id)
  if (!customer) return res.status(404).json({ error: 'Customer not found.' })
  res.status(204).end()
}))

export default router
