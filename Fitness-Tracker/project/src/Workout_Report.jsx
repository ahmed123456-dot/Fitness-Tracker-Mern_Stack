import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { getProfile } from '../src/api/auth.js'; // Adjust the import path as necessary

import '../src/assets/Admin/css/profilecard.css'; // Import your CSS file for styling
import WorkoutReport from './assets/Admin/Workout_report.jsx';
import Header from './assets/Admin/Header.jsx';
import Footer from './assets/Admin/Footer.jsx';






function Workoutreport() {
   
  return(
    <>
    <Header/>
    <WorkoutReport/>
    <Footer/>
    </>
  )
}
export default Workoutreport