import History from '../models/history.mjs';
import notifiaction from '../models/notification.mjs';
import Nutrition from '../models/nutrition.mjs';

// Create Nutrition Log
export const createNutrition = async (req, res) => {
  try {
   
    const { user,mealType, foodItems,endDate } = req.body;

    const entry = new Nutrition({
      user,
      mealType,
      foodItems,
      endDate
      // calories/macros are auto-calculated in model
    });

    const saved = await entry.save();

     await History.create({
          user,
          name: `Nutrition: "${mealType}" was Added to your history.`,
          startDate: new Date(), 
          endDate,
        });
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: 'Error creating nutrition log', error: error.message });
  }
};

// Get All Nutrition Logs
export const getAllNutrition = async (req, res) => {
  try {
    const logs = await Nutrition.find().sort({ date: -1 });
     const today = new Date().toISOString().split('T')[0]; // yyyy-mm-dd

    // Automatically update status
    for (const nutrition of logs) {
      if (
        nutrition.endDate &&
        nutrition.endDate.toISOString().split('T')[0] === today &&
        nutrition.status !== 1
      ) {
        nutrition.status = 1;
        await nutrition.save();
        await notifiaction.create({
          user: nutrition.user, 
          message: `Your Nutrition "${nutrition.mealType}" has been marked as completed. View the Dashboard..!`,
        });

        await History.create({
          user:nutrition.user,
          name:` Nutrition: "${nutrition.mealType}" was Completed to your history.`,
          startDate: nutrition.date ,
          endDate:nutrition.endDate
         });
      }
    }
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching logs', error: error.message });
  }
};

// Get Single Log
export const getNutritionById = async (req, res) => {
  try {
    const log = await Nutrition.findOne({ _id: req.params.id });
    if (!log) return res.status(404).json({ message: 'Log not found' });
    res.json(log);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching log', error: error.message });
  }
};

// Update Log
export const updateNutrition = async (req, res) => {
  try {
    const log = await Nutrition.findOne({ _id: req.params.id });
    if (!log) return res.status(404).json({ message: 'Log not found' });

    const { user ,mealType, foodItems,endDate } = req.body;
 if (user) log.user = user;
    if (mealType) log.mealType = mealType;
    if (foodItems) log.foodItems = foodItems;
   
    if (endDate) log.endDate = endDate;


    const updated = await log.save(); // Will recalculate macros/calories
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Error updating log', error: error.message });
  }
};

// Delete Log
export const deleteNutrition = async (req, res) => {
  try {
    const deleted = await Nutrition.findOneAndDelete({ _id: req.params.id});
    if (!deleted) return res.status(404).json({ message: 'Log not found' });
    res.json({ message: 'Deleted Successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting log', error: error.message });
  }
};

// Search by food item
export const searchNutrition = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const logs = await Nutrition.find({
      foodItems: { $regex: q, $options: 'i' },
    });

    res.json(logs); // ✅ MUST return an array
  } catch (error) {
    res.status(500).json({ message: 'Search failed', error: error.message });
  }
};

// Filter by mealType or date
export const filterNutrition = async (req, res) => {
  try {
    const { mealType, date } = req.query;

    let filter = { user: req.user._id };

    if (mealType) filter.mealType = mealType;
    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      filter.date = { $gte: start, $lte: end };
    }

    const logs = await Nutrition.find(filter).sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Filter failed', error: error.message });
  }
};
