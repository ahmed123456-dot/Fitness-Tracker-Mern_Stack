import express from 'express';
import authenticateUser from '../middlewares/auth.mjs';
import {
  createReminder,
 
  deleteReminder,
 
  getRemendireById,
  getReminders,
  updateReminder
} from '../controllers/reminderController.mjs';

const router = express.Router();

// router.use(authenticateUser);

router.route('/reminders')
  .post(createReminder)
  .get(getReminders);

router.route('/reminders/:id')
.get(getRemendireById)
  .put(updateReminder)
  .delete(deleteReminder);

export default router;
