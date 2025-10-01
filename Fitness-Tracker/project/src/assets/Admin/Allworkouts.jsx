import React, { useEffect, useState } from 'react';
import { getworkout } from '../../api/workout';
import { useNavigate } from 'react-router-dom';
import { getProfile } from '../../api/auth';

const Allworkout = () => {
  const navigate = useNavigate();
  const [myWorkout, setWorkout] = useState([]);
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredResults, setFilteredResults] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All Workouts');
  const workoutsPerPage = 2;

  // Fetch user profile
  useEffect(() => {
    getProfile()
      .then((res) => setUser(res.data.user))
      .catch((err) => console.error(err));
  }, []);

  // Fetch workouts after user is loaded
  useEffect(() => {
    if (!user) return;
    const getWorkouts = async () => {
      try {
        const resp = await getworkout();
        setWorkout(resp.data);
      } catch (error) {
        console.log('Error fetching workouts:', error);
      }
    };
    getWorkouts();
  }, [user]);

  // Live Search Filtering
  useEffect(() => {
    if (!user) return;

    const query = searchQuery.toLowerCase();

    if (query === '') {
      setFilteredResults([]);
      return;
    }

    const filtered = myWorkout.filter((item) => {
      const isUserMatch = item.user === user?._id;
      const nameMatch = item.name?.toLowerCase().includes(query);
      const categoryMatch = item.category?.toLowerCase().includes(query);
      const statusMatch = (item.status === 0 ? 'active' : 'completed').includes(query);

      return isUserMatch && (nameMatch || categoryMatch || statusMatch);
    });

    setFilteredResults(filtered);
    setSelectedCategory('All Workouts');
    setCurrentPage(1);
  }, [searchQuery, myWorkout, user]);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSearchQuery('');

    if (category === 'All Workouts') {
      setFilteredResults([]);
    } else {
      const filtered = myWorkout.filter(
        (item) =>
          item.user === user?._id &&
          item.category?.toLowerCase() === category.toLowerCase()
      );
      setFilteredResults(filtered);
    }

    setCurrentPage(1);
  };

  const sortedWorkouts = [...myWorkout].sort((a, b) => new Date(b.date) - new Date(a.date));
  const filteredWorkouts =
    filteredResults.length > 0 || searchQuery || selectedCategory !== 'All Workouts'
      ? filteredResults
      : sortedWorkouts.filter((item) => item.user === user?._id);

  const paginatedWorkouts = filteredWorkouts.slice(
    (currentPage - 1) * workoutsPerPage,
    currentPage * workoutsPerPage
  );

  const workoutRows = paginatedWorkouts.reduce((rows, item, index) => {
    if (index % 2 === 0) rows.push([item]);
    else rows[rows.length - 1].push(item);
    return rows;
  }, []);

  const categories = ['All Workouts', 'Strength', 'Cardio', 'Flexibility', 'Balance'];

  return (
    <main>
      <div className="slider-area2">
        <div className="slider-height2 d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="hero-cap hero-cap2 pt-70 text-center">
                  <h2>All-Workouts</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="blog_area single-post-area section-padding">
        <div className="container">
          <div className="row">
            {/* Main Workout List */}
            <div className="col-lg-8">
              <div className="blog_left_sidebar">
                <div className="form-tittle">
                  <div className="row">
                    <div className="col-lg-11 col-md-10 col-sm-10">
                      <div className="section-tittle">
                        <span>Your All Workouts</span>
                        <h2>Complete & Active Workouts Details!</h2>
                      </div>
                    </div>
                  </div>
                </div>

                {workoutRows.length === 0 ? (
                  <div className="text-center mt-5">
                    <h3 className="text-muted">No Workouts found</h3>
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
                                <h2 className="mb-0" style={{ color: '#2d2d2d' }}>{item.name}</h2>
                                <span
                                  className={`badge ${item.status === 0 ? 'text-warning' : 'text-danger'}`}
                                  style={{ fontSize: '15px', fontWeight: 'bold' }}
                                >
                                  {item.status === 0 ? 'Active' : 'COMPLETED'}
                                </span>
                              </div>
                              <p><strong>Category:</strong> {item.category}</p>
                              <ul className="blog-info-link">
                                <li>
                                  <a href="#"><i className="fa fa-calendar" /> {new Date(item.date).toISOString().split('T')[0]}</a>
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
                )}

                {/* Pagination */}
                {filteredWorkouts.length > workoutsPerPage && (
                  <nav className="blog-pagination justify-content-center d-flex mt-5">
                    <ul className="pagination">
                      <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                        <button className="page-link" onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>
                          <i className="ti-angle-left" />
                        </button>
                      </li>
                      {Array.from({ length: Math.ceil(filteredWorkouts.length / workoutsPerPage) }, (_, i) => (
                        <li className={`page-item ${currentPage === i + 1 ? 'active' : ''}`} key={i}>
                          <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                            {i + 1}
                          </button>
                        </li>
                      ))}
                      <li className={`page-item ${currentPage === Math.ceil(filteredWorkouts.length / workoutsPerPage) ? 'disabled' : ''}`}>
                        <button className="page-link" onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filteredWorkouts.length / workoutsPerPage)))}>
                          <i className="ti-angle-right" />
                        </button>
                      </li>
                    </ul>
                  </nav>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <div className="blog_right_sidebar">
                {/* Search */}
                <aside className="single_sidebar_widget search_widget">
                  <div className="form-group">
                    <div className="input-group mb-3">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search by name, category or status"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <div className="input-group-append">
                        <button className="btns" onClick={() => {}}>
                          <i className="ti-search" />
                        </button>
                      </div>
                    </div>
                  </div>
                </aside>

                {/* Categories */}
                <aside className="single_sidebar_widget post_category_widget">
                  <h4 className="widget_title" style={{ color: "#2d2d2d" }}>Workout Categories</h4>
                  <ul className="list cat-list">
                    {categories.map((category, i) => (
                      <li key={i}>
                        <a
                          href="#"
                          className="d-flex"
                          onClick={(e) => {
                            e.preventDefault();
                            handleCategoryClick(category);
                          }}
                          style={{ fontWeight: selectedCategory === category ? 'bold' : 'normal' }}
                        >
                          <p>{category}</p>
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
  );
};

export default Allworkout;
