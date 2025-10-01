import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  weight: { type: Number, required: true },
  height: { type: Number, required: true },
  bmi: { type: Number },
  bmiCategory: { 
    type: String, 
    enum: ['Underweight', 'Normal weight', 'Overweight', 'Obese'] 
  },
  bodyFatPercentage: { type: Number },
  goal: {
    type: String,
    enum: ['Lose Weight', 'Gain Muscle', 'Maintain'],
    required: true,
  },
  progressImage: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

// Auto-calculate BMI
progressSchema.pre('save', function (next) {
  if (this.weight && this.height) {
    const bmiValue = this.weight / (this.height ** 2);
    this.bmi = parseFloat(bmiValue.toFixed(2));
    if (bmiValue < 18.5) this.bmiCategory = 'Underweight';
    else if (bmiValue < 25) this.bmiCategory = 'Normal weight';
    else if (bmiValue < 30) this.bmiCategory = 'Overweight';
    else this.bmiCategory = 'Obese';
  }
  next();
});

const Progress = mongoose.model('Progress', progressSchema);
export default Progress;
