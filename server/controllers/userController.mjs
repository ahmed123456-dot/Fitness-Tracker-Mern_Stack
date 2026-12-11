import User from '../models/user.mjs';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { uploadImage } from '../utils/cloudinary.mjs';
import { sendEmail } from '../utils/sendEmail.mjs';
import notifiaction from '../models/notification.mjs';
import History from '../models/history.mjs';
import feedback from '../models/feedback.mjs';




export const registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      age,
      password,
      height,
      weight,
      gender,
      goal,
      activityLevel

    } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: 'Email already registered' });

    // Upload image if provided
    let uploadedUrl = '';
    if (req.file) {
      uploadedUrl = await uploadImage(req.file);
    }

    const verificationToken = crypto.randomBytes(32).toString('hex');

    const user = new User({
      name,
      email,
      age,
      password,
      profilePicture: uploadedUrl,
      verificationToken,
      emailVerified: false,
      height,
      weight,
      gender,
      goal,
      activityLevel

    });

    await user.save();

    const verifyLink = `${process.env.SERVER_URL}/api/verify-email/${verificationToken}`;

    const emailHtml = `
<div style="margin:0; padding:40px 16px; background-color:#0b0b0b; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px; margin:0 auto; background-color:#141414; border:1px solid #262626; border-radius:14px; overflow:hidden; box-shadow:0 16px 40px rgba(0,0,0,0.6);">
    
    <!-- Top Accent Bar -->
    <tr>
      <td style="height:5px; background:linear-gradient(90deg, #ff1313 0%, #b80000 100%);"></td>
    </tr>

    <!-- Header / Brand -->
    <tr>
      <td style="padding:32px 32px 16px; text-align:center;">
        <div style="display:inline-block; padding:6px 14px; background-color:rgba(255, 19, 19, 0.12); border:1px solid rgba(255, 19, 19, 0.35); border-radius:20px; color:#ff2e2e; font-size:11px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; margin-bottom:14px;">
          Health &amp; Fitness Tracker
        </div>
        <h2 style="margin:0; color:#ffffff; font-size:26px; font-weight:800; letter-spacing:-0.5px; text-transform:uppercase;">
          Verify Your Email
        </h2>
      </td>
    </tr>

    <!-- Body Text -->
    <tr>
      <td style="padding:8px 36px 28px; text-align:center;">
        <p style="margin:0 0 26px; color:#b3b3b3; font-size:15px; line-height:1.65;">
          Welcome to <strong style="color:#ffffff;">Health &amp; Fitness</strong>! You're one step away from tracking your workouts, nutrition, and daily progress. Click the button below to activate your account:
        </p>

        <!-- Primary CTA Button -->
        <a href="${verifyLink}" target="_blank" style="display:inline-block; padding:15px 34px; background-color:#ff1313; color:#ffffff; text-decoration:none; font-size:14px; font-weight:700; letter-spacing:1px; text-transform:uppercase; border-radius:8px; box-shadow:0 8px 20px rgba(255, 19, 19, 0.35);">
          Verify Email Address
        </a>

        <!-- Fallback Link -->
        <div style="margin-top:30px; padding-top:20px; border-top:1px solid #242424; text-align:left;">
          <p style="margin:0 0 6px; color:#777777; font-size:12px;">
            Button not working? Copy and paste this link into your browser:
          </p>
          <p style="margin:0; word-break:break-all; font-size:12px;">
            <a href="${verifyLink}" style="color:#ff4d4d; text-decoration:underline;">${verifyLink}</a>
          </p>
        </div>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="padding:18px 32px; background-color:#0f0f0f; border-top:1px solid #1f1f1f; text-align:center;">
        <p style="margin:0; color:#666666; font-size:12px; line-height:1.5;">
          If you didn't create an account, you can safely ignore this email.<br/>
          &copy; 2026 Health &amp; Fitness Tracker. All rights reserved.
        </p>
      </td>
    </tr>

  </table>
</div>
`
;

    await sendEmail(email, 'Verify Your Email', emailHtml);

    res.status(201).json({
      message: 'Registration successful. Please verify your email.',
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

//  Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: 'No E-Mail Found Register First..!' });

    if (!user.emailVerified)
      return res.status(403).json({ message: "Please Verify Your E-Mail Check the E-Mail...!" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: 'Wrong Password..!' });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    // Remove password before sending user data
    const { password: _, ...userData } = user.toObject();

    res.status(200).json({
      message: 'Login successful',
      token,
      user: userData, // Contains role
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during login' });
  }}

export const ForgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'No E-Mail Found Register First..!' });
    }
