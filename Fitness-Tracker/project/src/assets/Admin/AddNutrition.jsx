import React, { useEffect, useState } from 'react'
import logo from './img/logo/logo.png'
import section_bg03 from './img/gallery/section_bg03.png'
import footer from './img/logo/logo2_footer.png'
import hero1 from './img/hero/h1_hero.png'

import { getProfile, register } from '../../api/auth.js'
import { AddWorkouts } from '../../api/workout.js'
import { addNutrition } from '../../api/nutrition.js'


export default function AddNutrition() {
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
        mealType:'',
        foodItems:'',
        endDate:'',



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
        const mealType = document.getElementById("mealType").value;
        const foodItems = document.getElementById("foodItems").value;
       
        const endDate = document.getElementById("endDate").value;

        if (user === "" || mealType === "" || foodItems === ""|| endDate==="") {
            setMsg("Fill in all required fields!");
            return;
        }

        setIsSubmitting(true);
        setMsg("");

        try {
            const response = await addNutrition({
                user,
               mealType,
               foodItems,
                endDate,
            });

            alert("Nutrition Added Successfully");
            window.location.href = "/Dashboard";
        } catch (error) {
            console.error("Failed to add Nutritions:", error);

            // Check if it's the "limit reached" error from backend
           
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
                                        <h2>Add Nutrition Page</h2>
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
                                                    <span>Add Nutrition</span>
                                                    <h2>Feel to Add Nutrition with us!</h2>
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

                                         <div className="row">

                                            <div className="col-12">
                                                <div className="form-group">
                                                    <div className="form-box subject-icon mb-30" style={styles.input}  >
                                                        <select name="mealType" id="mealType" required>
                                                            <option disabled selected  >Meal Type</option>

                                                            <option value="Breakfast">Breakfast</option>
                                                            <option value="Lunch">Lunch</option>
                                                            <option value="Dinner">Dinner</option>
                                                            <option value="Snack">Snack</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-group">
                                                    <div className="form-box subject-icon mb-30" style={styles.input}>
                                                        <select name="foodItems" id="foodItems" required>
                                                            <option disabled selected value="">Select Food Item</option>
                                                            <option value="Apple">Apple</option>
                                                            <option value="Banana">Banana</option>
                                                            <option value="Chicken breast">Chicken Breast</option>
                                                            <option value="Rice">Rice</option>
                                                            <option value="Elementgg">Egg</option>
                                                            <option value="Milk">Milk</option>
                                                            <option value="Broccoli">Broccoli</option>
                                                            <option value="Almonds">Almonds</option>
                                                            <option value="Oatmeal">Oatmeal</option>
                                                            <option value="Yogurt">Yogurt</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>



                                            <div className="col-sm-12">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control valid"
                                                        type="hidden" name="user" value={user ? user._id : ''} placeholder="Enter the Weight " id='user'
                                                        hidden
                                                    />
                                                    <input
                                                        className="form-control valid"
                                                        type="Date" name="endDate" placeholder="Enter the End Date " id='endDate'

                                                    />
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
                                                    'Add Nutrition'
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