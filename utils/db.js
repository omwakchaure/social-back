import mongoose from 'mongoose'

const MONGO_URI = process.env.MONGO_URI

if (!MONGO_URI) {
  throw new Error('⚠️  Please define MONGO_URI in .env.local')
}

let cached = global.mongoose
if (!cached) cached = global.mongoose = { conn: null }

export async function connectDB() {
  if (cached.conn) return cached.conn
  try {
    cached.conn = await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    return cached.conn
  } catch (error) {
    console.error('❌ MongoDB connection error:', error)
    throw error
  }
}
