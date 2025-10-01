import React, { useEffect, useState } from 'react'
import logo from './img/logo/logo.png'

import { useNavigate } from 'react-router-dom'
import { getProfile } from '../../api/auth'

// import './css/animate.min.css'
// import './css/animated-headline.css'
// import './css/bootstrap.min.css'
// import './css/flaticon.css'
// import './css/fontawesome-all.min.css'
// import './css/form.css'
// import './css/gijgo.css'
// import './css/input.css'
// import './css/magnific-popup.css'
// import './css/main.css'
// import './css/nice-select.css'
// import './css/owl.carousel.min.css'
// import './css/price_rangs.css'
// import './css/profilecard.css'
// import './css/report.css'
// import './css/responsive.css'
// import './css/slick.css'
// import './css/slicknav.css'
// import './css/style.css'
// import './css/themify-icons.css'



const Header = () => {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);


    useEffect(() => {
        getProfile()
            .then((res) => setUser(res.data.user))
            .catch((err) => {
                console.error(err);
            });
    }, []);

    return (
        <>
           
            <header>
                {/*? Header Start */}
                <div className="header-area header-transparent">
                    <div className="main-header header-sticky">
                        <div className="container-fluid">
                            <div className="row align-items-center">
                                {/* Logo */}
                                <div className="col-xl-2 col-lg-2 col-md-1">
                                    <div className="logo">
                                        <a href="index.html">
                                            <img src={logo} alt="" />
                                        </a>
                                    </div>
                                </div>
                                <div className="col-xl-10 col-lg-10 col-md-10">
                                    <div className="menu-main d-flex align-items-center justify-content-end">
                                        {/* Main-menu */}
                                        <div className="main-menu f-right d-none d-lg-block">
                                            <nav>
                                                <ul id="navigation">
                                                    <li>
                                                        <a href="/">Home</a>
                                                    </li>
                                                    <li>
                                                        <a href="About">About</a>
                                                    </li>
                                                    <li>
                                                        <a href="Services">Services</a>
                                                    </li>
                                                    <li>
                                                        <a href="Schedules">schedule</a>
                                                    </li>
                                                    <li>
                                                        <a href="Feedback">Feedback</a>
                                                    </li>
                                                    
                                                    <li>
                                                        <a href="Contact">Contact</a>
                                                    </li>
                                                </ul>
                                            </nav>
                                        </div>
                                        {
                                            user != null ? (
                                                <div className="header-right-btn f-right d-none d-lg-block ml-30">
                                                    <a href='/User_Profile' style={{ color: 'red', fontSize: '20px' }} ><i className='fa fa-user'></i></a>

                                                </div>
                                            ) : (
                                                <div className="header-right-btn f-right d-none d-lg-block ml-30">
                                                    <a href="Signup" className="btn header-btn">
                                                        became a member
                                                    </a>
                                                </div>
                                            )
                                        }

                                    </div>
                                </div>
                                {/* Mobile Menu */}
                                <div className="col-12">
                                    <div className="mobile_menu d-block d-lg-none" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Header End */}
            </header>

        </>
    )
}

export default Header
