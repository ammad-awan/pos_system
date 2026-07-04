import express from 'express'
import bcrypt from 'bcryptjs'
import { asyncHandler } from '../utils/asyncHandler.js'
import { createToken } from '../utils/jwt.js'
import { User } from '../models/User.js'

const router = express.Router()

router.post('/signup', asyncHandler(async (req, res) => {
  const { name, email, password } = req.body
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' })
  }

  const normalizedEmail = email.trim().toLowerCase()
  const existingUser = await User.findOne({ email: normalizedEmail })
  if (existingUser) {
    return res.status(409).json({ error: 'Email already in use.' })
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  const user = await User.create({ name: name.trim(), email: normalizedEmail, password: hashedPassword })
  res.json({ token: createToken(user), user: { id: user.id, name: user.name, email: user.email } })
}))

router.post('/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' })
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() })
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials.' })
  }

  const isValid = await bcrypt.compare(password, user.password)
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials.' })
  }

  res.json({ token: createToken(user), user: { id: user.id, name: user.name, email: user.email } })
}))

export default router
