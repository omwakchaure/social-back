import { NextResponse } from 'next/server'
import { connectDB } from '../../../../utils/db'
import User from '../../../../models/User'
import bcrypt from 'bcryptjs'

export async function POST(req) {
  try {
    await connectDB()
    const { username, email, password } = await req.json()
    // Ensure all fields provided
    if (!username || !email || !password) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 })
    }
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return NextResponse.json({ message: 'User already exists' }, { status: 400 })
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({ username, email, password: hashedPassword })
    return NextResponse.json({ message: 'Registration successful', user: { _id: user._id, username: user.username, email: user.email } })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json({ message: 'Registration failed', error: error.message }, { status: 500 })
  }
}
