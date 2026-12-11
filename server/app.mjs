import express from 'express';
import authRoutes from './Routes/authRoutes.mjs';
import workoutroutes from './Routes/workoutRoutes.mjs';
import nutritionroutes from './Routes/nutritionRoutes.mjs';
import progressRoutes from './Routes/progressRoutes.mjs';
import reminderRoutes from './Routes/reminderRoutes.mjs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();
const PORT = process.env.PORT || 5000;

const app = express();

app.use(cors({
  origin: function (origin, callback) {
    callback(null, true);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));


app.use(express.json());

let isConnected = false;

async function connectDB() {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGO_URI);
  isConnected = true;
  console.log('MongoDB connected');
}

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('MongoDB connection error:', err);
    res.status(500).json({ message: 'Database connection failed' });
  }
});

app.use('/api', authRoutes);
app.use('/api/', workoutroutes);
app.use('/api/', nutritionroutes);
app.use('/api/', progressRoutes);
app.use('/api/', reminderRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Fitness Tracker Backend is Live!' });
});

if (process.env.NODE_ENV !== 'production') {
  connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  });
}

export default app;
