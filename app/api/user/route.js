import { NextResponse } from 'next/server'
import { connectDB } from '../../../utils/db'
import User from '../../../models/User'

export async function GET() {
  await connectDB()
  const users = await User.find({}).populate('friends', 'username avatar') 
  return NextResponse.json(users)
}

export async function POST(req) {
  await connectDB()
  const data = await req.json()
  const user = await User.findByIdAndUpdate(data._id, data, { new: true })
  return NextResponse.json(user)
}
