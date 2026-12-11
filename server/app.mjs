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
const PORT = process.env.PORT || "https://fitness-tracker-mern-stack.vercel.app/api/";

const app = express();

app.use(cors({
  origin: [
    'https://vercel.app',
    'http://localhost:5173',
    /\.vercel\.app$/
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use('/api', authRoutes);
app.use('/api/', workoutroutes);
app.use('/api/', nutritionroutes);
app.use('/api/', progressRoutes);
app.use('/api/', reminderRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Fitness Tracker Backend is Live!' });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch(err => console.error('MongoDB error:', err));

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

export default app;
