import express from 'express';
import protect from '../middlewares/auth.mjs';
import {
  createNutrition,
  getAllNutrition,
  getNutritionById,
  updateNutrition,
  deleteNutrition,
  searchNutrition,
  filterNutrition,
} from '../controllers/nutritionController.mjs';

const router = express.Router();



router.route('/nutrition')
  .post(createNutrition)
  .get(getAllNutrition);

router.get('nutrition/search', searchNutrition);   // /api/nutrition/search?q=apple
router.get('/filter', filterNutrition);   // /api/nutrition/filter?mealType=breakfast&date=2025-07-19

router.route('/nutrition/:id')
  .get(getNutritionById)
  .put(updateNutrition)
  .delete(deleteNutrition);

export default router;