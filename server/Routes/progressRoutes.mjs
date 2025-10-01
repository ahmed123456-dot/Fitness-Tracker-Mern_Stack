import express from 'express';
import authenticateUser from '../middlewares/auth.mjs';
import upload from '../middlewares/upload.mjs';

import {
  createProgress,
  getProgressByUser,
  updateProgress,
  deleteProgress,
  getProgressById,
} from '../controllers/progressController.mjs';

const router = express.Router();



router.route('/progress')
  .post(upload.single('progressImage'), createProgress)
  .get(getProgressByUser);

router.route('/progress/:id')
.get(getProgressById)
  .put(upload.single('progressImage'), updateProgress)
  .delete(deleteProgress);

export default router;