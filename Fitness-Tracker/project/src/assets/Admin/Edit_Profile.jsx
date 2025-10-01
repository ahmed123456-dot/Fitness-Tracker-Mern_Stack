import { useEffect, useState } from 'react'
import { getProfile, updateProfile } from '../../api/auth.js'; // Adjust the import path as necessary
import { useNavigate } from 'react-router-dom';
import logo from './img/logo/logo.png'

import section_bg03 from './img/gallery/section_bg03.png'
import footer from './img/logo/logo2_footer.png'
import contact_form from './img/gallery/contact_form.png'
  

const Edit_Profile = () => {
  const styles = {
    container: {
      backgroundColor: '#F7FDFF', // light background
      padding: '30px',
      fontFamily: 'Arial, sans-serif',
      width: '120%',
      maxWidth: '400px',
      boxSizing: 'border-box',
    },
   
    input: {
      
      border: 'none',
      borderBottom: '2px solid #E3E9EC', // light gray underline
      backgroundColor: 'transparent',
      fontSize: '16px',
      padding: '5px 0',
      outline: 'none',
    },
     input_2: {
      
      border: 'none',
     
      backgroundColor: 'transparent',
      fontSize: '16px',
      padding: '5px 0',
      outline: 'none',
    },
    inputFocus: {
      borderBottom: '2px solid #66a3ff',
    }
  };
    const [form, setForm] = useState({});
  const [profilePicture, setProfilePicture] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getProfile()
      .then(res => setForm(res.data.user))
      .catch(console.error);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setProfilePicture(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    for (const key in form) {
      data.append(key, form[key]);
    }

    if (profilePicture) {
      data.append('profilePicture', profilePicture);
    }

    try {
      const res = await updateProfile(data);
      
      alert(res.data.message);
      window.location.href = '/User_Profile'; // Redirect to profile page
      setTimeout(() => navigate('/profile'), 1000);
    } catch (err) {
      setMsg(err.response?.data?.message || 'Update failed');
    }
    setIsSubmitting(true);
    setMsg('');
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
                    <h2>Edit Profile Details</h2>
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
              <div className="row justify-content-center">
                <div className="col-xl-7 col-lg-7">
                  <div className="form-wrapper">
                    {/*Section Tittle  */}
                    <div className="form-tittle">
                      <div className="row ">
                        <div className="col-lg-11 col-md-10 col-sm-10">
                          <div className="section-tittle">
                            <span>Registation Form</span>
                            <h2>Feel Free to Register with us!</h2>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/*End Section Tittle  */}
                    <form id="contact-form" onSubmit={handleSubmit} encType="multipart/form-data">
                      <div className="row">
                        <p className=" text-success" style={{ fontWeight: 'bold' }}>{msg}</p>
                        <div className="col-lg-6 col-md-6">
                          <div className="form-box user-icon mb-30">
                            <input type="text" name="name" value={form.name || ''}  placeholder="Name" onChange={handleChange} />
                          </div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                          <div className="form-box email-icon mb-30">
                            <input type="text" name="age" value={form.age || ''} placeholder="Age" onChange={handleChange} />
                          </div>
                        </div>
                      
                       
                        <div className="col-lg-6 col-md-6">
                          <div className="form-box subject-icon mb-30">
                            <input type="number" value={form.height || ''} name="height" placeholder="Height (cm)" onChange={handleChange} required />
                          </div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                          <div className="form-box subject-icon mb-30">
                            <input type="number" value={form.weight || ''} name="weight" placeholder="Weight (kg) " onChange={handleChange} />
                          </div>
                        </div>

                        <div className="col-lg-6 col-md-6" style={styles.container}>
                          <div className="form-box subject-icon mb-30" style={styles.input}  >
                            <select name="gender" onChange={handleChange}  style={styles.input_2} value={form.gender || ''}   required>
                              <option value="" >Gender</option>
                              <option value="male">Male</option>
                              <option value="female">Female</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-lg-6 col-md-6" style={styles.container} >
                          <div className="form-box subject-icon mb-30" style={styles.input} >
                            <select name="goal" style={styles.input_2}  onChange={handleChange} value={form.goal || ''}  required>
                              <option value="">Fitness Goal</option>
                              <option value="lose_weight">Lose Weight</option>
                              <option value="gain_muscle">Gain Muscle</option>
                              <option value="maintain">Maintain</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-6">

                        </div>
                        <div className="col-md-6">

                        </div>

                        <div className="col-lg-6 col-md-6">
                          <div className="form-box subject-icon mb-30" style={styles.input} >
                            <input name="profilePicture" 
                              style={styles.input_2}
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange} />
                          </div>

                        </div>
                        <div className="col-lg-6 col-md-6" style={styles.container} >
                          <div className="form-box subject-icon mb-30" style={styles.input} >
                            <select name="activityLevel" style={styles.input_2}  onChange={handleChange} value={form.activityLevel || ''} required>
                              <option value="">Activity Level</option>
                              <option value="sedentary">Sedentary</option>
                              <option value="light">Light</option>
                              <option value="moderate">Moderate</option>
                              <option value="active">Active</option>
                              <option value="very_active">Very Active</option>
                            </select>
                          </div>
                        </div>
                         
                          <div className="submit-info justify-content-start d-flex align-items-center">
                            <button
                              className=" btn-success w-100"
                              style={{padding:'5px', fontSize:'25px', backgroundColor: 'darkgreen', color: 'white', borderRadius: '5px'}}
                              type="submit"
                              disabled={isSubmitting}
                            >
                              {isSubmitting ? (
                                <>
                                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                  Updating...
                                </>
                              ) : (
                                'Edit Details'
                              )}
                            </button>
                          </div>

                        </div>


                     </form>
                  </div>
                </div>
              </div>
            </div>
            {/* contact left Img*/}
          
          </div>
        </div>
      
        {/* Contact form End */}
      </main>
    
    </>

  );
}

export default Edit_Profile
