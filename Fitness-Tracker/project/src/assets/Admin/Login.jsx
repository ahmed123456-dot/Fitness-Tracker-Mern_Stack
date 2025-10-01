import React, { useState } from 'react'
import logo from './img/logo/logo.png'

import section_bg03 from './img/gallery/section_bg03.png'
import footer from './img/logo/logo2_footer.png'
import hero1 from './img/hero/h1_hero.png'
import { login } from '../../api/auth'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'

export default function Login() {

  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form);
      const { token, message, user } = res.data;

      localStorage.setItem('token', token);
      localStorage.setItem('role', user.role);
      alert(message);


      // Role-based redirection
      if (user.role === 1) {
        window.location.href = '/Admin/Dashboard'; // Admin dashboard route
      } else {
        window.location.href = '/'; // Regular user home page
      }
    } catch (err) {
      setMsg(err.response?.data?.message || 'Login error');
    }
  };
  return (
    <>

      {/* ? Preloader Start */}
      {/* <div id="preloader-active">
    <div className="preloader d-flex align-items-center justify-content-center">
      <div className="preloader-inner position-relative">
        <div className="preloader-circle" />
        <div className="preloader-img pere-text">
          <img src="assets/img/logo/loder.png" alt="" />
        </div>
      </div>
    </div>
  </div> */}
      {/* Preloader Start */}


      <main>
        {/*? Hero Start */}
        <div className="slider-area2">
          <div className="slider-height2 d-flex align-items-center">
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="hero-cap hero-cap2 text-center pt-70">
                    <h2>Login Page</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}
        {/*? Contact form Start */}
        <div className="container" style={{ marginBottom: '20%' }}>
          <div className="contact-form-main mt-100 mb-100">
            <div className="container">
              <div className="row justify-content-end">
                <div className="col-xl-7 col-lg-7">
                  <div className="form-wrapper">
                    {/*Section Tittle  */}
                    <div className="form-tittle">
                      <div className="row ">
                        <div className="col-lg-11 col-md-10 col-sm-10">
                          <div className="section-tittle">
                            <span>Login Form</span>
                            <h2>Login with us!</h2>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/*End Section Tittle  */}
                    <form id="contact-form" onSubmit={handleSubmit}>
                      <div className="row">

                        <p className=" text-danger" style={{ fontWeight: 'bold' }}>{msg}</p>

                        <div className="col-lg-12">
                          <div className="form-box subject-icon mb-30">
                            <input name="email"
                              type="email"

                              placeholder="Email"
                              onChange={handleChange}
                              required />
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="form-box subject-icon mb-30">
                            <input name="password"
                              type="password"

                              placeholder="Password"
                              onChange={handleChange}
                              required />
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <a href="Forgot-Password" className="nav nav-link" style={{ fontSize: '15px', fontWeight: 'bold', color: 'black' }}>Forgot Password...!</a>

                          <div className="submit-info justify-content-start d-flex my-2">
                            <a href="Signup" className="button button-contactForm boxed-btn me-4">Create Account</a>
                            <button className="btn" type="submit">
                              Login Account
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
            {/* contact left Img*/}
            <div className="from-left ">
              <img src={hero1} alt="" style={{ height: '580px' }} />
            </div>
          </div>
        </div>
        {/* Contact form End */}
      </main>

    </>

  )
}

