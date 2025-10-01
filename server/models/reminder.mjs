import mongoose from 'mongoose';

const reminderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  type: {
    type: String,
    enum: ['water', 'workout', 'meal', 'sleep'],
    required: true
  },

  message: {
    type: String,
    required: true
  },

  time: {
    type: String,
    required: true,
    
  },

  date: {
    type: Date,
    default: Date.now,
   
  },

  repeat: {
    type: String,
    enum: ['none', 'daily', 'weekly', 'monthly'],
    default: 'none'
  },

  isActive: {
    type: Boolean,
    default: true
  }

}, { timestamps: true });

const Reminder = mongoose.model('Reminder', reminderSchema);
export default Reminder;
