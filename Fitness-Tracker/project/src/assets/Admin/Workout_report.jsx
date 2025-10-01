import React, { useEffect, useRef, useState } from 'react';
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
import { getProfile } from '../../api/auth';


const WorkoutReport = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // get ID from URL
  const [workout, setWorkout] = useState(null);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const [reportDate, setReportDate] = useState('');
  const reportRef = useRef();

  useEffect(() => {
    getProfile()
      .then((res) => setUser(res.data.user))
      .catch((err) => {
        console.error(err);
      });
    const fetchWorkout = async () => {

      try {
        const response = await getworkoutbyid(id); // ✅ use clean id
        setWorkout(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch workout');
      }
    };
    const currentDate = new Date().toLocaleDateString();
    setReportDate(currentDate);

    fetchWorkout();
  }, [id]);


  const getBenefit = (category) => {
    switch (category) {
      case 'Strength': return 'Improves muscle mass and metabolism';
      case 'Cardio': return 'Boosts heart health and endurance';
      case 'Flexibility': return 'Enhances mobility and posture';
      case 'Balance': return 'Reduces injury risk and stabilizes core';
      default: return '';
    }
  };


  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!workout) return <div>Loading...</div>;
  const invoiceData = {
    invoiceNumber: 'INV-2030-07',
    date: 'July 20, 2030',
    dueDate: 'July 27, 2030',
    company: {
      name: 'RetailBuy Inc.',
      address: '123 Market Street, Suite 400, San Francisco, CA 94105',
      email: 'contact@retailbuy.com',
    },
    client: {
      name: 'Acme Corp.',
      address: '789 Innovation Way, Palo Alto, CA 94301',
      email: 'billing@acmecorp.com',
    },
    items: [
      { description: 'Marketing Consultation', quantity: 2, rate: 300 },
      { description: 'Website Redesign', quantity: 1, rate: 1200 },
      { description: 'SEO Optimization', quantity: 1, rate: 500 },
    ],
  };
  // ADD THIS FUNCTION ABOVE return()
  const generateNotes = (category) => {
    switch (category) {
      case 'Strength':
        return [
          "Focused on progressive overload to build muscle mass.",
          "Maintained proper form during heavy lifts.",
          "Included compound movements like squats and deadlifts."
        ];
      case 'Cardio':
        return [
          "Performed steady-state cardio for endurance.",
          "Monitored heart rate throughout the session.",
          "Included warm-up and cooldown stretches."
        ];
      case 'Flexibility':
        return [
          "Stretched hamstrings, hips, and shoulders.",
          "Held each stretch for 30–60 seconds.",
          "Improved range of motion with consistent posture."
        ];
      case 'Balance':
        return [
          "Focused on core stabilization exercises.",
          "Used single-leg drills to improve balance.",
          "Enhanced mind-muscle connection."
        ];
      default:
        return ["General workout performed. Focused on consistency and form."];
    }
  };


  const handlePrint = () => {
    const printContents = reportRef.current.innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload(); // optional: refresh to restore event listeners
  };



  const total = invoiceData.items.reduce((sum, item) => sum + item.quantity * item.rate, 0);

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
                    <h2>Workout Reports</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}
        {/*? About Area Start */}
        <div className="container report-print mt-5">
          {/* Print Button */}
          <div className="form-tittle">
            <div className="row">
              <div className="col-lg-12 col-md-10 col-sm-10 ">
                <div className="section-tittle " style={{ marginLeft: '30px' }}>
                  <span className='' style={{ fontSize: '30px' }}>Your Workout Reports</span>

                  <h2 >Download Your Workout Summary </h2>
                </div>
              </div>
            </div>
          </div>

          <div className="report-card bg-white rounded-4 shadow p-4 mt-5 mb-5" ref={reportRef} >
            {/* Report Title */}
            <div className="text-center border-bottom pb-2 mb-4">
              <h2 style={{ fontSize: '50px', fontWeight: 'bold', textTransform: 'uppercase' }}>Workout Report</h2>
              <p className="text-muted">Generated on: {reportDate}</p>
            </div>

            {/* User Info */}
            <div className="mb-4">
              <h1 className='text-danger' style={{ textTransform: 'uppercase' }}>User Information</h1>
              <ul className="list-group">
                <li className="list-group-item" style={{ fontSize: '15px' }}>Name: <strong>{user ? user.name : ''}</strong></li>
                <li className="list-group-item" style={{ fontSize: '15px' }}>Email: <strong>{user ? user.email : ''}</strong></li>
                <li className="list-group-item" style={{ fontSize: '15px' }}>Member Since: <strong>{new Date(user ? user.createdAt : '').toLocaleDateString()}</strong></li>
              </ul>
            </div>

            {/* Workout Details */}
            <div className="mb-4">
              <h1 className='text-danger' style={{ textTransform: 'uppercase' }}>Workout Details</h1>
              <table className="table table-bordered">
                <tbody style={{ fontSize: '15px' }}>
                  <tr>
                    <th>Name</th>
                    <td>{workout.name}</td>
                  </tr>
                  <tr>
                    <th>Category</th>
                    <td>{workout.category} <small className="text-muted">({getBenefit(workout.category)})</small></td>
                  </tr>
                  <tr>
                    <th>Sets × Reps</th>
                    <td>{workout.sets} × {workout.reps}</td>
                  </tr>
                  <tr>
                    <th>Weight</th>
                    <td>{workout.weight} kg</td>
                  </tr>
                  <tr>
                    <th>Notes</th>
                    <td>
                      {generateNotes(workout.category).map((note, index) => (
                        <li key={index} className="list-group-item">
                          📝 {note}
                        </li>
                      ))}
                    </td>

                  </tr>
                  <tr>
                    <th>Start Date</th>
                    <td>{workout.date ? new Date(workout.date).toLocaleDateString() : 'N/A'}</td>
                  </tr>
                  <tr>
                    <th>End Date</th>
                    <td>{workout.endDate ? new Date(workout.endDate).toLocaleDateString() : 'N/A'}</td>
                  </tr>
                  <tr>
                    <th>Status</th>
                    <td>
                      {workout.status === 1
                        ? <span style={{fontSize:'15px',textTransform:'uppercase'}} className="badge text-danger fw-bold">Completed</span>
                        : <span className="badge text-warning text-dark">Pending</span>}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Summary Stats */}
            <div>
              <div className="row text-center">
                <div className="col-md-4">
                  <h2>Estimated Duration</h2>
                  <p style={{ fontSize: '15px' }} className="fs-4 fw-bold text-danger">{workout.sets * workout.reps * 0.5} min</p>
                </div>
                <div className="col-md-4">
                  <h2>Estimated Calories</h2>
                  <p style={{ fontSize: '15px' }} className="fs-4 fw-bold text-danger">{(workout.sets * workout.reps * workout.weight * 0.1).toFixed(0)} kcal</p>
                </div>
                <div className="col-md-4">
                  <h2>Fitness Benefit</h2>
                  <p style={{ fontSize: '15px' }} className="fs-4 fw-bold text-danger">{getBenefit(workout.category)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mb-5" style={{ justifyContent: 'center', display: 'flex' }}>

          <button className="mr-2"
            style={{
              width: '200px',
              backgroundColor: 'crimson',
              color: 'white',
              padding: '15px',
              borderRadius: '5px',
              border: 'none',
              fontSize: '16px',
              fontWeight: 'bold'
            }} onClick={handlePrint}>
            Print  Report
          </button>
        </div>

        {/* Want To work End */}
      </main>

    </>
  );
};

export default WorkoutReport;
