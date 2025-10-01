import React, { useEffect, useState } from 'react';
import logo from './img/logo/logo.png';
import section_bg03 from './img/gallery/section_bg03.png';
import footer from './img/logo/logo2_footer.png';
import { useNavigate } from 'react-router-dom';
import { getProfile } from '../../api/auth';

const Footer = () => {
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
      <footer>
        {/* Footer Start */}
        <div className="footer-area section-bg" style={{ backgroundImage: `url(${section_bg03})` }}>
          <div className="container">
            <div className="footer-top footer-padding">
              {/* Footer Menu */}
              <div className="row d-flex justify-content-between">
                <div className="col-xl-2 col-lg-2 col-md-4 col-sm-6">
                  <div className="single-footer-caption mb-50">
                    <div className="footer-tittle" >
                      <h4 style={{fontSize:'20px'}}>Fitness Tracker</h4>
                      <ul style={{fontSize:'15px'}}>
                        <li><span>Track workouts</span></li>
                        <li><span>Monitor nutrition</span></li>
                        <li><span>Set goals and reminders</span></li>
                        <li><span>See your body progress</span></li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6">
                  <div className="single-footer-caption mb-50">
                    <div className="footer-tittle">
                      <h4  style={{fontSize:'20px'}}>Support</h4>
                      <ul style={{fontSize:'15px'}}>
                        <li><span>Get help anytime</span></li>
                        <li><span>Email and chat support</span></li>
                        <li><span>User-friendly interface</span></li>
                        <li><span>Fast and reliable updates</span></li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                  <div className="single-footer-caption mb-50">
                    <div className="footer-tittle">
                      <h4 style={{fontSize:'20px'}}>Highlights</h4>
                      <ul style={{fontSize:'15px'}}>
                        <li><span>Custom workout plans</span></li>
                        <li><span>Daily reminders</span></li>
                        <li><span>Progress tracking</span></li>
                        <li><span>Mobile-friendly design</span></li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="col-xl-3 col-lg-4 col-md-5 col-sm-6">
                  <div className="single-footer-caption mb-50">
                    <div className="footer-logo">
                      <img src={footer} alt="Footer Logo" />
                    </div>
                    <div className="footer-tittle">
                      <div className="footer-pera">
                        <p className="info1">
                          Our Fitness Tracker helps you stay accountable and motivated every step of the way. Whether you're bulking, cutting, or just staying healthy, track it all here—made with love and care.
                        </p>
                      </div>
                    </div>
                    <div className="footer-social">
                      <a href="https://www.facebook.com/sai4ull" target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-facebook-f" />
                      </a>
                      <a href="#" target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-twitter" />
                      </a>
                      <a href="#" target="_blank" rel="noopener noreferrer">
                        <i className="fas fa-globe" />
                      </a>
                      <a href="#" target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-instagram" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom">
              <div className="row d-flex align-items-center">
                <div className="col-lg-12">
                  <div className="footer-copy-right text-center">
                    <p>
                      Copyright © {new Date().getFullYear()} All rights reserved |
                      Made with <i className="fa fa-heart" aria-hidden="true" style={{ color: 'red' }} /> 
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll Up */}
      <div id="back-top">
        <a title="Go to Top" href="#">
          <i className="fas fa-level-up-alt" />
        </a>
      </div>
    </>
  );
};

export default Footer;