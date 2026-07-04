import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

const jwtSecret = process.env.JWT_SECRET || 'axorvian-secret'
const jwtOptions = { expiresIn: '8h' }

export function createToken(user) {
  return jwt.sign({ id: user.id, email: user.email, name: user.name }, jwtSecret, jwtOptions)
}

export function verifyToken(token) {
  return jwt.verify(token, jwtSecret)
}
