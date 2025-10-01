import React from 'react'
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { getProfile, logout } from '../../api/auth.js';
import logo from './img/logo/logo.png'

import section_bg03 from './img/gallery/section_bg03.png'
import footer from './img/logo/logo2_footer.png'
import contact_form from './img/gallery/contact_form.png'
import post1 from './img/post/post_1.png'
import post2 from './img/post/post_2.png'
import post3 from './img/post/post_3.png'
import post4 from './img/post/post_4.png'
import post5 from './img/post/post_5.png'
import post6 from './img/post/post_6.png'
import post7 from './img/post/post_7.png'
import post8 from './img/post/post_8.png'
import post9 from './img/post/post_9.png'
import post10 from './img/post/post_10.png'


const User_Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getProfile()
      .then((res) => setUser(res.data.user))
      .catch((err) => {
        console.error(err);
      });
  }, []);

  if (!user) {
    return <p className="text-center mt-5 text-muted">Loading profile...</p>;
  }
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
 



  // <div className="form-tittle">
  //                   <div className="row">
  //                     <div className="col-lg-12 col-md-10 col-sm-10">
  //                       <div className="section-tittle">
  //                         <span>{user.name}</span>
  //                         <h2>Your Profile</h2>
  //                       </div>
  //                     </div>
  //                   </div>
  //                 </div>
  return (
    <>
    
      <main>
        {/*? Hero Start */}
        <div className="slider-area2">
          <div className="slider-height2 d-flex align-items-center">
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="hero-cap hero-cap2 pt-70 text-center">
                    <h2> User Profile Page</h2>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}
        {/*? Blog Area Start*/}
        <section className="blog_area section-padding">
          <div className=" container">

            <div className="row ">
              <div className="col-lg-4">
                <div className="blog_right_sidebar">
                  <aside className="single_sidebar_widget search_widget">

                    <div className="form-tittle">
                      <div className="row">
                        <div className="col-lg-12 col-md-10 col-sm-10">
                          <div className="section-tittle ">
                            <span className='' style={{ fontSize: '40px', fontWeight: 'bold', }}>Your Profile</span>
                            <h2 ></h2>
                          </div>
                        </div>
                      </div>
                    </div>


                  </aside>
                  <aside className="single_sidebar_widget post_category_widget">
                    <h4 className="widget_title" style={{ color: "#2d2d2d", fontSize: '40px', textTransform: 'uppercase' }}>
                      Your Services
                    </h4>
                    <ul className="list cat-list">
                      <li>
                        <a href="/Dashboard" className="d-flex">
                          <p>Dashboard</p>

                        </a>
                      </li>
                      <li>
                        <a href="/Add-Workout" className="d-flex">
                          <p>Add Workouts</p>

                        </a>
                      </li>
                      <li>
                        <a href="/Add-Nutrition" className="d-flex">
                          <p>Add Nutrition</p>

                        </a>
                      </li>
                        <li>
                        <a href="/Add-Progress" className="d-flex">
                          <p>Craete Progress</p>

                        </a>
                      </li>
                       <li>
                        <a href="/Add-Reminder" className="d-flex">
                          <p>Add Reminders</p>

                        </a>
                      </li>
                      <li>
                        <a href="/All-Workouts" className="d-flex">
                          <p>All Workouts</p>

                        </a>
                      </li>
                      <li>
                        <a href="All-Nutrition" className="d-flex">
                          <p>All Nutritions</p>

                        </a>
                      </li>
                      <li>
                        <a href="All-Reminder" className="d-flex">
                          <p>All Reminder</p>

                        </a>
                      </li>
                      <li>
                        <a href="/History" className="d-flex">
                          <p>History</p>

                        </a>
                      </li>
                      <li>
                        <a href="Notification" className="d-flex">
                          <p>Notifiactions</p>

                        </a>
                      </li>



                    </ul>
                  </aside>

                </div>
              </div>
              <div className="col-lg-8">
                 
                <div className="page-content page-container" id="page-content" >
                  
                  <div className="padding">
                    
                    <div className="row container d-flex flex-column align-items-center"> {/* stacked layout */}
                      <div className="col-xl-12 col-md-12">
                         <div className="form-tittle">
                      <div className="row">
                        <div className="col-lg-12 col-md-10 col-sm-10">
                          <div className="section-tittle ">
                            <span className='' style={{ fontSize: '40px', fontWeight: 'bold', }}>{user.name}</span>
                            <h2 >Free to edit you profile.!</h2>
                          </div>
                        </div>
                      </div>
                    </div>
                        <div className="card user-card-full mt-5">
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
                                    src={user.profilePicture || 'https://via.placeholder.com/150'}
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




                                <div className="row justify-content-center mt-5">
                                  <div className="col-sm-5">
                                    <div className="media contact-info my-3">
                                      <span className="contact-info__icon" style={{ fontSize: '30px' }}>
                                        <i className="fa fa-user" />
                                      </span>
                                      <div className="media-body">
                                        <h3>Name</h3>
                                        <p>{user.name}</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="col-sm-5">
                                    <div className="media contact-info my-3">
                                      <span className="contact-info__icon" style={{ fontSize: '30px' }}>
                                        <i className="fa fa-envelope" />
                                      </span>
                                      <div className="media-body">
                                        <h3>E-Mail</h3>
                                        <p>{user.email}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div className="row justify-content-center">
                                  <div className="col-sm-5">
                                    <div className="media contact-info my-3">
                                      <span className="contact-info__icon">
                                        <i className="fa fa-mars" />
                                      </span>
                                      <div className="media-body">
                                        <h3>Gender</h3>
                                        <p>{user.gender}</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="col-sm-5">
                                    <div className="media contact-info my-3">
                                      <span className="contact-info__icon">
                                        <i className="fa fa-arrows-v" />
                                      </span>
                                      <div className="media-body">
                                        <h3>Height (cm)</h3>
                                        <p>{user.height}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div className="row justify-content-center">
                                  <div className="col-sm-5">
                                    <div className="media contact-info my-3">
                                      <span className="contact-info__icon">
                                        <i className="fa fa-dumbbell" />
                                      </span>
                                      <div className="media-body">
                                        <h3>Weight (KG)</h3>
                                        <p>{user.weight}</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="col-sm-5">
                                    <div className="media contact-info my-3">
                                      <span className="contact-info__icon">
                                        <i className="fa fa-bullseye" />
                                      </span>
                                      <div className="media-body">
                                        <h3>Fitness Goal</h3>
                                        <p>{user.goal}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div className="row justify-content-center">
                                  <div className="col-sm-5">
                                    <div className="media contact-info my-3">
                                      <span className="contact-info__icon">
                                        <i className="fa fa-bolt" />
                                      </span>
                                      <div className="media-body">
                                        <h3>Activity Level</h3>
                                        <p>{user.activityLevel}</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="col-sm-5">
                                    <div className="media contact-info my-3">
                                      <span className="contact-info__icon">
                                        <i className="fa fa-user-clock" />
                                      </span>
                                      <div className="media-body">
                                        <h3>Age</h3>
                                        <p>{user.age}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div className="media contact-info">
                                  <button
                                    className="mr-2"
                                    style={{
                                      width: '100%',
                                      backgroundColor: 'darkgreen',
                                      color: 'white',
                                      padding: '15px',
                                      borderRadius: '5px',
                                      border: 'none',
                                      fontSize: '16px'
                                    }}
                                    onClick={() => navigate('/edit-profile')}
                                  >
                                    Edit Profile
                                  </button>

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
          </div>
        </section>
        {/* Blog Area End */}
      </main>


    </>



  );
}

export default User_Profile

