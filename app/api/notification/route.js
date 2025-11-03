import { NextResponse } from 'next/server'
import { connectDB } from '../../../utils/db'
import Notification from '../../../models/Notification'

export async function GET() {
  await connectDB()
  const notifications = await Notification.find({})
    .populate('user', 'username avatar')
    .populate('from', 'username avatar')
    .populate('post')
    .populate('message')
  return NextResponse.json(notifications)
}

export async function POST(req) {
  await connectDB()
  const data = await req.json()
  const notification = await Notification.create(data)
  return NextResponse.json(notification)
}
