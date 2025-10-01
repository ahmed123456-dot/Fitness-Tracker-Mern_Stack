import History from '../models/history.mjs';
import notifiaction from '../models/notification.mjs';
import Reminder from '../models/reminder.mjs';

//Create a reminder
export const createReminder = async (req, res) => {
  try {
    const {user, type, message, time, date, repeat } = req.body;

    const reminder = new Reminder({
      user,
      type,
      message,
      time,
      date,
      repeat,
      
    });

    const saved = await reminder.save();
    await History.create({
          user,
          name: `Reminder: "${type}" was Added to your history.`,
          startDate: new Date(), 
          endDate : new Date(),
        });
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: 'Reminder creation failed', error: err.message });
  }
};




export const getReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find().sort({ date: -1 });

    const now = new Date();
    const today = now.toISOString().split('T')[0]; // e.g., '2025-07-28'
    const currentTime = now.toTimeString().split(' ')[0]; // e.g., '14:30:00'

    for (const item of reminders) {
     
      if (
        item.date &&
        item.date.toISOString().split('T')[0] === today &&
        
        item.isActive !== false
      ) {
        item.isActive = false;
        await item.save();

        await notifiaction.create({
          user: item.user,
          message: `Your Reminder "${item.type}" has been marked as completed. View the Dashboard..!`,
        });

        await History.create({
          user: item.user,
          name: `Reminder: "${item.type}" was completed and added to your history.`,
          startDate: item.date,
          endDate: new Date(),
        });
      }
    }

    res.json(reminders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch reminders', error: err.message });
  }
};

export const getRemendireById = async (req, res) => {
  try {
    const reminder = await Reminder.findOne({ _id: req.params.id });
    if (!reminder) return res.status(404).json({ message: 'Reminder not found' });

    res.json(reminder);
  } catch (error) {
    res.status(500).json({ message: 'Error getting Reminder', error: error.message });
  }
};

// 🗑 Delete a reminder
export const deleteReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findOneAndDelete({
      _id: req.params.id,
     
    });

    if (!reminder) return res.status(404).json({ message: 'Reminder not found' });

    res.json({ message: 'Reminder deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete reminder' });
  }
};

// ✏️ Update a reminder
export const updateReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findOne({ _id: req.params.id });

    if (!reminder)
      return res.status(404).json({ message: 'Reminder not found' });

    const today = new Date().toISOString().split('T')[0];

    const { user, type, message, time, date, repeat } = req.body;

    if (user) reminder.user = user;
    if (type) reminder.type = type;
    if (message) reminder.message = message;
    if (time) reminder.time = time;

    // ✅ Only block if new date is not provided or still in the past
    if (date) {
      const newDate = new Date(date).toISOString().split('T')[0];
      if (newDate <= today) {
        return res
          .status(400)
          .json({ message: 'Reminder date must be in the future.' });
      }
      reminder.date = date;
      reminder.isActive = true;
    }

    if (repeat !== undefined) reminder.repeat = repeat;

    const updated = await reminder.save();
    await History.create({
          user,
          name: `Reminder: "${type}" was Update to your history.`,
          startDate: new Date(), 
          endDate : new Date(),
        });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Update failed', error: err.message });
  }
};



