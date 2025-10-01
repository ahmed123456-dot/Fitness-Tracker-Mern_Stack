import mongoose from 'mongoose';

// Nutrient data per food item
const foodItemNutrition = {
  Apple: { calories: 95, protein: 0.5, carbs: 25, fats: 0.3 },
  Banana: { calories: 105, protein: 1.3, carbs: 27, fats: 0.3 },
  'Chicken breast': { calories: 165, protein: 31, carbs: 0, fats: 3.6 },
  Rice: { calories: 206, protein: 4.2, carbs: 45, fats: 0.4 },
  Elementgg: { calories: 78, protein: 6, carbs: 0.6, fats: 5 },
  Milk: { calories: 103, protein: 8, carbs: 12, fats: 2.4 },
  Broccoli: { calories: 55, protein: 3.7, carbs: 11, fats: 0.6 },
  Almonds: { calories: 164, protein: 6, carbs: 6, fats: 14 },
  Oatmeal: { calories: 150, protein: 5, carbs: 27, fats: 3 },
  Yogurt: { calories: 100, protein: 10, carbs: 6, fats: 2 }
};

const nutritionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  mealType: {
    type: String,
    enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'],
    required: true
  },

  foodItems: [{
    type: String,
    enum: Object.keys(foodItemNutrition),
    required: true
  }],

  calories: { type: Number },
  macros: {
    protein: { type: Number },
    carbs: { type: Number },
    fats: { type: Number },
  },
  endDate: Date,

  date: { type: Date, default: Date.now },
  status:{
    type:Number,
    default:0
  }
});

// Automatically calculate calories and macros based on foodItems
nutritionSchema.pre('save', function (next) {
  let total = { calories: 0, protein: 0, carbs: 0, fats: 0 };

  this.foodItems.forEach(name => {
    const nutrient = foodItemNutrition[name];
    if (nutrient) {
      total.calories += nutrient.calories;
      total.protein += nutrient.protein;
      total.carbs += nutrient.carbs;
      total.fats += nutrient.fats;
    }
  });

  this.calories = total.calories;
  this.macros = {
    protein: total.protein,
    carbs: total.carbs,
    fats: total.fats
  };

  next();
});

const Nutrition = mongoose.model('Nutrition', nutritionSchema);
export default Nutrition;
