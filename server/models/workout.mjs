import mongoose from "mongoose";

const workoutSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  category: {
    type: String,
    enum: ['Strength', 'Cardio', 'Flexibility', 'Balance'],
    default: 'Strength'
  },
  sets: Number,
  reps: Number,
  weight: Number,
  notes: String,
  endDate: Date,
  date: { type: Date, default: Date.now },
  status:{
    type:Number,
    default:0
  }
});

const Workout = mongoose.model('Workout', workoutSchema);
export default Workout;