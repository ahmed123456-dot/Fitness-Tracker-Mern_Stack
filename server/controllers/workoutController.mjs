import Workout from '../models/workout.mjs';
import notifiaction from '../models/notification.mjs';
import History from '../models/history.mjs';

// @desc    Create a new workout
// @route   POST /api/workouts
// @access  Private

export const createWorkout = async (req, res) => {
  try {
    const { user, name, category, sets, reps, weight, notes, endDate } = req.body;

    // Count how many workouts this user already has
    const existingWorkouts = await Workout.countDocuments({ user });

    if (existingWorkouts >= 4) {
      return res.status(403).json({
        message: 'User already has 2 workouts. Cannot add more.',
      });
    }

    const workout = new Workout({
      user,
      name,
      category,
      sets,
      reps,
      weight,
      notes,
      endDate,
    });

    const savedWorkout = await workout.save();

    // Create a history record
    await History.create({
      user,
      name: `Workout: "${name}" was Added to your history.`,
      startDate: new Date(), // or another value if applicable
      endDate,
    });

    res.status(201).json({
      message: 'Workout Added Successfully',
      savedWorkout,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create workout',
      error: error.message,
    });
  }
};


// @desc    Get all workouts for the logged-in user
// @route   GET /api/workouts
// @access  Private
export const getAllWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find().sort({ date: -1 });
    const today = new Date().toISOString().split('T')[0]; // yyyy-mm-dd

    // Automatically update status
    for (const workout of workouts) {
      if (
        workout.endDate &&
        workout.endDate.toISOString().split('T')[0] === today &&
        workout.status !== 1
      ) {
        workout.status = 1;
        await workout.save();
        await notifiaction.create({
          user: workout.user, // Make sure your Workout schema has a `user` field (ObjectId)
          message: `Your workout "${workout.name}" has been marked as completed. View the Dashboard..!`,
        });

        await History.create({
          user:workout.user,
          name:` Workout: "${workout.name}" was Completed to your history.`,
          startDate: workout.date ,
          endDate:workout.endDate
         });
      }
    }
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch workouts', error: error.message });
  }
};

// @desc    Get single workout by ID
// @route   GET /api/workouts/:id
// @access  Private
export const getWorkoutById = async (req, res) => {
  try {
    const workout = await Workout.findOne({ _id: req.params.id });
    if (!workout) return res.status(404).json({ message: 'Workout not found' });

    res.json(workout);
  } catch (error) {
    res.status(500).json({ message: 'Error getting workout', error: error.message });
  }
};

// @desc    Update workout by ID
// @route   PUT /api/workouts/:id
// @access  Private
export const updateWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOne({ _id: req.params.id });
    if (!workout) return res.status(404).json({ message: 'Workout not found' });

    const { name, category, sets, reps, weight, notes, endDate } = req.body;

    workout.name = name || workout.name;
    workout.category = category || workout.category;
    workout.sets = sets || workout.sets;
    workout.reps = reps || workout.reps;
    workout.weight = weight || workout.weight;
    workout.notes = notes || workout.notes;
    workout.endDate = endDate || workout.endDate;

    const updated = await workout.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update workout', error: error.message });
  }
};

// @desc    Delete workout by ID
// @route   DELETE /api/workouts/:id
// @access  Private
export const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOneAndDelete({ _id: req.params.id });
    if (!workout) return res.status(404).json({ message: 'Workout not found' });

    res.json({ message: 'Workout deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete workout', error: error.message });
  }
};