import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  provider: {
    type: String,
    required: true,
    enum: ['google', 'facebook', 'github']
  },
  providerId: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  email: String,
  avatar: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Compound index to ensure unique provider + providerId combination
userSchema.index({ provider: 1, providerId: 1 }, { unique: true });

export default mongoose.model('User', userSchema);
