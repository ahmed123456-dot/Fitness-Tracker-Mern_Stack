import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile } from '../../api/auth';
import { getnutrition } from '../../api/nutrition';

const Allnutrition = () => {
  const navigate = useNavigate();
  const [myNutrition, setNutrition] = useState([]);
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredResults, setFilteredResults] = useState([]);
  const nutritionPerPage = 6;
  const [selectedMealType, setSelectedMealType] = useState('All Meal Types');
  const [selectedFoodItem, setSelectedFoodItem] = useState('All Food Items');

  const mealTypeCategories = ['All Meal Types', 'Breakfast', 'Lunch', 'Dinner', 'Snack'];


  const foodItemCategories = ['All Food Items', ...new Set(
    myNutrition
      .filter(item => item.user === (user ? user._id : ''))
      .flatMap(item => Array.isArray(item.foodItems) ? item.foodItems : [item.foodItems])
  )];

  useEffect(() => {
    getProfile()
      .then((res) => setUser(res.data.user))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    const getNutrition = async () => {
      try {
        const resp = await getnutrition();
        setNutrition(resp.data);
      } catch (error) {
        console.log('Error fetching nutrition:', error);
      }
    };
    getNutrition();
  }, []);

  const handleSearch = () => {
    const query = searchQuery.toLowerCase();

    const filtered = myNutrition.filter((item) => {
      const isUserMatch = item.user === (user ? user._id : '');

      const foodText = Array.isArray(item.foodItems)
        ? item.foodItems.join(', ').toLowerCase()
        : item.foodItems?.toLowerCase() || '';

      const mealtype = Array.isArray(item.mealType)
        ? item.mealType.join(', ').toLowerCase()
        : item.mealType?.toLowerCase() || '';

      const isFoodMatch = foodText.includes(query);
      const isMealtypeMatch = mealtype.includes(query);

      // return true if user matches AND either food or mealType matches
      return isUserMatch && (isFoodMatch || isMealtypeMatch);
    });

    setFilteredResults(filtered);
    setCurrentPage(1);
  };


  const filteredNutritions = myNutrition.filter((item) => {
    const isUserMatch = item.user === (user ? user._id : '');

    const matchesSearch = searchQuery
      ? (
        (Array.isArray(item.foodItems)
          ? item.foodItems.join(', ').toLowerCase()
          : item.foodItems?.toLowerCase() || ''
        ).includes(searchQuery.toLowerCase()) ||
        (Array.isArray(item.mealType)
          ? item.mealType.join(', ').toLowerCase()
          : item.mealType?.toLowerCase() || ''
        ).includes(searchQuery.toLowerCase())
      )
      : true;

    const matchesMealType =
      selectedMealType === 'All Meal Types' || item.mealType === selectedMealType;

    const matchesFoodItem =
      selectedFoodItem === 'All Food Items' ||
      (Array.isArray(item.foodItems)
        ? item.foodItems.includes(selectedFoodItem)
        : item.foodItems === selectedFoodItem);

    return isUserMatch && matchesSearch && matchesMealType && matchesFoodItem;
  });

  const paginatedNutritions = filteredNutritions.slice(
    (currentPage - 1) * nutritionPerPage,
    currentPage * nutritionPerPage
  );
  const workoutRows = paginatedNutritions.reduce((rows, item, index) => {
    if (index % 2 === 0) rows.push([item]);
    else rows[rows.length - 1].push(item);
    return rows;
  }, []);

  return (
    <>
      <main>
        <div className="slider-area2">
          <div className="slider-height2 d-flex align-items-center">
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="hero-cap hero-cap2 pt-70 text-center">
                    <h2>All-Nutritions</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="blog_area single-post-area section-padding">
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div className="blog_left_sidebar">
                  <div className="form-tittle">
                    <div className="row">
                      <div className="col-lg-11 col-md-10 col-sm-10">
                        <div className="section-tittle">
                          <span>Your All Nutritions</span>
                          <h2>Complete & Active Nutritions Details!</h2>
                        </div>
                      </div>
                    </div>
                  </div>

                  {workoutRows.length === 0 || workoutRows.every(row => row.length === 0) ? (
                    <div className="text-center mt-5">
                      <h3 className="text-muted">No nutrition found</h3>
                    </div>
                  ) : (
                    workoutRows.map((pair, rowIndex) => (
                      <div className="row" style={{ marginTop: '15%' }} key={rowIndex}>
                        {pair.map((item) => (
                          <div className="col-lg-5 me-4 my-4" key={item._id}>
                            <article className="blog_item">
                              <div className="blog_item_img">
                                <a href="#" className="blog_item_date">
                                  <h3>{new Date(item.date).getDate()}</h3>
                                  <p>{new Date(item.date).toLocaleString('default', { month: 'short' })}</p>
                                </a>
                              </div>
                              <div className="blog_details">
                                <div className="d-flex justify-content-between align-items-center mt-5">
                                  <h2 className="mb-0" style={{ color: '#2d2d2d' }}>
                                    Meal Type : {item.mealType}
                                  </h2>
                                  <span
                                    className={`badge ${item.status === 0 ? 'text-warning' : 'text-danger'}`}
                                    style={{ fontSize: '15px', fontWeight: 'bold' }}
                                  >
                                    {item.status === 0 ? 'Active' : 'COMPLETED'}
                                  </span>
                                </div>
                                <p>
                                  <strong>Food Items :</strong>{' '}
                                  {Array.isArray(item.foodItems) ? item.foodItems.join(', ') : item.foodItems}
                                </p>
                                <ul className="blog-info-link">
                                  <li>
                                    <a href="#">
                                      <i className="fa fa-calendar" />{' '}
                                      {new Date(item.date).toISOString().split('T')[0]}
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
                  )}


                  {filteredNutritions.length > nutritionPerPage && (
                    <nav className="blog-pagination justify-content-center d-flex mt-5">
                      <ul className="pagination">
                        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                          <button
                            className="page-link"
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            aria-label="Previous"
                          >
                            <i className="ti-angle-left" />
                          </button>
                        </li>

                        {Array.from(
                          { length: Math.ceil(filteredNutritions.length / nutritionPerPage) },
                          (_, i) => (
                            <li
                              className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}
                              key={i}
                            >
                              <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                                {i + 1}
                              </button>
                            </li>
                          )
                        )}

                        <li
                          className={`page-item ${currentPage === Math.ceil(filteredNutritions.length / nutritionPerPage)
                              ? 'disabled'
                              : ''
                            }`}
                        >
                          <button
                            className="page-link"
                            onClick={() =>
                              setCurrentPage((prev) =>
                                Math.min(prev + 1, Math.ceil(filteredNutritions.length / nutritionPerPage))
                              )
                            }
                            aria-label="Next"
                          >
                            <i className="ti-angle-right" />
                          </button>
                        </li>
                      </ul>
                    </nav>
                  )}
                </div>
              </div>

              <div className="col-lg-4">
                <div className="blog_right_sidebar">
                  <aside className="single_sidebar_widget search_widget">
                    <div className="form-group">
                      <div className="input-group mb-3">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search Food Items"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <div className="input-group-append">
                          <button className="btns" type="button" onClick={handleSearch}>
                            <i className="ti-search" />
                          </button>
                        </div>
                      </div>
                      {searchQuery && (
                        <button
                          className="btn btn-sm btn-outline-dark mt-2"
                          onClick={() => {
                            setSelectedMealType('All Meal Types');
                            setSelectedFoodItem('All Food Items');
                            setSearchQuery('');
                            setFilteredResults([]);
                          }}
                        >
                          Clear Filters
                        </button>
                      )}
                    </div>
                  </aside>
                  <aside className="single_sidebar_widget post_category_widget">
                    <h4 className="widget_title" style={{ color: "#2d2d2d" }}>Meal Type</h4>
                    <ul className="list cat-list">
                      {mealTypeCategories.map((type, i) => (
                        <li key={i}>
                          <a
                            href="#"
                            className="d-flex"
                            onClick={(e) => {
                              e.preventDefault();
                              setSelectedMealType(type);
                              setCurrentPage(1);
                            }}
                            style={{ fontWeight: selectedMealType === type ? 'bold' : 'normal' }}
                          >
                            <p>{type}</p>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </aside>



                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Allnutrition;
