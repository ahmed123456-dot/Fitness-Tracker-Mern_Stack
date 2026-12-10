import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { getProfile } from '../src/api/auth.js'; // Adjust the import path as necessary

import '../src/assets/Admin/css/profilecard.css'; // Import your CSS file for styling
import User_Profile from './assets/Admin/User_Profile.jsx';
import Header from './assets/Admin/Header.jsx';
import Footer from './assets/Admin/Footer.jsx';





function User_Profiles() {
   
  return(

    <>
    <Header/>
    <User_Profile/>
    <Footer/>
    </>
  )
}
export default User_Profiles