import React, { useEffect, useState } from 'react'
import logo from './img/logo/logo.png'
import section_bg03 from './img/gallery/section_bg03.png'
import footer from './img/logo/logo2_footer.png'
import hero1 from './img/hero/h1_hero.png'

import { getProfile, register } from '../../api/auth.js'
import { AddWorkouts } from '../../api/workout.js'
import { editreminder, getreminderbyid } from '../../api/reminder.js'
import { useNavigate, useParams } from 'react-router'


export default function EditReminder() {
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
        user: '',
        type: '',
        message: '',
        time: '',
        date: '',
        repeat: '',

    });

    const [loading, setLoading] = useState(true);

    // Fetch current workout details
    useEffect(() => {
        const fetchReminder = async () => {
            try {
                const res = await getreminderbyid(id);
                setFormData(res.data);
            } catch (err) {
                alert('Error loading workout');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchReminder();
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
            await editreminder(id, formData)
            alert('Reminder updated successfully');
            navigate(`/All-Reminder`); // Redirect after success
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
                                        <h2>Edit Reminder Page</h2>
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
                                                    <span>Edit Reminder</span>
                                                    <h2>Feel to Update Reminder with us!</h2>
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
                                        <input
                                            type="text"
                                            name="user"
                                            id='user'
                                            value={user ? user._id : ''} // ✅ assign user ID if available
                                            hidden
                                            readOnly
                                        />

                                        <p className=" text-danger" style={{ fontWeight: 'bold' }}>{msg}</p>

                                        {/* <p className=" text-success" style={{ fontWeight: 'bold' }}>{msg}</p> */}
                                        <div className="row">
                                            <div className="col-12">
                                                <div className="form-group">
                                                    <div className="form-box subject-icon mb-30" style={styles.input}  >
                                                        <select id='type' name='type' value={formData.type} onChange={handleChange} required>
                                                            <option disabled value="" >Type</option>
                                                            <option value="water">Water</option>
                                                            <option value="workout">Workout</option>
                                                            <option value="meal">Meal</option>
                                                            <option value="sleep">Sleep</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="col-12">
                                                <div className="form-group">
                                                    <textarea
                                                        className="form-control w-100 h-100"
                                                        type="text"
                                                        placeholder='Enter the Notes'
                                                        name="message" id='message'
                                                        value={formData.message}
                                                        onChange={handleChange}
                                                        cols={30}
                                                        rows={9}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="time" name="time" id='time' value={formData.time} onChange={handleChange} placeholder="Enter The Time"

                                                    />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="date" name="date" id='date' value={formData.date?.slice(0, 10)} onChange={handleChange} placeholder="Enter the Date "

                                                    />

                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-group">
                                                    <div className="form-box subject-icon mb-30" style={styles.input}  >
                                                        <select name="repeat" id='repeat' value={formData.repeat} onChange={handleChange} required>
                                                            <option disabled value="" >Repeat</option>
                                                            <option value="none">None</option>
                                                            <option value="daily">Daily</option>
                                                            <option value="weekly">Weekly</option>
                                                            <option value="monthly">Monthly</option>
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
                                                    'Edit Reminder'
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