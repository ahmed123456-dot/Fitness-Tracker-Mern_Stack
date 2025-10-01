import React from 'react'

import logo from './img/logo/logo.png'
import about from './img/gallery/about.png'
import section_bg01 from './img/gallery/section_bg01.png'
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
import blog1 from './img/gallery/blog1.png'
import blog2 from './img/gallery/blog2.png'
import section_bg03 from './img/gallery/section_bg03.png'
import footer from './img/logo/logo2_footer.png'
import 'owl.carousel'
import 'react-owl-carousel'






const Index = () => {
  return (
    <div>
      <>

  {/* ? Preloader Start */}
  
  {/* Preloader Start */}
 
  <main>
    {/*? slider Area Start*/}
    <div className="slider-area position-relative">
      <div className="slider-active">
        {/* Single Slider */}
        <div className="single-slider slider-height d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-xl-7 col-lg-9 col-md-8 col-sm-9">
                <div className="hero__caption">
                  <span data-animation="fadeInLeft" data-delay="0.1s">
                    with patrick potter
                  </span>
                  <h1 data-animation="fadeInLeft" data-delay="0.4s">
                    Build Perfect body Shape for good and Healthy life.
                  </h1>
                  <a
                    href="from.html"
                    className="btn hero-btn"
                    data-animation="fadeInLeft"
                    data-delay="0.8s"
                  >
                    became a member
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Single Slider */}
       
      </div>
      {/* Video icon */}
      <div className="video-icon">
        <a
          className="popup-video btn-icon"
          href="https://www.youtube.com/watch?v=up68UAfH0d0"
        >
          <i className="fas fa-play" />
        </a>
      </div>
    </div>
    {/* slider Area End*/}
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
    {/*? Services Area Start */}
    <section
      className="services-area pt-100 pb-150 section-bg"
      style={{ backgroundImage: `url(${section_bg01})` }}
    >
      {/*? Want To work */}
      <section className="wantToWork-area w-padding">
        <div className="container">
          <div className="row align-items-end justify-content-between">
            <div className="col-lg-6 col-md-10 col-sm-10">
              <div className="section-tittle section-tittle2">
                <span>oUR sERVICES FOR YOU</span>
                <h2>PUSH YOUR LIMITS FORWARD We Offer to you</h2>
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
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6">
            <div className="single-cat text-center mb-50">
              <div className="cat-icon">
                <i className="flaticon-fitness" />
              </div>
              <div className="cat-cap">
                <h5>
                  <a href="services.html">QUALITY EQUIPMENT</a>
                </h5>
                <p>
                  The sea freight service has grown consider ably in recent
                  years. We spend timetting to kn.
                </p>
              </div>
              <div className="img-cap">
                <a href="services.html" className="">
                  Discover More About Us <i className="ti-arrow-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6">
            <div className="single-cat text-center mb-50">
              <div className="cat-icon">
                <i className="flaticon-healthcare-and-medical" />
              </div>
              <div className="cat-cap">
                <h5>
                  <a href="services.html">health caring</a>
                </h5>
                <p>
                  The sea freight service has grown consider ably in recent
                  years. We spend timetting to kn.
                </p>
              </div>
              <div className="img-cap">
                <a href="services.html" className="">
                  Discover More About Us <i className="ti-arrow-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6">
            <div className="single-cat text-center mb-50">
              <div className="cat-icon">
                <i className="flaticon-clock" />
              </div>
              <div className="cat-cap">
                <h5>
                  <a href="services.html">gym strategies</a>
                </h5>
                <p>
                  The sea freight service has grown consider ably in recent
                  years. We spend timetting to kn.
                </p>
              </div>
              <div className="img-cap">
                <a href="services.html" className="">
                  Discover More About Us <i className="ti-arrow-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* Services Area End */}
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
    {/* Want To work End */}
    {/*? Date Tabs Start */}
    <section className="date-tabs section-padding30">
      <div className="container">
        {/* Section Tittle */}
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            <div className="section-tittle text-center mb-100">
              <span>OUR tIME SCHEDULE</span>
              <h2>SELECT THE pERFECT TIME YOU NEED NOW</h2>
            </div>
          </div>
        </div>
        {/* Heading & Nav Button */}
        <div className="row justify-content-center mb-10">
          <div className="col-lg-11">
            <div className="properties__button">
              {/*Nav Button  */}
              <nav>
                <div className="nav nav-tabs" id="nav-tab" role="tablist">
                  <a
                    className="nav-item nav-link"
                    id="nav-home-tab"
                    data-toggle="tab"
                    href="#nav-home"
                    role="tab"
                    aria-controls="nav-home"
                    aria-selected="true"
                  >
                    Saturday
                  </a>
                  <a
                    className="nav-item nav-link"
                    id="nav-profile-tab"
                    data-toggle="tab"
                    href="#nav-profile"
                    role="tab"
                    aria-controls="nav-profile"
                    aria-selected="false"
                  >
                    Sunday
                  </a>
                  <a
                    className="nav-item nav-link active"
                    id="nav-contact-tab"
                    data-toggle="tab"
                    href="#nav-contact"
                    role="tab"
                    aria-controls="nav-contact"
                    aria-selected="false"
                  >
                    Monday
                  </a>
                  <a
                    className="nav-item nav-link"
                    id="nav-last-tab"
                    data-toggle="tab"
                    href="#nav-last"
                    role="tab"
                    aria-controls="nav-contact"
                    aria-selected="false"
                  >
                    Tuesday
                  </a>
                  <a
                    className="nav-item nav-link"
                    id="nav-Sports"
                    data-toggle="tab"
                    href="#nav-nav-Sport"
                    role="tab"
                    aria-controls="nav-contact"
                    aria-selected="false"
                  >
                    Language
                  </a>
                  <a
                    className="nav-item nav-link"
                    id="nav-six"
                    data-toggle="tab"
                    href="#nav-nav-six"
                    role="tab"
                    aria-controls="nav-contact"
                    aria-selected="false"
                  >
                    Thursday
                  </a>
                  <a
                    className="nav-item nav-link"
                    id="nav-seven"
                    data-toggle="tab"
                    href="#nav-nav-seven"
                    role="tab"
                    aria-controls="nav-seven"
                    aria-selected="false"
                  >
                    Friday
                  </a>
                </div>
              </nav>
              {/*End Nav Button  */}
            </div>
          </div>
        </div>
        {/* Tab content */}
        <div className="row justify-content-center">
          <div className="col-lg-11">
            {/* Nav Card */}
            <div className="tab-content" id="nav-tabContent">
              {/*  one */}
              <div
                className="tab-pane fade"
                id="nav-home"
                role="tabpanel"
                aria-labelledby="nav-home-tab"
              >
                <div className="row">
                  <div className="col-12">
                    <div className="tab-wrapper">
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption active text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/*  Two */}
              <div
                className="tab-pane fade"
                id="nav-profile"
                role="tabpanel"
                aria-labelledby="nav-profile-tab"
              >
                <div className="row">
                  <div className="col-12">
                    <div className="tab-wrapper">
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption active text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/*  Three */}
              <div
                className="tab-pane fade show active"
                id="nav-contact"
                role="tabpanel"
                aria-labelledby="nav-contact-tab"
              >
                <div className="row">
                  <div className="col-12">
                    <div className="tab-wrapper">
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption active text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/*  Fur */}
              <div
                className="tab-pane fade"
                id="nav-last"
                role="tabpanel"
                aria-labelledby="nav-last-tab"
              >
                <div className="row">
                  <div className="col-12">
                    <div className="tab-wrapper">
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption active text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/*  Five */}
              <div
                className="tab-pane fade"
                id="nav-nav-Sport"
                role="tabpanel"
                aria-labelledby="nav-Sports"
              >
                <div className="row">
                  <div className="col-12">
                    <div className="tab-wrapper">
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption active text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/*  Six */}
              <div
                className="tab-pane fade"
                id="nav-nav-six"
                role="tabpanel"
                aria-labelledby="nav-six"
              >
                <div className="row">
                  <div className="col-12">
                    <div className="tab-wrapper">
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption active text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/*  seven */}
              <div
                className="tab-pane fade"
                id="nav-nav-seven"
                role="tabpanel"
                aria-labelledby="nav-seven"
              >
                <div className="row">
                  <div className="col-12">
                    <div className="tab-wrapper">
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* single */}
                      <div className="single-box">
                        <div className="single-caption active text-center">
                          <div className="caption">
                            <span>6am - 8am</span>
                            <h3>Kick Boxing</h3>
                            <p>
                              <span>by</span> Jhos Kusam
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* End Nav Card */}
          </div>
        </div>
      </div>
    </section>
    {/* Date Tabs End */}
   
    {/*? Blog Area Start */}
    <section className="home-blog-area section-padding30">
      <div className="container">
        {/* Section Tittle */}
        <div className="row justify-content-center">
          <div className="col-lg-7 col-md-9 col-sm-10">
            <div className="section-tittle text-center mb-100">
              <span>rECENT NEWS FORM BLOG</span>
              <h2>gYM TIPS news fOR YOU THAT selected by us</h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-xl-6 col-lg-6 col-md-6">
            <div className="home-blog-single mb-30">
              <div className="blog-img-cap">
                <div className="blog-img">
                  <img src={blog1} alt="" />
                  {/* Blog date */}
                  <div className="blog-date text-center">
                    <span>24</span>
                    <p>Now</p>
                  </div>
                </div>
                <div className="blog-cap">
                  <span>Creative derector</span>
                  <h3>
                    <a href="blog_details.html">
                      Footprints in Time is perfect House in Kurashiki
                    </a>
                  </h3>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-6 col-lg-6 col-md-6">
            <div className="home-blog-single mb-30">
              <div className="blog-img-cap">
                <div className="blog-img">
                  <img src={blog2} alt="" />
                  {/* Blog date */}
                  <div className="blog-date text-center">
                    <span>24</span>
                    <p>Now</p>
                  </div>
                </div>
                <div className="blog-cap">
                  <span>Creative derector</span>
                  <h3>
                    <a href="blog_details.html">
                      Footprints in Time is perfect House in Kurashiki
                    </a>
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* Blog Area End */}
  </main>
  
  
</>

    </div>
  )
}

export default Index
