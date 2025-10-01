import React, { useState } from 'react'
import { Check_otp, Forgot_Pass, login } from '../../api/auth'


const Check_Otp = () => {
      const [form, setForm] = useState({ email: '', password: '' });
      const [msg, setMsg] = useState('');
     
    
      const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });
    
      const handleSubmit = async (e) => {
        e.preventDefault();
        try {
          const res = await Check_otp(form);
         
          alert(res.data.message);
          window.location.href = '/Reset-Password'; // Redirect to home page after successful login
          
        } catch (err) {
          setMsg(err.response?.data?.message || 'Otp error');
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
                                <span>Otp Verification</span>
                                <h2>Enter Right Otp with us!</h2>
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
                                <input name="Otp"
                                  type="number"
    
                                  placeholder="Enter Otp"
                                  onChange={handleChange}
                                  required />
                              </div>
                            </div>
                           
                            <div className="col-lg-12">
    
                              <div className="submit-info justify-content-start d-flex">
                                <button className="btn" type="submit">
                                  Check Otp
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

export default Check_Otp
