import mongoose from 'mongoose'
const messageSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recipients: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
  content: { type: String, required: true },
  group: { type: Boolean, default: false }
}, { timestamps: true })
export default mongoose.models.Message || mongoose.model('Message', messageSchema)