else{
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();

    // Optional: expire in 5 minutes
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

    // Update user record with OTP
    user.resetCode = newOtp;
    user.resetCodeExpires = otpExpiry;
    await user.save();

    const emailHtml = `
<div style="margin:0; padding:40px 16px; background-color:#0b0b0b; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px; margin:0 auto; background-color:#141414; border:1px solid #262626; border-radius:14px; overflow:hidden; box-shadow:0 16px 40px rgba(0,0,0,0.6);">
    
    <!-- Top Accent Bar -->
    <tr>
      <td style="height:5px; background:linear-gradient(90deg, #ff1313 0%, #b80000 100%);"></td>
    </tr>

    <!-- Header / Brand -->
    <tr>
      <td style="padding:32px 32px 16px; text-align:center;">
        <div style="display:inline-block; padding:6px 14px; background-color:rgba(255, 19, 19, 0.12); border:1px solid rgba(255, 19, 19, 0.35); border-radius:20px; color:#ff2e2e; font-size:11px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; margin-bottom:14px;">
          Health &amp; Fitness Tracker
        </div>
        <h2 style="margin:0; color:#ffffff; font-size:26px; font-weight:800; letter-spacing:-0.5px; text-transform:uppercase;">
          Email Verification
        </h2>
      </td>
    </tr>

    <!-- Body & OTP Box -->
    <tr>
      <td style="padding:8px 36px 28px; text-align:center;">
        <p style="margin:0 0 24px; color:#b3b3b3; font-size:15px; line-height:1.65;">
          Use the One-Time Password (OTP) below to complete your verification on <strong style="color:#ffffff;">Health &amp; Fitness</strong>:
        </p>

        <!-- OTP Display Box -->
        <div style="margin:0 auto 24px; padding:18px 28px; background-color:#1c1c1c; border:2px dashed #ff1313; border-radius:12px; display:inline-block;">
          <span style="font-family:'Courier New', Courier, monospace; font-size:34px; font-weight:800; letter-spacing:8px; color:#ffffff; display:block; padding-left:8px;">
            ${newOtp}
          </span>
        </div>

        <!-- Expiry Warning -->
        <p style="margin:0; color:#ff4d4d; font-size:13px; font-weight:600;">
          &#9201; This OTP will expire in 5 minutes.
        </p>

        <!-- Security Note -->
        <div style="margin-top:28px; padding-top:18px; border-top:1px solid #242424;">
          <p style="margin:0; color:#777777; font-size:12px; line-height:1.5;">
            For your security, never share this verification code with anyone.
          </p>
        </div>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="padding:18px 32px; background-color:#0f0f0f; border-top:1px solid #1f1f1f; text-align:center;">
        <p style="margin:0; color:#666666; font-size:12px; line-height:1.5;">
          If you didn't request this code, you can safely ignore this email.<br/>
          &copy; 2026 Health &amp; Fitness Tracker. All rights reserved.
        </p>
      </td>
    </tr>

  </table>
</div>
`
;

    await sendEmail(email, 'Verify Your Email', emailHtml);

    res.status(200).json({
      message: 'OTP Sent and Stored Successfully',
      user: user
    });
  }
  } catch (err) {
    console.error('Forgot Password Error:', err);
    res.status(500).json({ message: 'Server error during forgot password' });
  }
};

export const Check_Otp = async (req, res) => {
  const { Otp } = req.body;

  try {
    const user = await User.findOne({ resetCode: Otp });

    if (!user || user.resetCodeExpires < Date.now()) {
      return res.status(400).json({ message: 'Invalid or expired OTP code' });
    }

    user.emailVerified = true;
    user.verificationToken = undefined;
    user.resetCode = undefined;
    user.resetCodeExpires = undefined;
    await user.save();

    const { password, resetCode, resetCodeExpires, ...safeUser } = user.toObject();

    res.status(200).json({
      message: 'OTP Verified Successfully',
      user: safeUser
    });
  } catch (err) {
    console.error('OTP Verification Error:', err);
    res.status(500).json({ message: 'Server error verifying email' });
  }
};



export const Reset_Password = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email: email.toLowerCase(), resetCode: undefined });


    if (!user) {
      return res.status(400).json({ message: 'No email found. Please register first.' });
    }

    if (!user.emailVerified) {
      return res.status(400).json({ message: 'OTP not verified. Please verify first.' });
    }
else{
    // Hash the new password
    
    user.password = password

    // Clear reset info
    user.resetCode = undefined;
    user.resetCodeExpires = undefined;


    await user.save();
 

    res.status(200).json({
      message: 'Your password was successfully changed'
    });
  }
  } catch (err) {
    console.error('Password Reset Error:', err);
    res.status(500).json({ message: 'Server error while resetting password' });
  }
};






