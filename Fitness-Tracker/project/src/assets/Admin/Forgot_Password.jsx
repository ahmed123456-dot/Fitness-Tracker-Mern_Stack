import React, { useState } from 'react'
import { Forgot_Pass, login } from '../../api/auth'
import { useNavigate } from 'react-router'

export default function ForgotPass() {
 
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState('');
 

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await Forgot_Pass(form);
     
      alert(res.data.message);
      window.location.href = '/Check-Otp'; // Redirect to home page after successful login
      
    } catch (err) {
      setMsg(err.response?.data?.message || 'Login error');
    }
  };
  return (
  
     <div className="container" style={{ marginBottom: '20%' }}>
              <div className="contact-form-main mt-100 mb-100">
                <div className="container w-50">
                  <div className="row justify-content-end">
                    
                      <div className="form-wrapper">
                        {/*Section Tittle  */}
                        <div className="form-tittle">
                          <div className="row ">
                            <div className="col-lg-11 col-md-10 col-sm-10">
                              <div className="section-tittle">
                                <span>Forgot Password</span>
                                <h2>Enter E-Mail with us!</h2>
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
    
                              <div className="submit-info justify-content-start d-flex">
                                <a href="Signup" className="button button-contactForm boxed-btn me-4">Create Account</a>
                                <button className="btn" type="submit">
                                  Send E-Mail
                                </button>
                              </div>
                            </div>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
               
         </div>
  )
}


