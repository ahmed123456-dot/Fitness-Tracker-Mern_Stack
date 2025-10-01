import React, { useEffect, useState } from 'react'
import logo from './img/logo/logo.png'
import section_bg03 from './img/gallery/section_bg03.png'
import footer from './img/logo/logo2_footer.png'
import contact_form from './img/gallery/contact_form.png'
import { deletenotification, getnotification, getProfile } from '../../api/auth.js'
import { useNavigate } from 'react-router'

export default function Notification() {
    const styles = {
        card: {
            backgroundColor: '#fff',
            border: '1px solid #e0e0e0',
            borderLeft: '4px solid #007bff',
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '12px',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.05)',
            transition: '0.3s',
        },
        header: {
            display: 'flex',
            alignItems: 'center',
        },
        icon: {
            marginRight: '10px',
            fontSize: '18px',
            color: '#007bff',
        },
        message: {
            fontSize: '16px',
            fontWeight: '500',
            color: '#333',
        },
        date: {
            marginTop: '6px',
            fontSize: '13px',
            color: '#888',
            textAlign: 'right',
        },
    };

    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const [myNotification, setNotifiaction] = useState([]);

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const notificationsPerPage = 5;

    useEffect(() => {
        getProfile()
            .then((res) => setUser(res.data.user))
            .catch((err) => {
                console.error(err);
            });
    }, []);

    const fetchNotifications = () => {
        getnotification()
            .then((resp) => {
                setNotifiaction([...resp.data]);
            })
            .catch((error) => console.error(error));
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    const handleDelete = async (id) => {
        const confirmed = window.confirm('Are you sure you want to delete this Notification?');
        if (!confirmed) return;

        try {
            const res = await deletenotification(id);
            alert(res.data.message);
            fetchNotifications(); // refresh notifications
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete notification');
            console.error(error);
        }
    };

    if (!user) {
        return <p className="text-center mt-5 text-muted">Loading profile...</p>;
    }

    // Filter and paginate notifications
    const filteredNotifications = myNotification.filter(item => item.user === user._id);
    const indexOfLast = currentPage * notificationsPerPage;
    const indexOfFirst = indexOfLast - notificationsPerPage;
    const currentNotifications = filteredNotifications.slice(indexOfFirst, indexOfLast);
    const totalPages = Math.ceil(filteredNotifications.length / notificationsPerPage);

    return (
        <>
            <main>
                <div className="slider-area2">
                    <div className="slider-height2 d-flex align-items-center">
                        <div className="container">
                            <div className="row">
                                <div className="col-xl-12">
                                    <div className="hero-cap hero-cap2 text-center pt-70">
                                        <h2>Notification Page</h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container mt-5" style={{ marginBottom: '200px' }}>
                    <div className="form-tittle">
                        <div className="row">
                            <div className="col-lg-11 col-md-10 col-sm-10">
                                <div className="section-tittle">
                                    <span>Your Notification</span>
                                    <h2>Read and Details with us!</h2>
                                </div>
                            </div>
                        </div>
                    </div>

                    {currentNotifications.length > 0 ? (
                        currentNotifications.map((item, index) => (
                            <div key={index} style={styles.card} className='my-4'>
                                <div style={styles.header}>
                                    <i className="fa fa-bell" style={styles.icon}></i>
                                    <span style={styles.message}>{item.message}</span>
                                </div>
                                <div style={styles.date} className='justify-content-between d-flex'>
                                    <p><strong>Date:</strong> {new Date(item.date).toLocaleDateString()}</p>
                                    <a style={{ color: 'red', fontSize: '20px' }} onClick={() => handleDelete(item._id)}>
                                        <i className='fa fa-trash'></i>
                                    </a>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No Notifications found.</p>
                    )}

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                         <nav className="blog-pagination justify-content-center d-flex mt-5">
                      <ul className="pagination">
                        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                          <button className="page-link" onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>
                            <i className="ti-angle-left" />
                          </button>
                        </li>
                        {Array.from({ length: totalPages }, (_, i) => (
                          <li className={`page-item ${currentPage === i + 1 ? 'active' : ''}`} key={i}>
                            <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                              {i + 1}
                            </button>
                          </li>
                        ))}
                        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                          <button className="page-link" onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filteredWorkouts.length / workoutsPerPage)))}>
                            <i className="ti-angle-right" />
                          </button>
                        </li>
                      </ul>
                    </nav>
                      
                    )}
                </div>
            </main>
        </>
    );
}