//  Get Profile
export const getUserProfile = async (req, res) => {
  try {
    const user = req.user;
    const { password, ...safeUser } = user.toObject();
    res.status(200).json({ user: safeUser });
  } catch (err) {
    console.error('Profile error:', err);
    res.status(500).json({ message: 'Failed to fetch profile' });
  }
};
export const editUserProfile = async (req, res) => {
  try {
    const user = req.user;
    const {
      name,
      age,
      height,
      weight,
      gender,
      goal,
      activityLevel,
      bio,
      profilePicture
    } = req.body;

    let uploadedUrl = user.profilePicture;
    if (profilePicture && profilePicture !== user.profilePicture) {
      uploadedUrl = await uploadImage(profilePicture);
    }

    if (name) user.name = name;
    if (age) user.age = age;
    if (height) user.height = height;
    if (weight) user.weight = weight;
    if (gender) user.gender = gender;
    if (goal) user.goal = goal;
    if (activityLevel) user.activityLevel = activityLevel;
    if (bio) user.bio = bio;
    if (uploadedUrl) user.profilePicture = uploadedUrl;

    await user.save();

    const { password, ...safeUser } = user.toObject();
    res.status(200).json({ message: 'Profile updated successfully', user: safeUser });
  } catch (err) {
    console.error('Edit profile error:', err);
    res.status(500).json({ message: 'Failed to update profile' });
  }
};

//  Verify Email
export const verifyEmail = async (req, res) => {
  const { token } = req.params;

  try {
    const user = await User.findOne({ verificationToken: token });
    if (!user)
      return res.status(400).send('Invalid or expired verification link');

    user.emailVerified = true;
    user.verificationToken = undefined;
    await user.save();

    res.redirect(`${process.env.CLIENT_URL}/login`);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error verifying email');
  }
};
// Logout User
export const logoutUser = async (req, res) => {
  try {
    // Client should delete the token from localStorage/cookies
    res.status(200).json({ message: 'Logout successful' });
  } catch (err) {
    console.error('Logout error:', err);
    res.status(500).json({ message: 'Server error during logout' });
  }
};
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findOneAndDelete({ _id: req.params.id });
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to User History', error: error.message });
  }
};

// Controller: notificationController.js (or wherever you handle routes)

export const getnotification = async (req, res) => {
  try {
    const notifications = await notifiaction.find(); 

    if (!notifications || notifications.length === 0) {
      return res.status(404).json({ message: 'No notifications found' });
    }

    res.status(200).json(notifications);
  } catch (error) {
    console.error('Error fetching notifications:', error); // ✅ Log for debugging
    res.status(500).json({ message: 'Failed to fetch notifications', error: error.message });
  }
};

export const gethistory = async (req, res) => {
  try {
    const history = await History.find(); 

    if (!history || history.length === 0) {

      return res.status(404).json({ message: 'No History found' });
    }

    res.status(200).json(history);
  } catch (error) {
    console.error('Error fetching history:', error); // ✅ Log for debugging
    res.status(500).json({ message: 'Failed to fetch History', error: error.message });
  }
};
export const updateHistoryStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const history = await History.findById(id);
    if (!history) return res.status(404).json({ message: "History not found" });

    history.status = typeof status === 'number' ? status : history.status === 0 ? 1 : 0;
    await history.save();

    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteHistory = async (req, res) => {
  try {
    const history = await History.findOneAndDelete({ _id: req.params.id });
    if (!history) return res.status(404).json({ message: 'History not found' });

    res.json({ message: 'History deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete History', error: error.message });
  }
};

export const deleteNotification = async (req, res) => {
  try {
    const Notification = await notifiaction.findOneAndDelete({ _id: req.params.id });
    if (!Notification) return res.status(404).json({ message: 'Notification not found' });

    res.json({ message: 'Notification deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete Notification', error: error.message });
  }
};


export const Addfeedback = async (req, res) => {
  try {
    const { user, name, message, email } = req.body;

    if (!user || !name || !message || !email) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const Feedback = new feedback({
      user,
      name,
      message,
      email
    });

    const savedFeedback = await Feedback.save();

    res.status(201).json({
      message: 'Feedback Added Successfully',
      savedFeedback,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to Add Feedback',
      error: error.message,
    });
  }
};

export const getAllFeedback = async (req, res) => {
  try {
    const Feedback = await feedback.find().sort({ date: -1 });
   

    
    
    res.json(Feedback);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch workouts', error: error.message });
  }
};

export const deleteFeedback= async (req, res) => {
  try {
    const Notification = await feedback.findOneAndDelete({ _id: req.params.id });
    if (!Notification) return res.status(404).json({ message: 'Feedback not found' });

    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete Feedback', error: error.message });
  }
};

export const getAllUser = async (req, res) => {
  try {
    const Users = await User.find().sort({ date: -1 });
   

    
    
    res.json(Users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
};
