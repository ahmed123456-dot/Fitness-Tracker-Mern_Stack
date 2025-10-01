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
import { deleteprogress, getprogress, getprogressbyid } from '../../api/progress.js';


const Progress = () => {
    const [user, setUser] = useState(null);
    const [Progress, setProgress] = useState(null);
      const { id } = useParams(); // get ID from URL
    const navigate = useNavigate();
    const getProgress = async () => {
        try {
            const resp = await getprogressbyid(id);
            console.log(resp.data);
            setProgress(resp.data);
        } catch (error) {
            console.log('Error fetching Progress:', error);
        }
    };

    useEffect(() => {
        getProgress()
        getProfile()
            .then((res) => setUser(res.data.user))
            .catch((err) => {
                console.error(err);
            });
    }, []);


    if (!Progress) {
        return <p className="text-center mt-5 text-muted">Loading profile...</p>;
    }
     const handleDelete = async (id) => {
             const confirmed = window.confirm('Are you sure you want to delete this Progress?');
             if (!confirmed) return;
     
             try {
                 const res = await deleteprogress(id);
                 alert(res.data.message);
                 window.location.href='/Dashboard'
               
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
                                        <h2> Your Progress Page</h2>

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
                                                        <div className="section-tittle "style={{marginLeft:'30px'}}>
                                                            <span className='' style={{ fontSize: '40px', fontWeight: 'bold', }}>Your Progress</span>
                                                            <h2 >Free to updated Your Progress!</h2>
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

                                                                            <div
                                                                                style={{
                                                                                    display: 'flex',
                                                                                    justifyContent: 'center',
                                                                                    alignItems: 'center',
                                                                                    // Full screen height
                                                                                    // optional background
                                                                                }}
                                                                            >
                                                                                <img
                                                                                    src={Progress.progressImage || 'https://via.placeholder.com/150'}
                                                                                    width="200"
                                                                                    height="200"
                                                                                    className="rounded-circle"
                                                                                    style={{
                                                                                        objectFit: 'cover',
                                                                                        border: '4px solid #ccc',
                                                                                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                                                                                    }}
                                                                                    alt="User-Profile-Image"
                                                                                />
                                                                            </div>
                                                                            <div className="row justify-content-around mt-5">
                                                                                <div className="col-sm-5">
                                                                                    <div className="media contact-info my-3">

                                                                                        <div className="media-body" >
                                                                                            <h2 style={{fontSize:"30px"}}> Your Name</h2>
                                                                                            <p style={{fontSize:"23px",fontWeight:'bold',textTransform:'uppercase'}}>{user ? user.name : ''}</p>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="col-sm-5">
                                                                                    <div className="media contact-info my-3">

                                                                                        <div className="media-body">
                                                                                          <h2 style={{fontSize:"30px"}}> Your Weight</h2>
                                                                                            <p style={{fontSize:"23px",fontWeight:'bold',textTransform:'uppercase'}}>{user ? user.weight : ''} <strong style={{color:'red',fontSize:"17px"}}>W</strong></p>
                                                                                       </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>

                                                                            <div className="row justify-content-around">
                                                                                <div className="col-sm-5">
                                                                                    <div className="media contact-info my-3">

                                                                                        <div className="media-body">
                                                                                            <h2 style={{fontSize:"30px"}}> Your Height</h2>
                                                                                            <p style={{fontSize:"23px",fontWeight:'bold',textTransform:'uppercase'}}>{user ? user.height : ''} <strong style={{color:'red',fontSize:"17px"}}>H</strong></p>
                                                                                       </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="col-sm-5">
                                                                                    <div className="media contact-info my-3">

                                                                                        <div className="media-body">
                                                                                            <h2 style={{fontSize:"30px"}}> Your Goal</h2>
                                                                                            <p style={{fontSize:"23px",fontWeight:'bold',textTransform:'uppercase'}}>{Progress.goal}</p>
                                                                                       </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>

                                                                            <div className="row justify-content-around">
                                                                                <div className="col-sm-5">
                                                                                    <div className="media contact-info my-3">

                                                                                        <div className="media-body">
                                                                                            <h2 style={{fontSize:"30px",}}> Your BMI</h2>
                                                                                            <p style={{fontSize:"23px",fontWeight:'bold',textTransform:'uppercase'}}>{Progress.bmi} <strong style={{color:'red',fontSize:"17px"}}>bmi</strong></p>
                                                                                         </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="col-sm-5">
                                                                                    <div className="media contact-info my-3">

                                                                                        <div className="media-body">
                                                                                            <h2 style={{fontSize:"30px",}}> BMI Category</h2>
                                                                                            <p style={{fontSize:"23px",fontWeight:'bold',textTransform:'uppercase'}}>{Progress.bmiCategory}</p>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>

                                                                            <div className="row justify-content-around">
                                                                                <div className="col-sm-5">
                                                                                    <div className="media contact-info my-3">

                                                                                        <div className="media-body">
                                                                                             <h2 style={{fontSize:"30px"}}> Body Fat %</h2>
                                                                                            <p style={{fontSize:"23px",fontWeight:'bold',textTransform:'uppercase'}}>  {(Progress.bodyFatPercentage / Progress.weight * 100).toFixed(2)}<strong style={{color:'red',fontSize:"17px"}}>%</strong></p>
                                                                                        
                                                                                            

                                                                                         
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                   <div className="col-sm-5">
                                                                                    <div className="media contact-info my-3">

                                                                                        <div className="media-body">
                                                                                             <h2 style={{fontSize:"30px",}}> Date</h2>
                                                                                            <p style={{fontSize:"23px",fontWeight:'bold',textTransform:'uppercase'}}>{new Date(Progress.date).toLocaleDateString()}</p>
                                                                                        
                                                                                           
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
                                                                                    onClick={() => navigate(`/Edit-Progress/${Progress._id}`)}
                                                                                >
                                                                                    Edit Progress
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
                                                                                    onClick={() => handleDelete(Progress._id)}
                                                                                >
                                                                                    Delete Progress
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

export default Progress

