import React from 'react'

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
const About = () => {
  return (
   
      <>
  {/* ? Preloader Start */}
  
  {/* Preloader Start */}
 
  <main>
    {/*? Hero Start */}
    <div className="slider-area2">
      <div className="slider-height2 d-flex align-items-center">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="hero-cap hero-cap2 text-center pt-70">
                <h2>About Us</h2>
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
          <div className="col-lg-6 col-md-12">
            {/* about-img */}
            <div className="about-img ">
              <img src={about} alt="" />
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className="about-caption">
              {/* Section Tittle */}
              <div className="section-tittle section-tittle3 mb-35">
                <span>ABOUT oUR GYM</span>
                <h2>
                  Safe Body building proper Solutions That Saves our Valuable
                  Time!
                </h2>
              </div>
              <p className="pera-top">
                Brook presents your services with flexible, convenient and
                cdpose layouts. You can select your favorite layouts &amp;
                elements for cular ts with unlimited ustomization possibilities.
                Pixel-perfect replication of the designers is intended.
              </p>
              <p className="mb-65 pera-bottom">
                Brook presents your services with flexible, convefnient and
                chient anipurpose layouts. You can select your favorite layouts.
              </p>
              <a href="from.html" className="btn">
                became a member
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* About-2 Area End */}
    {/*? Gallery Area Start */}
    <section
      className="wantToWork-area w-padding section-bg"
     
       style={{ backgroundImage: `url(${section_bg02})` }}
    >
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col-xl-6 col-lg-7 col-md-8 col-sm-10">
            <div className="wantToWork-caption">
              <h2>April membership offer available Now</h2>
            </div>
          </div>
          <div className="col-xl-2 col-lg-2 col-md-3">
            <a href="services.html" className="btn wantToWork-btn f-right">
              More Services
            </a>
          </div>
        </div>
      </div>
    </section>
    {/* Gallery Area End */}
    {/*? About-2 Area Start */}
    <section className="about-area2 testimonial-area section-padding30 fix">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5 col-md-11 col-sm-11">
            {/* about-img */}
            <div className="about-img2">
              <img src={about2} alt="" />
              {/* Shape */}
              <div className="shape-qutaion d-none d-sm-block">
                <img src={qutaion} alt="" />
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-9 col-sm-9">
            <div className="about-caption">
              {/* Section Tittle */}
              <div className="section-tittle mb-55">
                <span>Client Feedback</span>
                <h2>What Our Client thik about our gym</h2>
              </div>
              {/* Testimonial Start */}
              <div className="h1-testimonial-active">
                {/* Single Testimonial */}
                <div className="single-testimonial">
                  <div className="testimonial-caption">
                    <p>
                      Brook presents your services with flexible, convenient and
                      cdpose layouts. You can select your favorite layouts &amp;
                      elements for cular ts with unlimited ustomization
                      possibilities. Pixel-perfect replica;ition of thei
                      designers ijtls intended csents your se.
                    </p>
                    <div className="rattiong-caption">
                      <span>
                        Jhon Smith<span>Gym Trainer</span>{" "}
                      </span>
                    </div>
                  </div>
                </div>
                {/* Single Testimonial */}
                <div className="single-testimonial">
                  <div className="testimonial-caption">
                    <p>
                      Brook presents your services with flexible, convenient and
                      cdpose layouts. You can select your favorite layouts &amp;
                      elements for cular ts with unlimited ustomization
                      possibilities. Pixel-perfect replica;ition of thei
                      designers ijtls intended csents your se.
                    </p>
                    <div className="rattiong-caption">
                      <span>
                        Jhon Smith<span>Gym Trainer</span>{" "}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Testimonial End */}
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* About-2 Area End */}
    {/*? Want To work */}
    <section className="wantToWork-area w-padding">
      <div className="container">
        <div className="row align-items-end justify-content-between">
          <div className="col-lg-6 col-md-9 col-sm-9">
            <div className="section-tittle">
              <span>oUR TEAM MAMBERS</span>
              <h2>Our Most Exprienced Trainers</h2>
            </div>
          </div>
          <div className="col-xl-2 col-lg-2 col-md-3">
            <a href="services.html" className="btn wantToWork-btn f-right">
              More Services
            </a>
          </div>
        </div>
      </div>
    </section>
    {/* Want To work End */}
    {/*? Team Ara Start */}
    <div className="team-area pb-150">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6 col-sm-6">
            <div className="single-team mb-30">
              <div className="team-img">
                <img src={team1} alt="" />
                <div className="team-caption">
                  <span>Creative derector</span>
                  <h3>
                    <a href="#">Jhon Sunsaev</a>
                  </h3>
                  {/* Blog Social */}
                  <div className="team-social">
                    <ul>
                      <li>
                        <a href="#">
                          <i className="fab fa-facebook-f" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fab fa-twitter" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fas fa-globe" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fab fa-instagram" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-sm-6">
            <div className="single-team mb-30">
              <div className="team-img">
                <img src={team2} alt="" />
                <div className="team-caption">
                  <span>Creative derector</span>
                  <h3>
                    <a href="#">Jhon Sunsaev</a>
                  </h3>
                  {/* Blog Social */}
                  <div className="team-social">
                    <ul>
                      <li>
                        <a href="#">
                          <i className="fab fa-facebook-f" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fab fa-twitter" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fas fa-globe" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fab fa-instagram" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-sm-6">
            <div className="single-team mb-30">
              <div className="team-img">
                <img src={taem3} alt="" />
                <div className="team-caption">
                  <span>Creative derector</span>
                  <h3>
                    <a href="#">Jhon Sunsaev</a>
                  </h3>
                  {/* Blog Social */}
                  <div className="team-social">
                    <ul>
                      <li>
                        <a href="#">
                          <i className="fab fa-facebook-f" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fab fa-twitter" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fas fa-globe" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fab fa-instagram" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Team Ara End */}
    {/*? Want To work */}
   
    {/* Want To work End */}
  </main>
 
</>

    
  )
}

export default About
