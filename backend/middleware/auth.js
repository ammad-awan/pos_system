import { verifyToken } from '../utils/jwt.js'

export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || ''
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing authorization token' })
  }

  const token = authHeader.replace('Bearer ', '')
  try {
    req.user = verifyToken(token)
    next()
  } catch (error) {
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}
