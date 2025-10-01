import React, { useEffect, useState } from 'react'
import logo from './img/logo/logo.png'
import section_bg03 from './img/gallery/section_bg03.png'
import footer from './img/logo/logo2_footer.png'
import hero1 from './img/hero/h1_hero.png'

import { getProfile, register } from '../../api/auth.js'
import { AddWorkouts, editworkout, getworkoutbyid } from '../../api/workout.js'
import { useNavigate, useParams } from 'react-router'


export default function EditWorkout() {
    const styles = {


        input: {

            // light gray underline

            fontSize: '16px',
            padding: '5px 0',
            fontcolor: 'lightgray',

        },

    };

    const [form, setForm] = useState({
                user: '',
        name: '',
        category: '',
        sets: '',
        reps: '',
        weight: '',
        notes: '',



    });


    const [msg, setMsg] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [user, setUser] = useState(null);
     const { id } = useParams(); // workout ID from URL
  const navigate = useNavigate(


    useEffect(() => {
        getProfile()
            .then((res) => {
                setUser(res.data.user);
                setForm(prev => ({ ...prev, user: res.data.user._id })); // ✅ automatically assign
            })
            .catch((err) => {
                console.error(err);
            });
    }, [])

 );

  const [formData, setFormData] = useState({
    user:'',
    name: '',
    category: '',
    sets: '',
    reps: '',
    weight: '',
    notes: '',
    endDate:'',
  });

  const [loading, setLoading] = useState(true);

  // Fetch current workout details
  useEffect(() => {
    const fetchWorkout = async () => {
      try {
        const res = await getworkoutbyid(id);
        setFormData(res.data);
      } catch (err) {
        alert('Error loading workout');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkout();
  }, [id]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Submit updated data
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
    await editworkout(id,formData) 
      alert('Workout updated successfully');
      navigate(`/All-Workouts`); // Redirect after success
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
      console.error(err);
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
                                        <h2>Edit Workout Details</h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Hero End */}
                {/*? Contact form Start */}
                <div className="container" style={{ marginBottom: '10%' }}>
                    <div className="contact-form-main mb-100">
                        <div className="container">



                            <div className="row justify-content-center">

                                <div className="col-12">
                                    <div className="form-tittle">
                                        <div className="row justify-content-center">
                                            <div className="col-lg-8 col-md-10 col-sm-10">
                                                <div className="section-tittle">
                                                    <span>Edit Workout</span>
                                                    <h2>Free to Edit Details with us!</h2>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-8 col-md-8 col-sm-10">
                                    <form
                                        className="form-contact contact_form mt-4"
                                       onSubmit={handleSubmit}
                                        noValidate="novalidate"
                                    >
                                        {/* <p className=" text-success" style={{ fontWeight: 'bold' }}>{msg}</p> */}
                                        <div className="row">
                                            <div className="col-sm-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="text" name="name" value={formData.name} placeholder="Workout Name" id='name'
                                                       onChange={handleChange}
                                                    />
                                                    <input
                                                        type="text"
                                                        name="user"
                                                        value={user ? user._id : ''}
                                                      id='user'

                                                        
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="number" name="sets" value={formData.sets} id='sets' placeholder="Enter Sets Per Day"
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-group">
                                                    <textarea
                                                        className="form-control w-100"
                                                        type="text"
                                                        placeholder='Enter the Notes'
                                                      id='notes'
                                                        cols={30}
                                                        rows={9}
                                                         name="notes"
                                                         value={formData.notes}
                                                        defaultValue={""}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="number" name="reps" value={formData.reps} placeholder="Enter Reps Per Day" id='reps' onChange={handleChange}
                                                       
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="number" name="weight" value={formData.weight} placeholder="Enter the Weight " id='weight'
                                                      onChange={handleChange}
                                                      hidden
                                                    />
                                                     <input
                                                        className="form-control valid"
                                                        type="text" name="endDate" value={formData.endDate} placeholder="Enter the End Date " id='endDate'
                                                      onChange={handleChange}
                                                      
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-group">
                                                    <div className="form-box subject-icon mb-30" style={styles.input}  >
                                                        <select name="category" value={formData.category} onChange={handleChange}  required>
                                                            <option disabled value="" >Category</option>
                                                            <option value="Strength">Strength</option>
                                                            <option value="Cardio">Cardio</option>
                                                            <option value="Flexibility">Flexibility</option>
                                                            <option value="Balance">Balance</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form-group mt-3">

                                            <button
                                                className="button button-contactForm boxed-btn"
                                                type="submit" 
                                                disabled={isSubmitting}
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                        Updated...
                                                    </>
                                                ) : (
                                                    'Edit Workout'
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                </div>

                            </div>

                        </div>
                        {/* contact left Img*/}

                    </div>
                </div>
                {/* Contact form End */}
            </main>
           
        </>

    )
}