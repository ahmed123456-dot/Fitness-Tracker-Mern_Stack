import React, { useEffect, useState } from 'react'
import logo from './img/logo/logo.png'
import section_bg03 from './img/gallery/section_bg03.png'
import footer from './img/logo/logo2_footer.png'
import hero1 from './img/hero/h1_hero.png'

import { getProfile, register } from '../../api/auth.js'
import { AddWorkouts } from '../../api/workout.js'


export default function AddWorkout() {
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

    const addWorkout = async (e) => {
        e.preventDefault();

        const user = document.getElementById("user").value;
        const name = document.getElementById("name").value;
        const reps = document.getElementById("reps").value;
        const sets = document.getElementById("sets").value;
        const notes = document.getElementById("notes").value;
        const category = document.getElementById("category").value;
        const weight = document.getElementById("weight").value;
        const endDate = document.getElementById("endDate").value;

        if (user === "" || name === "" || reps === "") {
            setMsg("Fill in all required fields!");
            return;
        }

        setIsSubmitting(true);
        setMsg("");

        try {
            const response = await AddWorkouts({
                user,
                name,
                reps,
                sets,
                notes,
                category,
                weight,
                endDate,
            });

            alert("Workout added successfully!");
            window.location.href = "/Dashboard";
        } catch (error) {
            console.error("Failed to add workout:", error);

            // Check if it's the "limit reached" error from backend
            if (
                error.response &&
                error.response.status === 403 &&
                error.response.data.message.includes("already has 2 workouts")
            ) {
                setMsg("You already have 2 workouts. You cannot add more.");
            } else {
                setMsg("Failed to add workout. Please try again.");
            }
        } finally {
            setIsSubmitting(false);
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
                                        <h2>Add Workout Page</h2>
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
                                                    <span>Add Workout</span>
                                                    <h2>Feel to Add Workout with us!</h2>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-8 col-md-8 col-sm-10">
                                    <form
                                        className="form-contact contact_form mt-4"

                                        noValidate="novalidate"
                                    >
                                        <p className=" text-danger" style={{ fontWeight: 'bold' }}>{msg}</p>

                                        {/* <p className=" text-success" style={{ fontWeight: 'bold' }}>{msg}</p> */}
                                        <div className="row">
                                            <div className="col-sm-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="text" name="name" placeholder="Workout Name" id='name'

                                                    />
                                                    <input
                                                        type="text"
                                                        name="user"
                                                        value={user ? user._id : ''}
                                                        id='user'
                                                        hidden

                                                    />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="number" name="sets" id='sets' placeholder="Enter Sets Per Day"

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
                                                        defaultValue={""}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="number" name="reps" placeholder="Enter Reps Per Day" id='reps'

                                                    />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="number" name="weight" value={user ? user.weight : ''} placeholder="Enter the Weight " id='weight'
                                                        hidden
                                                    />
                                                    <input
                                                        className="form-control valid"
                                                        type="Date" name="endDate" placeholder="Enter the End Date " id='endDate'

                                                    />
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-group">
                                                    <div className="form-box subject-icon mb-30" style={styles.input}  >
                                                        <select name="category" id='category' required>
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
                                                type="submit" onClick={addWorkout}
                                                disabled={isSubmitting}
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                        Added...
                                                    </>
                                                ) : (
                                                    'Add Workout'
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