import React, { useEffect, useState } from 'react';
import { getreminder } from '../../api/reminder';
import { useNavigate } from 'react-router-dom';
import { getProfile } from '../../api/auth';

const Allreminder = () => {
  const navigate = useNavigate();
  const [myReminder, setReminder] = useState([]);
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Types');
  const ReminderPerPage = 6;

  useEffect(() => {
    getProfile()
      .then((res) => {
        setUser(res.data.user);
        return getreminder();
      })
      .then((reminderRes) => setReminder(reminderRes.data))
      .catch((err) => console.error(err));
  }, []);

  const categories = ['All Types', 'water', 'workout', 'meal', 'sleep'];

  const sortedReminder = [...myReminder].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const filteredReminder = sortedReminder.filter((item) => {
    const belongsToUser = item.user === (user ? user._id : '');
    if (!belongsToUser) return false;

    const matchesSearch =
      item.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.repeat.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (searchQuery.toLowerCase() === 'active' && item.isActive) ||
      (searchQuery.toLowerCase() === 'completed' && !item.isActive);

    const matchesCategory =
      selectedCategory === 'All Types' ||
      item.type.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const paginatedReminder = filteredReminder.slice(
    (currentPage - 1) * ReminderPerPage,
    currentPage * ReminderPerPage
  );

  const workoutRows = paginatedReminder.reduce((rows, item, index) => {
    if (index % 2 === 0) rows.push([item]);
    else rows[rows.length - 1].push(item);
    return rows;
  }, []);

  return (
    <main>
      <div className="slider-area2">
        <div className="slider-height2 d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="hero-cap hero-cap2 pt-70 text-center">
                  <h2>All-Reminder</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="blog_area single-post-area section-padding">
        <div className="container">
          <div className="row">
            {/* Reminder List */}
            <div className="col-lg-8">
              <div className="blog_left_sidebar">
                <div className="form-tittle">
                  <div className="row">
                    <div className="col-lg-11 col-md-10 col-sm-10">
                      <div className="section-tittle">
                        <span>Your All Reminders</span>
                        <h2>Your Active & Completed Reminders Details!</h2>
                      </div>
                    </div>
                  </div>
                </div>

                {workoutRows.length === 0 || workoutRows.every(row => row.length === 0) ? (
                  <div className="text-center mt-5">
                    <h3 className="text-muted">No reminder found</h3>
                  </div>
                ) : (
                  workoutRows.map((pair, rowIndex) => (
                    <div className="row " style={{ marginTop: '15%' }} key={rowIndex}>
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
                                  Type : {item.type}
                                </h2>
                                <span
                                  className={`badge ${item.isActive ? 'text-warning' : 'text-danger'}`}
                                  style={{ fontSize: '15px', fontWeight: 'bold' }}
                                >
                                  {item.isActive ? 'Active' : 'COMPLETED'}
                                </span>
                              </div>
                              <p><strong>Repeat :</strong> {item.repeat}</p>
                              <ul className="blog-info-link">
                                <li>
                                  <a href="#"><i className="fa fa-calendar" /> {new Date(item.date).toISOString().split('T')[0]}</a>
                                </li>
                                <li>
                                  <a onClick={() => navigate(`/Reminder-Details/${item._id}`)} style={{ cursor: 'pointer' }}>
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
                {filteredReminder.length > ReminderPerPage && (
                  <nav className="blog-pagination justify-content-center d-flex mt-5">
                    <ul className="pagination">
                      <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                        <button className="page-link" onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>
                          <i className="ti-angle-left" />
                        </button>
                      </li>
                      {Array.from({ length: Math.ceil(filteredReminder.length / ReminderPerPage) }, (_, i) => (
                        <li className={`page-item ${currentPage === i + 1 ? 'active' : ''}`} key={i}>
                          <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                            {i + 1}
                          </button>
                        </li>
                      ))}
                      <li className={`page-item ${currentPage === Math.ceil(filteredReminder.length / ReminderPerPage) ? 'disabled' : ''}`}>
                        <button
                          className="page-link"
                          onClick={() =>
                            setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filteredReminder.length / ReminderPerPage)))
                          }
                        >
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
                {/* Search Widget */}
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
                        <button className="btns" onClick={() => setCurrentPage(1)}>
                          <i className="ti-search" />
                        </button>
                      </div>
                    </div>
                  </div>
                </aside>

                {/* Category Widget */}
                <aside className="single_sidebar_widget post_category_widget">
                  <h4 className="widget_title" style={{ color: "#2d2d2d" }}>Reminder Categories</h4>
                  <ul className="list cat-list">
                    {categories.map((category, i) => (
                      <li key={i}>
                        <a
                          href="#"
                          className="d-flex"
                          onClick={(e) => {
                            e.preventDefault();
                            setSelectedCategory(category);
                            setCurrentPage(1);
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

export default Allreminder;
