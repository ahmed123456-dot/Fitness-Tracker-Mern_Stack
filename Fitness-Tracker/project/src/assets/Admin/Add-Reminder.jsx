import React, { useEffect, useState } from 'react'
import logo from './img/logo/logo.png'
import section_bg03 from './img/gallery/section_bg03.png'
import footer from './img/logo/logo2_footer.png'
import hero1 from './img/hero/h1_hero.png'

import { getProfile, register } from '../../api/auth.js'
import { AddWorkouts } from '../../api/workout.js'
import { createreminder } from '../../api/reminder.js'


export default function AddReminder() {
    const styles = {


        input: {

            // light gray underline

            fontSize: '16px',
            padding: '5px 0',
            fontcolor: 'lightgray',

        },

    };




    const [msg, setMsg] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [user, setUser] = useState(null);

    const [form, setForm] = useState({
        type: 'workout',
        message: '',
        time: '',
        date: '',
        repeat: 'none',
        isActive: true
    });

    const [error, setError] = useState('');
    const addReminder = async (e) => {
        e.preventDefault();

        const user = document.getElementById("user").value;
        const type = document.getElementById("type").value;
        const message = document.getElementById("message").value;
        const time = document.getElementById("time").value;
        const date = document.getElementById("date").value;
        const repeat = document.getElementById("repeat").value;


        // Validate required fields
        if (user === null || type === null || message === null || time === null) {
            setMsg("Please fill in all required fields.");
            return;
        }

        // Validate time format (HH:mm)
        const validTime = /^([0-1]\d|2[0-3]):([0-5]\d)$/.test(time);
        if (!validTime) {
            setMsg("Invalid time format. Use HH:MM.");
            return;
        }

        setIsSubmitting(true);
        setMsg("");

        try {
            const res = await createreminder({
                user,
                type,
                message,
                time,
                date,
                repeat
            });

            alert("Reminder added successfully!");
            window.location.href = "/All-Reminder"; // redirect
        } catch (error) {
            console.error("Failed to add reminder:", error);
            setMsg("Failed to add reminder. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };


    useEffect(() => {
        getProfile()
            .then((res) => {
                setUser(res.data.user);
                setForm(prev => ({ ...prev, user: res.data.user._id })); // ✅ automatically assign
            })
            .catch((err) => {
                console.error(err);
            });
    }, []);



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
                                        <h2>Add Reminder Page</h2>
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
                                                    <span>Add Reminder</span>
                                                    <h2>Feel to Add Reminders with us!</h2>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-8 col-md-8 col-sm-10">
                                    <form
                                        className="form-contact contact_form mt-4"
                                        onSubmit={addReminder}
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
                                                        <select id='type' name='type' required>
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
                                                         cols={30}
                                                        rows={9}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="time" name="time" id='time' placeholder="Enter The Time"

                                                    />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="date" name="date" id='date' placeholder="Enter the Date "

                                                    />

                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-group">
                                                    <div className="form-box subject-icon mb-30" style={styles.input}  >
                                                        <select name="repeat" id='repeat' required>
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
                                                        Added...
                                                    </>
                                                ) : (
                                                    'Add Reminder'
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