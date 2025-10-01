import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name:{
    type:String
  },
  message: {
    type: String,
  
    
  },
  email:{
    type:String
  },

 
  date: { type: Date, default: Date.now },
  
});

const feedback = mongoose.model('Feedback', feedbackSchema);
export default feedback;