import express from 'express';
import upload from '../middlewares/upload.mjs';
import { authenticateUser } from '../middlewares/auth.mjs';
import {
  registerUser,
  loginUser,
  getUserProfile,
  verifyEmail,
  editUserProfile,
  logoutUser,
  ForgotPassword,
  Check_Otp,
  Reset_Password,
  getnotification,
  gethistory,
  deleteHistory,
  deleteNotification,
  Addfeedback,
  getAllFeedback,
  deleteFeedback,
  updateHistoryStatus,
  getAllUser,
  deleteUser,

} from '../controllers/userController.mjs';

const router = express.Router();

router.post('/register', upload.single('profilePicture'), registerUser);
router.post('/login', loginUser);
router.get('/profile', authenticateUser, getUserProfile);
router.get('/verify-email/:token', verifyEmail);
router.post('/logout', logoutUser);
router.post('/Forgot_Password', ForgotPassword);
router.post('/Check_Otp', Check_Otp);
router.get('/Get-Users', getAllUser);
router.delete('/deleteUser/:id', deleteUser);

router.put('/reset-password', Reset_Password);



// ✅ Edit profile route with upload middleware and handler
router.put('/profile', authenticateUser, upload.single('profilePicture'), editUserProfile);
router.get('/get-notification', getnotification);
router.get('/get-history', gethistory);
router.delete('/delete-history/:id', deleteHistory);
router.delete('/delete-notification/:id', deleteNotification);
router.post('/Add-feedback', Addfeedback);
router.get('/get-Feedback', getAllFeedback);
router.delete('/delete-feedback/:id', deleteFeedback);
router.put('/history/:id/status', updateHistoryStatus);

export default router;
