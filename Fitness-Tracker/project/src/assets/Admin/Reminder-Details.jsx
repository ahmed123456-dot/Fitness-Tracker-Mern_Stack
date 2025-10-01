import React from 'react'
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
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
import { deleteprogress } from '../../api/progress.js';
import { deletereminder, getreminderbyid } from '../../api/reminder.js';


const ReminderDetails = () => {
    const [user, setUser] = useState(null);
    const [Reminder, setReminder] = useState(null);
    const { id } = useParams(); // get ID from URL
    const navigate = useNavigate();
    useEffect(() => {
        const fetchReminders = async () => {
            try {
                const response = await getreminderbyid(id); // ✅ use clean id
                setReminder(response.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch workout');
            }
        };

        fetchReminders();
    }, [id]);



    const handleDelete = async (id) => {
        const confirmed = window.confirm('Are you sure you want to delete this Progress?');
        if (!confirmed) return;

        try {
            const res = await deletereminder(id);
            alert(res.data.message);
            window.location.href='/All-Reminder'

        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete workout');
            console.error(error);
        }
    };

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
                                        <h2> Reminder Details Page</h2>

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


                        <div className="row justify-content-center" >


                            <div className="col-lg-8">
                                <div className="form-tittle">
                                    <div className="row">
                                        <div className="col-lg-12 col-md-10 col-sm-10 ">
                                            <div className="section-tittle " style={{ marginLeft: '30px' }}>
                                                <span className='' style={{ fontSize: '40px', fontWeight: 'bold', }}>Your Reminder</span>
                                                <h2 >Free to updated Your Reminder!</h2>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="page-content page-container" id="page-content" >
                                    <div className="padding">
                                        <div className="row container d-flex flex-column align-items-center"> {/* stacked layout */}
                                            <div className="col-xl-12 col-md-12">
                                                <div className="card user-card-full">
                                                    <div className="row m-0 p-4 d-flex flex-column align-items-center"> {/* center content vertically */}

                                                        {/* IMAGE ON TOP */}


                                                        {/* PROFILE DETAILS BELOW */}
                                                        <div className="col-sm-12">
                                                            <div className="card-block">


                                                                <div className="row justify-content-around mt-5">
                                                                                                              <div className="col-sm-5">
                                                                        <div className="media contact-info my-3">

                                                                            <div className="media-body">
                                                                                <h2 style={{ fontSize: "30px" }}> Reminder Type</h2>
                                                                                <p style={{ fontSize: "23px", fontWeight: 'bold', textTransform: 'uppercase' }}>{Reminder ? Reminder.type : ''} </p>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                       <div className="col-sm-5">
                                                                        <div className="media contact-info my-3">

                                                                            <div className="media-body">
                                                                                <h2 style={{ fontSize: "30px", }}>Reminder Date</h2>
                                                                                <p style={{ fontSize: "23px", fontWeight: 'bold', textTransform: 'uppercase' }}> {Reminder?.date ? new Date(Reminder.date).toISOString().split('T')[0] : 'N/A'}
                                                                                </p>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="row justify-content-around">
                                                                    <div className="col-sm-5">
                                                                        <div className="media contact-info my-3">

                                                                            <div className="media-body">
                                                                                <h2 style={{ fontSize: "30px" }}> Reminder Repaet</h2>
                                                                                <p style={{ fontSize: "23px", fontWeight: 'bold', textTransform: 'uppercase' }}>{Reminder ? Reminder.repeat : ''} </p>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    
                                                                    <div className="col-sm-5">
                                                                        <div className="media contact-info my-3">

                                                                            <div className="media-body">
                                                                                <h2 style={{ fontSize: "30px" }}> Reminder Status</h2>
                                                                                <p
                                                                                    style={{
                                                                                        fontSize: "23px",
                                                                                        fontWeight: 'bold',
                                                                                        textTransform: 'uppercase',
                                                                                        color: Reminder?.isActive ? 'green' : 'red'
                                                                                    }}
                                                                                >
                                                                                    {Reminder ? (Reminder.isActive ? 'Active' : 'Completed') : ''}
                                                                                </p>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="row justify-content-around">
                                                                    <div className="col-sm-11">
                                                                        <div className="media contact-info my-3">

                                                                            <div className="media-body">
                                                                                <h2 style={{ fontSize: "30px", }}> Reminder Time</h2>
                                                                                <p style={{ fontSize: "23px", fontWeight: 'bold', textTransform: 'uppercase' }}>{Reminder ? Reminder.time : ''} </p>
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
                                                                        onClick={() => navigate(`/Edit-Reminder/${Reminder._id}`)}
                                                                    >
                                                                        Edit Reminder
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
                                                                        onClick={() => handleDelete(Reminder._id)}
                                                                    >
                                                                        Delete Reminder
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

export default ReminderDetails

