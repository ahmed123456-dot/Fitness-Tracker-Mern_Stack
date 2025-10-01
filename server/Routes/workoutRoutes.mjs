import express from 'express';
import {
  createWorkout,
  getAllWorkouts,
  getWorkoutById,
  updateWorkout,
  deleteWorkout,
} from '../controllers/workoutController.mjs';

import { authenticateUser } from '../middlewares/auth.mjs';
const workoutrouter = express.Router();

// All routes are protected
// workoutrouter
//   .use(authenticateUser);

workoutrouter
  .route('/workout')
  .post(createWorkout)       // Create workout
  .get(getAllWorkouts);      // Get all workouts

workoutrouter
  .route('/workout/:id')
  .get(getWorkoutById)       // Get single workout
  .put(updateWorkout)        // Update workout
  .delete(deleteWorkout);    // Delete workout

export default workoutrouter;