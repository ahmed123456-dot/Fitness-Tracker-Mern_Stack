import express from 'express';
import authRoutes from './routes/authRoutes.mjs'; 
// import workoutroutes from './routes/workoutRoutes.mjs';
import workoutroutes  from './Routes/workoutRoutes.mjs'
import nutritionroutes  from './Routes/nutritionRoutes.mjs'
import progressRoutes  from './Routes/progressRoutes.mjs'

import mongoose from 'mongoose';
import dotenv from 'dotenv';
 import reminderRoutes from './Routes/reminderRoutes.mjs';

dotenv.config();
 const PORT = process.env.PORT || 5000;
 import cors from 'cors';

const app = express();

app.use(cors({
  origin: 'http://localhost:5173', // allow frontend origin
  credentials: true                
}));

app.use(express.json());

 
 app.use('/api', authRoutes); 
 app.use('/api/', workoutroutes); 
 app.use('/api/',nutritionroutes);
 app.use('/api/', progressRoutes);

app.use('/api/', reminderRoutes);



mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error('MongoDB error:', err));
