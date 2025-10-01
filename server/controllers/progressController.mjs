
import mongoose from 'mongoose';
import Progress from '../models/progress.mjs';
import {uploadImage} from '../utils/cloudinary.mjs';

export const createProgress = async (req, res) => {
  try {
    const { user, weight, height, goal, bodyFatPercentage } = req.body;
    let imageUrl = '';
    const existingProgress = await Progress.countDocuments({ user });

    if (existingProgress >= 1) {
      return res.status(403).json({
        message: 'You Have already have been Create Progress...!',
      });
    }

    // Upload image to cloudinary if available
    if (req.file) {
      const result = await uploadImage(req.file);
      imageUrl = result;
    }

    // Create new progress record
    const progress = new Progress({
      user,
      weight,
      height,
      goal,
      bodyFatPercentage,
      progressImage: imageUrl,
    });

    await progress.save();

    res.status(201).json(progress);
  } catch (err) {
    console.error("Create Progress Error:", err);
    res.status(500).json({ message: 'Error saving progress', error: err.message });
  }
};

export const getProgressByUser = async (req, res) => {
  try {
    const progress = await Progress.find().sort({ date: -1 });
    res.json(progress);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get progress history' });
  }
};
export const getProgressById = async (req, res) => {
  const progressId = req.params.id;

  try {
    const progress = await Progress.findById(progressId);

    if (!progress) {
      return res.status(404).json({ message: 'Progress not found' });
    }

    res.json(progress);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get progress' });
  }
};


// controllers/progressController.js
 // make sure this points to your cloudinary config

export const updateProgress = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid progress ID' });
    }

    const progress = await Progress.findByIdAndUpdate(id);
    if (!progress) {
      return res.status(404).json({ message: 'Progress not found' });
    }

    const { user, weight, height, goal, bodyFatPercentage, progressImage } = req.body;

    // ✅ Handle image upload if file is present
    if (req.file) {
      const result = await uploadImage(req.file); // Assumes it returns { secure_url }
      progress.image = result.secure_url;
    }

    // ✅ Update fields if provided
    if (user) progress.user = user;
    if (weight) progress.weight = weight;
    if (height) progress.height = height;
    if (goal) progress.goal = goal;
    if (bodyFatPercentage) progress.bodyFatPercentage = bodyFatPercentage;
    if (progressImage) progress.progressImage = progressImage;

    // ✅ Recalculate BMI if both weight and height are provided
    if (weight && height) {
      progress.bmi = weight / ((height / 100) ** 2);
    }

   

    res.status(200).json({ message: 'Progress updated successfully', progress });

  } catch (err) {
    console.error('Error in updateProgress:', err); // ✅ Log error
    res.status(500).json({ message: 'Update failed', error: err.message });
  }
};


;

export const deleteProgress = async (req, res) => {
  try {
    const progress = await Progress.findOneAndDelete(req.params.id);
    if (!progress) return res.status(404).json({ message: 'Progress not found' });

   

    
    res.json({ message: 'Progress deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Deletion failed', error: err.message });
  }
};
