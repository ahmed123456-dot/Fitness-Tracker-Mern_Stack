import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { deleteworkout, getworkoutbyid } from '../../api/workout';
import logo from './img/logo/logo.png'
import about from './img/gallery/about.png'

import about2 from './img/gallery/about2.png'
import qutaion from './img/gallery/qutaion.png'
import gallery1 from './img/gallery/gallery1.png'
import gallery2 from './img/gallery/gallery2.png'
import gallery3 from './img/gallery/gallery3.png'
import gallery4 from './img/gallery/gallery4.png'
import gallery5 from './img/gallery/gallery5.png'
import team1 from './img/gallery/team1.png'
import team2 from './img/gallery/team2.png'
import taem3 from './img/gallery/team3.png'
import section_bg02 from './img//gallery/section_bg02.png'
import contact_from from './img/gallery/contact_form.png'

import section_bg03 from './img/gallery/section_bg03.png'
import footer from './img/logo/logo2_footer.png'
import './css/report.css'
import { deletenutrition, getnutritionbyid } from '../../api/nutrition';


const NutritionDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // get ID from URL
  const [nutrition, setNutrition] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNutrition = async () => {
      try {
        const response = await getnutritionbyid(id); // ✅ use clean id
        setNutrition(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch workout');
      }
    };

    fetchNutrition();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm('Are you sure you want to delete this workout?');
    if (!confirmed) return;

    try {
      const res = await deletenutrition(nutrition._id);
      alert(res.data.message);
      window.location.href = '/All-Nutrition';
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete workout');
      console.error(error);
    }
  };


  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!nutrition) return <div>Loading...</div>;

  return (
    // <div className="container mt-5">
    //   <h2>Workout Details</h2>
    //   <hr />
    //   <p><strong>Name:</strong> {workout.name}</p>
    //   <p><strong>Category:</strong> {workout.category}</p>
    //   <p><strong>Sets:</strong> {workout.sets}</p>
    //   <p><strong>Reps:</strong> {workout.reps}</p>
    //   <p><strong>Weight:</strong> {workout.weight} kg</p>
    //   <p><strong>Notes:</strong> {workout.notes}</p>
    //   <p><strong>Date:</strong> {new Date(workout.date).toLocaleString()}</p>
    // </div>
    <>

      <main>
        {/*? Hero Start */}
        <div className="slider-area2">
          <div className="slider-height2 d-flex align-items-center">
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="hero-cap hero-cap2 text-center pt-70">
                    <h2>Nutrition Details</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}
        {/*? About Area Start */}
        <section className="about-area section-padding30">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5 col-md-12">
                {/* about-img */}
                <div className="about-img ">
                  <img src={gallery2} style={{ height: '700px', width: '500px' }} alt="" />
                </div>
              </div>
              <div className="col-lg-7 col-md-12">
                <div className="about-caption">
                  {/* Section Tittle */}
                  <div className="section-tittle section-tittle3 mb-35">
                    <span>Details oUR Nutrition</span>
                    <h2 style={{ color: 'darkgrey', fontSize: '30px' }}>
                      Meat Type :
                    </h2>
                    <h2>
                      {nutrition.mealType}
                    </h2>
                    <h2 className='mt-5' style={{ color: 'darkgrey', fontSize: '35px' }}>
                      Food Item
                    </h2>
                    <h2>
                      {nutrition.foodItems}
                    </h2>
                    <div className='row mt-5'>
                      <div className="col-lg-4 col-md-8 col-sm-12">
                        <h2 style={{ color: 'darkgrey', fontSize: '30px' }}>Calories : </h2>
                        <h2 style={{ fontSize: '30px' }}>

                          {nutrition.calories} <strong style={{ color: 'red', fontSize: '20px' }}>Kcal</strong>
                        </h2>
                      </div>
                      <div className="col-lg-4 col-md-8 col-sm-12">
                        <h2 style={{ color: 'darkgrey', fontSize: '30px' }}>Protein : </h2>
                        <h2 style={{ fontSize: '30px' }}>

                          {nutrition.macros.protein} <strong style={{ color: 'red', fontSize: '20px' }}>g</strong>
                        </h2>
                      </div>
                    </div>
                    <div className='row mt-5'>
                      <div className="col-lg-4 col-md-8 col-sm-12">
                        <h2 style={{ color: 'darkgrey', fontSize: '30px' }}>Carbs : </h2>
                        <h2 style={{ fontSize: '30px' }}>

                          {nutrition.macros.carbs} <strong style={{ color: 'red', fontSize: '20px' }}>g</strong>
                        </h2>
                      </div>
                      <div className="col-lg-4 col-md-8 col-sm-12">
                        <h2 style={{ color: 'darkgrey', fontSize: '30px' }}>Fats : </h2>
                        <h2 style={{ fontSize: '30px' }}>

                          {nutrition.macros.fats} <strong style={{ color: 'red', fontSize: '20px' }}>g</strong>
                        </h2>
                      </div>
                    </div>

                  </div>

                  <ul className="blog-info-link">
                    <li>
                      <a href="#">
                        <strong style={{ color: 'darkgrey', }}>Start Date : </strong> {new Date(nutrition ? nutrition.date : '').toISOString().split('T')[0]}
                      </a>
                    </li>
                    <li>
                      <a>
                        <strong style={{ color: 'darkgrey', }}>End Date : </strong> {new Date(nutrition ? nutrition.endDate : 'invalid').toISOString().split('T')[0]}

                      </a>
                    </li>
                  </ul>
                  <div className="media contact-info mt-5">
                    {
                      nutrition.status === 0 ? (
                        <button
                          className="mr-2"
                           onClick={() => navigate(`/Edit-Nutrition/${nutrition._id}`)}
                          style={{
                            width: '30%',
                            backgroundColor: 'darkgreen',
                            color: 'white',
                            padding: '15px',
                            borderRadius: '5px',
                            border: 'none',
                            fontSize: '16px'
                          }}
                        >
                          Edit Details
                        </button>
                      ) : (
                        <button
                          className="mr-2"
                          onClick={() => navigate(`/Nutrition-Report/${nutrition._id}`)}
                          style={{
                            width: '30%',
                            backgroundColor: 'darkgreen',
                            color: 'white',
                            padding: '15px',
                            borderRadius: '5px',
                            border: 'none',
                            fontSize: '16px'
                          }}
                        >
                          Generate Reports
                        </button>
                      )
                    }
                  
                    <button
                      className="mr-2"
                      style={{
                        width: '30%',
                        backgroundColor: 'crimson',
                        color: 'white',
                        padding: '15px',
                        borderRadius: '5px',
                        border: 'none',
                        fontSize: '16px'
                      }}
                      onClick={handleDelete}
                    >
                      Delete Workout
                    </button>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Want To work End */}
      </main>

    </>
  );
};

export default NutritionDetails;
