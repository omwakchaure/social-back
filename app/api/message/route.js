import { NextResponse } from 'next/server'
import { connectDB } from '../../../utils/db'
import Message from '../../../models/Message'

export async function GET() {
  await connectDB()
  const messages = await Message.find({}).populate('sender', 'username avatar').populate('recipients', 'username avatar')
  return NextResponse.json(messages)
}

export async function POST(req) {
  await connectDB()
  const { sender, recipients, content, group } = await req.json()
  const message = await Message.create({ sender, recipients, content, group: !!group })
  return NextResponse.json(message)
}
