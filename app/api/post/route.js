import { NextResponse } from 'next/server'
import { connectDB } from '../../../utils/db'
import Post from '../../../models/Post'

export async function GET() {
  await connectDB()
  const posts = await Post.find().populate('user', 'username avatar')
  return NextResponse.json(posts)
}

export async function POST(req) {
  await connectDB()
  const { userId, content, image } = await req.json()
  const post = await Post.create({ user: userId, content, image })
  return NextResponse.json(post)
}
