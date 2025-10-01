import React, { useEffect, useState } from "react";
import moment from "moment";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import { getworkout } from "../../api/workout";
import { getProfile, getusers, logout } from "../../api/auth";
import { getnutrition } from "../../api/nutrition";
import { getprogress } from "../../api/progress";
import logo from './img/logo/logo.png'
import { useNavigate } from "react-router";


const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff6f61"];
const workoutTypes = ['Strength', 'Cardio', 'Flexibility', 'Balance'];
const nutritionTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
const progressTypes = ['Lose Weight', 'Gain Muscle', 'Maintain'];

const AdminProfile = () => {

  const [youuser, setyouUser] = useState([]);

  const [search, setSearch] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();


  useEffect(() => {
    getProfile()
      .then((res) => setyouUser(res.data.user))
      .catch((err) => {
        console.error(err);
      });
  }, []);
  const handleLogout = async () => {
    try {
      const res = await logout();

      localStorage.removeItem('token');
      alert(res.data.message);
      navigate('/login');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };


  return (
    <>

      <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif' }}>
        {/* Sidebar */}
        <div style={{
          width: collapsed ? '100px' : '250px',
          background: '#1f2937',
          color: '#fff',
          padding: '20px 10px',
          display: 'flex',
          flexDirection: 'column',
          transition: '0.3s',
          minHeight: '100vh'
        }}>


          <aside className="single_sidebar_widget search_widget">

            <div className="form-tittle">
              <div className="row">
                <div className="col-lg-12 col-md-10 col-sm-10">
                  <div className="section-tittle ">
                    <div className="logo">
                      <a href="index.html">
                        <img src={logo} alt="" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>


          </aside>
          <hr />
          <aside className="single_sidebar_widget post_category_widget">
            <div className="form-tittle">
              <div className="row">
                <div className="col-lg-12 col-md-10 col-sm-10">
                  <div className="section-tittle ">
                    <span className='' style={{ fontSize: '25px', fontWeight: 'bold', }}>Admin Pages</span>
                    <h2 ></h2>
                  </div>
                </div>
              </div>
            </div>

            <ul className="list cat-list " style={{ marginLeft: '20px' }}>
              <li>
                <a href="/Admin/Dashboard" className="d-flex justify-content-start">
                  <i style={{ fontSize: '20px', color: 'white' }} className="fas fa-tachometer-alt my-2 mb-4 me-4"></i>
                  <p className="m" style={{ fontSize: '20px', color: 'white', fontWeight: 'bold' }}>Dashboard</p>

                </a>
              </li>
              <li >
                <a href="/Admin/Allusers" className="d-flex justify-content-start">
                  <i style={{ fontSize: '20px', color: 'white' }} className="fas fa-user my-2 mb-4 me-4"></i>
                  <p className="m" style={{ fontSize: '20px', color: 'white', fontWeight: 'bold' }}>All Users</p>

                </a>
              </li>
              <li>
                <a href="/Admin/Allworkouts" className="d-flex justify-content-start">
                  <i style={{ fontSize: '20px', color: 'white' }} className="fas fa-dumbbell my-2 mb-4 me-4"></i>
                  <p className="m" style={{ fontSize: '20px', color: 'white', fontWeight: 'bold' }}>All Workouts</p>

                </a>
              </li>
              <li>
                <a href="/Admin/AllNutrition" className="d-flex justify-content-start">
                  <i style={{ fontSize: '20px', color: 'white' }} className="fas fa-drumstick-bite my-2 mb-4 me-4"></i>
                  <p className="m" style={{ fontSize: '20px', color: 'white', fontWeight: 'bold' }}>All Nutritions</p>

                </a>
              </li>
              <li>
                <a href="/Admin/AllProgress" className="d-flex justify-content-start">
                  <i style={{ fontSize: '20px', color: 'white' }} className="fas fa-chart-line my-2 mb-4 me-4"></i>
                  <p className="m" style={{ fontSize: '20px', color: 'white', fontWeight: 'bold' }}>All Progress</p>

                </a>
              </li>
              <li>
                <a href="/Admin/Profile" className="d-flex justify-content-start">
                  <i style={{ fontSize: '20px', color: 'skyblue' }} className="fas fa-chart-line my-2 mb-4 me-4"></i>
                  <p className="m" style={{ fontSize: '20px', color: 'skyblue', fontWeight: 'bold' }}>Your Profile</p>

                </a>
              </li>




            </ul>
          </aside>
          <hr />


        </div>

        {/* Main Content */}
        <div style={{ flexGrow: 1, overflowY: 'auto', padding: '30px' }}>
          <p>Pages / <strong> Profile</strong> </p>
          <div style={{ justifyContent: 'space-between', display: 'flex' }}>
            <p style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '20px', textTransform: 'uppercase', alignContent: 'center', alignItems: 'center' }}>Admin Profile</p>
            <div style={{ justifyContent: 'end', display: 'flex' }}>
              <form class="d-flex me-4" role="search" style={{ alignContent: 'center', alignItems: 'center' }}>
                <input class="form-control me-2 " type="search" placeholder="Search" aria-label="Search" style={{ width: '150px', padding: '20px', fontSize: '12px', }}

                />
                <button class="" type="submit" style={{ backgroundColor: 'red', padding: '10px', border: 'none', fontSize: '12px' }}>                            <i className="ti-search" /></button>

              </form>
              {(youuser || youuser === null) && (
                <img
                  style={{ width: '80px', height: '80px', borderRadius: '100px' }} src={youuser?.profilePicture || "https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE="}
                  alt="Profile"
                />
              )}
            </div></div>
          <hr style={{ borderColor: 'black' }} />
          {/* Stat Boxes */}
          <div className="page-content page-container justify-content-center" id="page-content" >
            <div className="padding">
              <div className="row container d-flex flex-column align-items-center"> {/* stacked layout */}
                <div className="col-xl-8 col-md-12">
                  <div className="card user-card-full">
                    <div className="row m-0 p-4 d-flex flex-column align-items-center"> {/* center content vertically */}

                      {/* IMAGE ON TOP */}


                      {/* PROFILE DETAILS BELOW */}
                      <div className="col-sm-12">
                        <div className="card-block">

                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              // Full screen height
                              // optional background
                            }}
                          >
                            <img
                              src={youuser.profilePicture || 'https://via.placeholder.com/150'}
                              width="200"
                              height="200"
                              className="rounded-circle"
                              style={{
                                objectFit: 'cover',
                                border: '4px solid #ccc',
                                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                              }}
                              alt="User-Profile-Image"
                            />
                          </div>





                          <div className="col-sm-9 mt-5">
                            <div className="media contact-info my-3">
                              <span className="contact-info__icon" style={{ fontSize: '50px', }}>
                                <i className="fa fa-user" style={{ color: 'black' }} />
                              </span>
                              <div className="media-body">
                                <p style={{ fontSize: '20px', fontWeight: 'bold', color: 'crimson', textTransform: 'uppercase' }}>Admin Name</p>
                                <p style={{ fontSize: '20px', color: 'black', fontWeight: 'bold', textTransform: 'uppercase' }}>{youuser.name}</p>
                              </div>
                            </div>
                          </div>

                          <div className="col-sm-9 mt-5">
                            <div className="media contact-info my-3">
                              <span className="contact-info__icon" style={{ fontSize: '50px', }}>
                                <i className="fa fa-envelope" style={{ color: 'black' }} />
                              </span>
                              <div className="media-body">
                                <p style={{ fontSize: '20px', fontWeight: 'bold', color: 'crimson', textTransform: 'uppercase' }}>Admin E-Mail</p>
                                <p style={{ fontSize: '20px', color: 'black', fontWeight: 'bold', textTransform: 'uppercase' }}>{youuser.email}</p>
                              </div>
                            </div>
                          </div>

                          <div className="col-sm-9 mt-5">
                            <div className="media contact-info my-3">
                              <span className="contact-info__icon" style={{ fontSize: '50px', }}>
                                <i className="fa fa-user-clock" style={{ color: 'black' }} />
                              </span>
                              <div className="media-body">
                                <p style={{ fontSize: '20px', fontWeight: 'bold', color: 'crimson', textTransform: 'uppercase' }}>Admin Age</p>
                                <p style={{ fontSize: '20px', color: 'black', fontWeight: 'bold', textTransform: 'uppercase' }}>{youuser.age}</p>
                              </div>
                            </div>
                          </div>

                          <div className="col-sm-9 mt-5">
                            <div className="media contact-info my-3">
                              <span className="contact-info__icon" style={{ fontSize: '50px', }}>
                                <i className="fa fa-user-clock" style={{ color: 'black' }} />
                              </span>
                              <div className="media-body">
                                <p style={{ fontSize: '20px', fontWeight: 'bold', color: 'crimson', textTransform: 'uppercase' }}>
                                  Role
                                </p>
                                <p style={{ fontSize: '20px', color: 'black', fontWeight: 'bold', textTransform: 'uppercase' }}>
                                  {youuser ? (youuser.role === 1 ? 'Admin' : 'User') : 'Unknown'}
                                </p>
                              </div>
                            </div>
                          </div>







                          <div className="media contact-info">


                            <button
                              className="mr-2"
                              style={{
                                width: '100%',
                                backgroundColor: 'crimson',
                                color: 'white',
                                padding: '15px',
                                borderRadius: '5px',
                                border: 'none',
                                fontSize: '16px'
                              }}
                              onClick={handleLogout}
                            >
                              Logout
                            </button>
                          </div>

                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>





        </div>

      </div>
    </>
  );
};



// Sidebar Item Component

export default AdminProfile;







