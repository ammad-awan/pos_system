import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { MongoMemoryServer } from 'mongodb-memory-server'

dotenv.config()

const configuredUri = process.env.MONGO_URI?.trim()
const defaultLocalUri = 'mongodb://127.0.0.1:27017/pos_system'
let memoryServer

mongoose.set('strictQuery', false)

export async function connectDatabase() {
  const urisToTry = []
  if (configuredUri) urisToTry.push(configuredUri)
  urisToTry.push(defaultLocalUri)

  for (const uri of urisToTry) {
    try {
      await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      })
      console.log(`Connected to MongoDB at ${uri}`)
      return
    } catch (error) {
      console.warn(`Failed to connect to MongoDB at ${uri}:`, error.message)
    }
  }

  console.warn('Falling back to in-memory MongoDB for development.')
  memoryServer = await MongoMemoryServer.create()
  const uri = memoryServer.getUri()
  await mongoose.connect(uri)
  console.log('Connected to in-memory MongoDB')
}

export async function disconnectDatabase() {
  await mongoose.disconnect()
  if (memoryServer) {
    await memoryServer.stop()
  }
}

export { mongoose }
