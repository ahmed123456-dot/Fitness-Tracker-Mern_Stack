import React, { useEffect, useState } from 'react';
import logo from './img/logo/logo.png';
import section_bg03 from './img/gallery/section_bg03.png';
import footer from './img/logo/logo2_footer.png';
import author from './img/blog/author.png';
import { useNavigate } from 'react-router';
import { deletefeedback, getfeedback, getProfile } from '../../api/auth';

const Feedback = () => {
    const navigate = useNavigate();
    const [myFeedback, setFeedback] = useState([]);
    const [user, setUser] = useState(null);


    useEffect(() => {
        getProfile()
            .then((res) => setUser(res.data.user))
            .catch((err) => {
                console.error(err);
            });
    }, []);
    const getFeedback = async () => {
        try {
            const resp = await getfeedback();
            console.log(resp.data);
            setFeedback(resp.data);
        } catch (error) {
            console.log('Error fetching workouts:', error);
        }
    };


    useEffect(() => {
        getFeedback();
    }, [])

    const handleDelete = async (id) => {
        const confirmed = window.confirm('Are you sure you want to delete this History?');
        if (!confirmed) return;

        try {
            const res = await deletefeedback(id);
            alert(res.data.message);
            getFeedback(); // refresh history
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete workout');
            console.error(error);
        }
    };
    return (
        <>
            {/* Header Start */}

            {/* Header End */}

            {/* Main Content */}
            <main>
                <div className="slider-area2">
                    <div className="slider-height2 d-flex align-items-center">
                        <div className="container">
                            <div className="row">
                                <div className="col-xl-12">
                                    <div className="hero-cap hero-cap2 pt-70 text-center">
                                        <h2>Feedback Page</h2>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <section className="blog_area single-post-area section-padding">
                    <div className="container">
                        <div className="form-tittle ">
                            <div className="row ">
                                <div className="col-lg-11 col-md-10 col-sm-10">
                                    <div className="section-tittle">
                                        <span>Clients Feedbacks</span>
                                        <h2>Clients & Your Feedbacks !</h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">


                            {/* Blog Author Styled Box */}
                            {myFeedback.slice(0, 6).map((item, index) => (
                                <div className="col-lg-6 col-md-8 col-sm-12">
                                    <div className="blog-author bg-white rounded-2xl shadow-lg p-6 mt-10">

                                        <div className="d-flex align-items-center gap-4 ">
                                            <img
                                                src={'https://upload.wikimedia.org/wikipedia/commons/9/99/Sample_User_Icon.png'}
                                                alt="Author"
                                                className="rounded-circle"
                                                style={{
                                                    width: '64px',
                                                    height: '64px',
                                                    objectFit: 'cover',
                                                    border: '2px solid #e5e7eb',
                                                }}
                                            />
                                            <div>
                                                <a
                                                    href="#"
                                                    className="h5 d-block text-dark mb-1"
                                                    style={{ textDecoration: 'none' }}
                                                >
                                                    {item.name}
                                                </a>

                                                {/* Date + Stars */}
                                                <div className="d-flex align-items-center mb-2" style={{ gap: '10px' }}>
                                                    <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                                                        {new Date(item.date).toISOString().split('T')[0]}
                                                    </span>
                                                    <div className="text-warning">
                                                        <i className="fas fa-star" />
                                                        <i className="fas fa-star" />
                                                        <i className="fas fa-star" />
                                                        <i className="fas fa-star-half-alt" />
                                                        <i className="far fa-star" />
                                                    </div>
                                                </div>

                                                <p
                                                    className="text-muted mb-0"
                                                    style={{
                                                        fontSize: '0.95rem',
                                                        lineHeight: '1.6',
                                                        display: '-webkit-box',
                                                        WebkitLineClamp: 2,
                                                        WebkitBoxOrient: 'vertical',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis'
                                                    }}
                                                >
                                                    {item.message}
                                                </p>
                                            </div>
                                            {item.user === user?._id && (
                                                <button
                                                    onClick={() => handleDelete(item._id)}
                                                    style={{ color: 'red', border: 'none', background: 'none', fontSize: '20px', justifyContent: 'end', display: 'flex' }}
                                                    aria-label="Delete Feedback"
                                                >
                                                    <i className="fa fa-close"></i>
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>


                            ))
                            }



                            {/* End Blog Author Box */}

                        </div>
                    </div>
                </section>
            </main>

            {/* Footer Start */}

        </>
    );
};

export default Feedback;
