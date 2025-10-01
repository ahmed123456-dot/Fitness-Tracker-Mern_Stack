import React, { useEffect, useState } from 'react'
import logo from './img/logo/logo.png'
import section_bg03 from './img/gallery/section_bg03.png'
import footer from './img/logo/logo2_footer.png'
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
import single_blog_1 from './img/blog/single_blog_1.png'
import single_blog_2 from './img/blog/single_blog_2.png'
import single_blog_3 from './img/blog/single_blog_3.png'
import single_blog_4 from './img/blog/single_blog_4.png'
import single_blog_5 from './img/blog/single_blog_5.png'
import { getworkout } from '../../api/workout'
import { useNavigate } from 'react-router-dom'
import { getProfile } from '../../api/auth'
import { getnutrition } from '../../api/nutrition'
import { getprogress } from '../../api/progress'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';

import {
  PieChart, Pie, Cell, Legend
} from 'recharts';

const Dashboard_Completed = () => {

  const allCategories = ['Strength', 'Cardio', 'Flexibility', 'Balance'];
  const navigate = useNavigate();
  const [myWorkout, setWorkout] = useState([]);
  const [myNutrition, setNutrition] = useState([]);
  const [myProgress, setProgress] = useState([]);
  const [user, setUser] = useState(null);


  useEffect(() => {
    getProfile()
      .then((res) => setUser(res.data.user))
      .catch((err) => {
        console.error(err);
      });
  }, []);
  const getWorkouts = async () => {
    try {
      const resp = await getworkout();
      console.log(resp.data);
      setWorkout(resp.data);
    } catch (error) {
      console.log('Error fetching workouts:', error);
    }
  };
  const getNutrition = async () => {
    try {
      const resp = await getnutrition();
      console.log(resp.data);
      setNutrition(resp.data);
    } catch (error) {
      console.log('Error fetching Nutrition:', error);
    }
  };
  const getProgress = async () => {
    try {
      const resp = await getprogress();
      console.log(resp.data);
      setProgress(resp.data);
    } catch (error) {
      console.log('Error fetching Progress:', error);
    }
  };


  useEffect(() => {
    getWorkouts();
    getNutrition();
    getProgress();
  }, [])
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
  const categorized1 = myWorkout
    .filter(item => user && item.user === user._id && item.status === 1)
    .reduce((acc, item) => {
      const category = item.category;
      if (!acc[category]) {
        acc[category] = { active: 0, completed: 0 };
      }
      if (item.status === 0) {
        acc[category].active += 1;
      } else {
        acc[category].completed += 1;
      }
      return acc;
    }, {});


  const formattedCategoryData = allCategories.map(category => ({
    category,
    active: categorized1[category]?.active || 0,
    completed: categorized1[category]?.completed || 0,

  }));

  const totals = myWorkout
    .filter(item => user && item.user === user._id && item.status === 1)
    .reduce(
      (acc, item) => {
        const reps = item.reps || 0;
        const sets = item.sets || 0;
        const weight = item.weight || 0;

        acc.reps += reps;
        acc.sets += sets;

        // Calculate calories: sets * reps * weight * 0.1
        const calculatedCalories = sets * reps * weight * 0.1;
        acc.calories += calculatedCalories;

        return acc;
      },
      { reps: 0, sets: 0, calories: 0 }
    );

  const pieChartData = [
    { name: 'Reps', value: totals.reps },
    { name: 'Sets', value: totals.sets },
    { name: 'Calories', value: Math.round(totals.calories) }
  ];




  return (
    <>
      {/*? Preloader Start */}

      {/* Preloader Start */}

      <main>
        {/*? Hero Start */}
        <div className="slider-area2">
          <div className="slider-height2 d-flex align-items-center">
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="hero-cap hero-cap2 pt-70 text-center">
                    <h2>Dashboard</h2>
                     <p style={{ color: 'lightgray' }}>
                       <a href="/Dashboard">Active</a> /
                       <strong><a href="/Dashboard-Completed">Completed</a> </strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}
        {/*? Blog Area Start*/}
        <section className="blog_area section-padding">
          <div className="container ">

            <div className="row ">

              <div className="col-lg-12 mb-5 mb-lg-0 me-4">
                <div className="mt-5">
                  <div className="section-tittle ">
                    <span>Workout Stats</span>
                    <h2>Completed  Workouts by Category</h2>
                  </div>
                  <div className="row mt-5">
                    <div className="col-lg-6 col-md-8 col-sm-12">
                    <div style={{ width: '100%', height: 350 }}>
                      <ResponsiveContainer>
                        <BarChart data={formattedCategoryData} barCategoryGap="20%">
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="category" />
                          <YAxis allowDecimals={false} />
                          <Tooltip />
                          <Bar dataKey="active" fill="#82ca9d" name="Active" />
                          <Bar dataKey="completed" fill="#8884d8" name="Completed" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-8 col-sm-12">
                    <div style={{ width: '100%', height: 350 }}>
                      <ResponsiveContainer>
                        <PieChart>
                          <Pie
                            data={pieChartData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            label
                          >
                            {pieChartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

              </div>





              <div className="blog_left_sidebar  " style={{ marginTop: '15%' }}>
                <div className="form-tittle ">
                  <div className="row ">
                    <div className="col-lg-11 col-md-10 col-sm-10">
                      <div className="section-tittle">
                        <span>Your Completed Workouts</span>
                        <h2>Completed Workouts Details!</h2>
                      </div>
                    </div>
                  </div>
                </div>

                {
                  myWorkout &&
                    myWorkout.filter(item => user && item.user === user._id && item.status === 1).length > 0 ? (
                    myWorkout
                      .filter(item => user && item.user === user._id && item.status === 1)
                      .slice(0, 2)
                      .reduce((rows, item, index) => {
                        if (index % 2 === 0) rows.push([item]);
                        else rows[rows.length - 1].push(item);
                        return rows;
                      }, [])
                      .map((pair, rowIndex) => (
                        <div className="row" style={{ marginTop: '15%' }} key={rowIndex}>
                          {pair.map((item) => (
                            <div className="col-lg-6" key={item._id}>
                              <article className="blog_item">
                                <div className="blog_item_img">
                                  <a href="#" className="blog_item_date">
                                    <h3>{new Date(item.date).getDate()}</h3>
                                    <p>{new Date(item.date).toLocaleString('default', { month: 'short' })}</p>
                                  </a>
                                </div>
                                <div className="blog_details">
                                  <div className="d-flex justify-content-between align-items-center">
                                    <h2 className="mb-0" style={{ color: "#2d2d2d" }}>
                                      {item.name}
                                    </h2>
                                    <span className={`badge ${item.status === 0 ? 'text-warning' : 'text-danger'}`} style={{ fontSize: '15px', fontWeight: 'bold' }}>
                                      {item.status === 0 ? 'Active' : 'COMPLETED'}
                                    </span>
                                  </div>
                                  <p><strong>Category:</strong> {item.category}</p>
                                  <ul className="blog-info-link">
                                    <li>
                                      <a href="#">
                                        <i className="fa fa-calendar" /> {new Date(item.date).toISOString().split('T')[0]}
                                      </a>
                                    </li>
                                    <li>
                                      <a onClick={() => navigate(`/Workout-Details/${item._id}`)} style={{ cursor: 'pointer' }}>
                                        <i className="fa fa-plus" /> Details
                                      </a>
                                    </li>
                                  </ul>
                                </div>
                              </article>
                            </div>
                          ))}
                        </div>
                      ))
                  ) : (
                    // ELSE IF NO DATA FOUND
                    <div className="text-start" >
                      <h3>No Completed workouts found.</h3>
                      <p>You haven’t complete any workout yet. Start your fitness journey now!</p>
                    </div>
                  )
                }
                <a href="/All-Workouts" className='nav nav-link' style={{ color: 'black', justifyContent: 'center', display: 'flex', fontSize: '20px', fontWeight: 'bold', textTransform: 'uppercase' }}>All Workouts..!</a>




                <div className="form-tittle " style={{ marginTop: '15%' }}>
                  <div className="row ">
                    <div className="col-lg-11 col-md-10 col-sm-10">
                      <div className="section-tittle">
                        <span>Your Completed Nutrition</span>
                        <h2>Completed Nutritions Details!</h2>
                      </div>
                    </div>
                  </div>
                </div>

                {myNutrition &&
                  myNutrition.filter(item => user && item.user === user._id && item.status === 1).length > 0 ? (
                  myNutrition
                    .filter(item => user && item.user === user._id && item.status === 1)
                    .slice(0, 2)
                    .reduce((rows, item, index) => {
                      if (index % 2 === 0) rows.push([item]);
                      else rows[rows.length - 1].push(item);
                      return rows;
                    }, [])
                    .map((pair, rowIndex) => (
                      <div className="row" style={{ marginTop: '15%' }} key={rowIndex}>
                        {pair.map((item) => (
                          <div className="col-lg-6" key={item._id}>
                            <article className="blog_item">
                              <div className="blog_item_img">
                                <a href="#" className="blog_item_date">
                                  <h3>{new Date(item.date).getDate()}</h3>
                                  <p>{new Date(item.date).toLocaleString('default', { month: 'short' })}</p>
                                </a>
                              </div>
                              <div className="blog_details">
                                <div className="d-flex justify-content-between align-items-center">
                                  <h2 className="mb-0" style={{ color: "#2d2d2d" }}>
                                    Meat Type : {item.mealType}
                                  </h2>
                                  <span
                                    className={`badge ${item.status === 0 ? 'text-warning' : 'text-danger'
                                      }`}
                                    style={{ fontSize: '15px', fontWeight: 'bold' }}
                                  >
                                    {item.status === 0 ? 'Active' : 'COMPLETED'}
                                  </span>
                                </div>
                                <p><strong>Food Item :</strong> {item.foodItems}</p>

                                <ul className="blog-info-link">
                                  <li>
                                    <a href="#">
                                      <i className="fa fa-calendar" /> {new Date(item.date).toISOString().split('T')[0]}
                                    </a>
                                  </li>
                                  <li>
                                    <a onClick={() => navigate(`/Nutrition-Details/${item._id}`)} style={{ cursor: 'pointer' }}>
                                      <i className="fa fa-plus" /> Details
                                    </a>
                                  </li>
                                </ul>
                              </div>
                            </article>
                          </div>
                        ))}
                      </div>
                    ))
                ) : (
                  // ELSE CASE WHEN NO DATA
                  <div className="text-start" >
                    <h2>No Complete nutrition records found.</h2>
                    <p>Start adding & completed your meals to track your nutrition goals.</p>
                  </div>
                )
                }
                <a href="/All-Nutrition" className='nav nav-link' style={{ color: 'black', justifyContent: 'center', display: 'flex', fontSize: '20px', fontWeight: 'bold', textTransform: 'uppercase' }}>All Nutrition..!</a>


                <div className="form-tittle " style={{ marginTop: '15%' }}>
                  <div className="row ">
                    <div className="col-lg-11 col-md-10 col-sm-10">
                      <div className="section-tittle">
                        <span>Your Progress Report</span>
                        <h2>You Are Create The Report!</h2>
                      </div>
                    </div>
                  </div>
                </div>

                {
                  myProgress &&
                    myProgress.filter(item => user && item.user === user._id).length > 0 ? (
                    myProgress
                      .filter(item => user && item.user === user._id)
                      .slice(0, 4)
                      .reduce((rows, item, index) => {
                        if (index % 2 === 0) rows.push([item]);
                        else rows[rows.length - 1].push(item);
                        return rows;
                      }, [])
                      .map((pair, rowIndex) => (
                        <div className="row" style={{ marginTop: '15%' }} key={rowIndex}>
                          {pair.map((item) => (
                            <div className="col-lg-12" key={item._id}>
                              <article className="blog_item">
                                <div className="blog_item_img">
                                  <a href="#" className="blog_item_date">
                                    <h3>{new Date(item.date).getDate()}</h3>
                                    <p>{new Date(item.date).toLocaleString('default', { month: 'short' })}</p>
                                  </a>
                                </div>
                                <div className="blog_details">
                                  <div className="d-flex justify-content-between align-items-center">
                                    <h2 className="mb-0" style={{ color: "#2d2d2d" }}>
                                      BMI Category : {item.bmiCategory}
                                    </h2>
                                    <span style={{ fontSize: '20px', fontWeight: 'bold' }}>
                                      BMI : {item.bmi} <span className='text-danger fw-bold'>bmi</span>
                                    </span>
                                  </div>
                                  <p style={{ fontSize: '20px' }}><strong>Goal:</strong> {item.goal}</p>
                                  <ul className="blog-info-link">
                                    <li>
                                      <a href="#">
                                        <i className="fa fa-calendar" /> {new Date(item.date).toISOString().split('T')[0]}
                                      </a>
                                    </li>
                                    <li>

                                    </li>
                                  </ul>
                                </div>
                              </article>
                              <a onClick={() => navigate(`/Progress/${item._id}`)} className='nav nav-link' style={{ color: 'black', justifyContent: 'center', display: 'flex', fontSize: '20px', fontWeight: 'bold', textTransform: 'uppercase' }}>View Report..!</a>

                            </div>

                          ))}

                        </div>

                      ))
                  ) : (
                    // ELSE IF NO DATA FOUND
                   <div className="text-start" >
                      <h3>No Progress found.</h3>
                      <p>You haven’t Create any Progrees yet. Start your fitness journey now!</p>
                    </div>
                  )
                }







                <nav className="blog-pagination justify-content-center d-flex">
                  <ul className="pagination">
                    <li className="page-item">
                      <a href="#" className="page-link" aria-label="Previous">
                        <i className="ti-angle-left" />
                      </a>
                    </li>
                    <li className="page-item">
                      <a href="#" className="page-link">
                        1
                      </a>
                    </li>
                    <li className="page-item active">
                      <a href="#" className="page-link">
                        2
                      </a>
                    </li>
                    <li className="page-item">
                      <a href="#" className="page-link" aria-label="Next">
                        <i className="ti-angle-right" />
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* Blog Area End */}
    </main >

    </>

  )
}

export default Dashboard_Completed
