import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Import all your components
import Indexs from './Index';
import Signups from './Signup';
import Logins from './Login';
import Blogs from './Dashboard';
import Service from './Services';
import Abouts from './About';
import Contacts from './Contact';
import Schedules from './Schedule';
import User_Profiles from './User_Profile';
import Edit_Profiles from './Edit_Profile';
import Forgot_Password from './ForgotPassword';
import Check_Otps from './Check_Otp';
import Reset_Passwords from './Reset_Password';
import AddWorkouts from './AddWorkout';
import WorkoutDetail from './WorkoutDetails';
import EditWorkout from './assets/Admin/EditWorkout';
import DashboardCompleted from './Dashboard-Completed';
import Notifications from './Notifiaction';
import Histories from './History';
import Feedbacks from './Feedback';
import Workoutreport from './Workout_Report';
import Dashboards from './Dashboard';
import Allworkouts from './Allworkouts';
import AddNutritions from './AddNutrition';
import NutritionDetail from './NutritionDetails';
import Edit_Nutrition from './Edit_Nutrition';
import Allnutritions from './Allnutrition';
import Add_Progress from './Add-Progress';
import GetProgress from './Progress';
import Nutrition_Report from './Nutrition_Report';
import Edit_progress from './Edit-Progress';
import Admin_Dashboard from './Admin-Dashboard';
import Admin_Allworkouts from './Admin-Allworkouts';
import Admin_Allusers from './Admin-Allusers';
import Admin_Allprogress from './Admin-Allprogress';
import Admin_Allnutritions from './Admin-Allnutrition';
import Admin_Profile from './Admin-Profile';
import Add_reminder from './Add-Reminder';
import All_Reminder from './All-Reminder';
import Reminder_Details from './Reminder-Details';
import Edit_Reminder from './Edit-Reminder';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// ✅ ProtectedRoute inline component
const ProtectedRoute = ({ children, requiredRole }) => {
  const token = localStorage.getItem('token');
  const role = parseInt(localStorage.getItem('role'), 10);

  if (!token) return <Navigate to="/Login" />;
  if (requiredRole === 1 && role !== 1) return <Navigate to="/" />;
  if (requiredRole === 0 && role !== 0) return <Navigate to="/Login" />;

  return children;
};


function App() {
  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Indexs />} />
        <Route path="/Signup" element={<Signups />} />
        <Route path="/Login" element={<Logins />} />
        <Route path="/Classes" element={<Service />} />
        <Route path="/About" element={<Abouts />} />
        <Route path="/Contact" element={<Contacts />} />
        <Route path="/Services" element={<Service />} />
        <Route path="/Schedules" element={<Schedules />} />
        <Route path="/Forgot-Password" element={<Forgot_Password />} />
        <Route path="/Check-Otp" element={<Check_Otps />} />
        <Route path="/Reset-Password" element={<Reset_Passwords />} />

        {/* User Protected Routes (requires login) */}
        <Route
          path="/User_Profile"
          element={
            <ProtectedRoute requiredRole={0}>
              <User_Profiles />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-profile"
          element={
            <ProtectedRoute>
              <Edit_Profiles />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Dashboard"
          element={
            <ProtectedRoute>
              <Dashboards />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Add-Workout"
          element={
            <ProtectedRoute>
              <AddWorkouts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Workout-Details/:id"
          element={
            <ProtectedRoute>
              <WorkoutDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Workout-Report/:id"
          element={
            <ProtectedRoute>
              <Workoutreport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Edit-Workout/:id"
          element={
            <ProtectedRoute>
              <EditWorkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Dashboard-Completed"
          element={
            <ProtectedRoute>
              <DashboardCompleted />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Notification"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/History"
          element={
            <ProtectedRoute>
              <Histories />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Feedback"
          element={
            <ProtectedRoute>
              <Feedbacks />
            </ProtectedRoute>
          }
        />
        <Route
          path="/All-Workouts"
          element={
            <ProtectedRoute>
              <Allworkouts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Add-Nutrition"
          element={
            <ProtectedRoute>
              <AddNutritions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Nutrition-Details/:id"
          element={
            <ProtectedRoute>
              <NutritionDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Edit-Nutrition/:id"
          element={
            <ProtectedRoute>
              <Edit_Nutrition />
            </ProtectedRoute>
          }
        />
        <Route
          path="/All-Nutrition"
          element={
            <ProtectedRoute>
              <Allnutritions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Add-Progress"
          element={
            <ProtectedRoute>
              <Add_Progress />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Progress/:id"
          element={
            <ProtectedRoute>
              <GetProgress />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Edit-Progress/:id"
          element={
            <ProtectedRoute>
              <Edit_progress />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Nutrition-Report/:id"
          element={
            <ProtectedRoute>
              <Nutrition_Report />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Add-Reminder"
          element={
            <ProtectedRoute>
              <Add_reminder />
            </ProtectedRoute>
          }
        />
        <Route
          path="/All-Reminder"
          element={
            <ProtectedRoute>
              <All_Reminder />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Reminder-Details/:id"
          element={
            <ProtectedRoute>
              <Reminder_Details />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Edit-Reminder/:id"
          element={
            <ProtectedRoute>
              <Edit_Reminder />
            </ProtectedRoute>
          }
        />

        {/* Admin Protected Routes */}
        <Route
          path="/Admin/Dashboard"
          element={
            <ProtectedRoute requiredRole={1}>
              <Admin_Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Admin/Allworkouts"
          element={
            <ProtectedRoute requiredRole={1}>
              <Admin_Allworkouts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Admin/Allusers"
          element={
            <ProtectedRoute requiredRole={1}>
              <Admin_Allusers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Admin/AllProgress"
          element={
            <ProtectedRoute requiredRole={1}>
              <Admin_Allprogress />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Admin/AllNutrition"
          element={
            <ProtectedRoute requiredRole={1}>
              <Admin_Allnutritions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Admin/Profile"
          element={
            <ProtectedRoute requiredRole={1}>
              <Admin_Profile />
            </ProtectedRoute>
          }
        />

      </Routes>
        <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
