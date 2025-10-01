import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  message: {
    type: String,
  
    
  },
  status:{
    type: Number,
    default : 0
  },
  date: { type: Date, default: Date.now },
  
});

const notifiaction = mongoose.model('Notification', notificationSchema);
export default notifiaction;