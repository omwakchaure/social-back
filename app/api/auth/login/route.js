import { NextResponse } from 'next/server'
import { connectDB } from '../../../../utils/db'
import User from '../../../../models/User'
import bcrypt from 'bcryptjs'

export async function POST(req) {
  try {
    await connectDB()
    const { email, password } = await req.json()
    if (!email || !password) {
      return NextResponse.json({ message: 'Missing email or password' }, { status: 400 })
    }
    const user = await User.findOne({ email })
    if (!user) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 })
    }
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 })
    }
    // On success, return user info (omit sensitive fields):
    return NextResponse.json({
      message: 'Login successful',
      user: { _id: user._id, username: user.username, email: user.email }
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 })
  }
}
