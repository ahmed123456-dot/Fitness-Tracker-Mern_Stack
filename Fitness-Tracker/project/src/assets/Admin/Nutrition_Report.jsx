import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { getnutritionbyid } from '../../api/nutrition';
import { getProfile } from '../../api/auth';

const NutritionReport = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [nutrition, setNutrition] = useState(null);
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

    const fetchNutrition = async () => {
      try {
        const response = await getnutritionbyid(id);
        setNutrition(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch nutrition data');
      }
    };

    setReportDate(new Date().toLocaleDateString());
    fetchNutrition();
  }, [id]);

  const handlePrint = () => {
    const printContents = reportRef.current.innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload();
  };

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!nutrition) return <div>Loading...</div>;

  return (
    <>
      <main>
        <div className="slider-area2">
          <div className="slider-height2 d-flex align-items-center">
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="hero-cap hero-cap2 text-center pt-70">
                    <h2>Nutrition Report</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container report-print mt-5">
          <div className="form-tittle">
            <div className="row">
              <div className="col-lg-12 col-md-10 col-sm-10 ">
                <div className="section-tittle" style={{ marginLeft: '30px' }}>
                  <span style={{ fontSize: '30px' }}>Your Nutrition Report</span>
                  <h2>Download Your Diet Summary</h2>
                </div>
              </div>
            </div>
          </div>

          <div className="report-card bg-white rounded-4 shadow p-4 mt-5 mb-5" ref={reportRef}>
            <div className="text-center border-bottom pb-2 mb-4">
              <h2 style={{ fontSize: '50px', fontWeight: 'bold', textTransform: 'uppercase' }}>Nutrition Report</h2>
              <p className="text-muted">Generated on: {reportDate}</p>
            </div>

            {/* User Info */}
            <div className="mb-4">
              <h1 className="text-danger text-uppercase">User Information</h1>
              <ul className="list-group">
                <li className="list-group-item" style={{ fontSize: '15px' }}>
                  Name: <strong>{user?.name}</strong>
                </li>
                <li className="list-group-item" style={{ fontSize: '15px' }}>
                  Email: <strong>{user?.email}</strong>
                </li>
                <li className="list-group-item" style={{ fontSize: '15px' }}>
                  Member Since: <strong>{new Date(user?.createdAt).toLocaleDateString()}</strong>
                </li>
              </ul>
            </div>

            {/* Nutrition Details */}
            <div className="mb-4">
              <h1 className="text-danger text-uppercase">Nutrition Details</h1>
              <table className="table table-bordered">
                <tbody style={{ fontSize: '15px' }}>
                  <tr>
                    <th>Meal Type</th>
                    <td>{nutrition.mealType}</td>
                  </tr>
                  <tr>
                    <th>Food Items</th>
                    <td>
                      <ul>
                        {nutrition.foodItems.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                  <tr>
                    <th>Total Calories</th>
                    <td>{nutrition.calories} kcal</td>
                  </tr>
                  <tr>
                    <th>Macros</th>
                    <td>
                      {nutrition.macros?.protein}g Protein /
                      {nutrition.macros?.carbs}g Carbs /
                      {nutrition.macros?.fats}g Fats
                    </td>
                  </tr>
                  <tr>
                    <th>Start Date</th>
                    <td>{new Date(nutrition.date).toLocaleDateString()}</td>
                  </tr>
                  <tr>
                    <th>End Date</th>
                    <td>
                      {nutrition.endDate ? new Date(nutrition.endDate).toLocaleDateString() : 'N/A'}
                    </td>
                  </tr>
                  <tr>
                    <th>Status</th>
                    <td>
                      {nutrition.status === 1 ? (
                        <span style={{fontSize:'15px',textTransform:'uppercase'}} className="badge text-danger fw-bold">Completed</span>
                      ) : (
                        <span className="badge bg-warning text-dark">Pending</span>
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Summary */}
            <div className="row text-center">
              <div className="col-md-4">
                <h2>Calories</h2>
                <p className="fs-4 fw-bold text-danger">{nutrition.calories} kcal</p>
              </div>
              <div className="col-md-4">
                <h2>Protein</h2>
                <p className="fs-4 fw-bold text-danger">{nutrition.macros?.protein}g</p>
              </div>
              <div className="col-md-4">
                <h2>Carbs</h2>
                <p className="fs-4 fw-bold text-danger">{nutrition.macros?.carbs}g</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-5" style={{ justifyContent: 'center', display: 'flex' }}>
          <button
            style={{
              width: '200px',
              backgroundColor: 'crimson',
              color: 'white',
              padding: '15px',
              borderRadius: '5px',
              border: 'none',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
            onClick={handlePrint}
          >
            Print Report
          </button>
        </div>
      </main>
    </>
  );
};

export default NutritionReport;
