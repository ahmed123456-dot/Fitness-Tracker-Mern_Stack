import mongoose from "mongoose";

const historySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  name: {
    type: String,
  
    
  },
  endDate: Date,
  startDate: Date,
  status:{
    type: Number,
    default : 0
  },
  
  date: { type: Date, default: Date.now },
  
});

const History = mongoose.model('History', historySchema);
export default History;