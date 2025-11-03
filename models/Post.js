import mongoose from 'mongoose'
const postSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  image: String,
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  comments: [{
    body: String,
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    date: Date
  }]
}, { timestamps: true })
export default mongoose.models.Post || mongoose.model('Post', postSchema)
