import React, { useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [videoSrc, setVideoSrc] = useState(null);

  const openVideo = (src) => {
    setVideoSrc(src);
  };

  const closeVideo = () => {
    setVideoSrc(null);
  };

  return (
    <>
      {/* Hero Start */}
      <div className="container-fluid py-5 hero-header wow fadeIn" data-wow-delay="0.1s">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-7 col-md-12">
              <h1 className="mb-3 text-primary">We Care Your Baby</h1>
              <h1 className="mb-5 display-1 text-white">The Best Play Area For Your Kids</h1>

              <a href="#" className="btn btn-primary px-4 py-3 px-md-5 me-4 btn-border-radius">
                Get Started
              </a>
              <a href="#" className="btn btn-primary px-4 py-3 px-md-5 btn-border-radius">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Hero End */}

      {/* About Start */}
      <div className="container-fluid py-5 about bg-light">
        <div className="container py-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5 wow fadeIn" data-wow-delay="0.1s">
              <div className="video border">
                <button
                  type="button"
                  className="btn btn-play"
                  data-bs-toggle="modal"
                  data-bs-target="#videoModal"
                  onClick={() => openVideo("https://www.youtube.com/embed/DWRcNpR6Kdc")}
                >
                  <span />
                </button>
              </div>
            </div>

            <div className="col-lg-7 wow fadeIn" data-wow-delay="0.3s">
              <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
                About Us
              </h4>
              <h1 className="text-dark mb-4 display-5">We Learn Smart Way To Build Bright Future For Your Children</h1>
              <p className="text-dark mb-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry...
              </p>

              <div className="row mb-4">
                <div className="col-lg-6">
                  <h6 className="mb-3"><i className="fas fa-check-circle me-2" /> Sport Activities</h6>
                  <h6 className="mb-3"><i className="fas fa-check-circle me-2 text-primary" /> Outdoor Games</h6>
                  <h6 className="mb-3"><i className="fas fa-check-circle me-2 text-secondary" /> Nutritious Foods</h6>
                </div>
                <div className="col-lg-6">
                  <h6 className="mb-3"><i className="fas fa-check-circle me-2" /> Highly Secured</h6>
                  <h6 className="mb-3"><i className="fas fa-check-circle me-2 text-primary" /> Friendly Environment</h6>
                  <h6><i className="fas fa-check-circle me-2 text-secondary" /> Qualified Teacher</h6>
                </div>
              </div>

              <a href="#" className="btn btn-primary px-5 py-3 btn-border-radius">More Details</a>
            </div>
          </div>
        </div>
      </div>
      {/* About End */}

      {/* Modal Video */}
      <div className="modal fade" id="videoModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content rounded-0">
            <div className="modal-header">
              <h5 className="modal-title">Youtube Video</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" onClick={closeVideo} />
            </div>
            <div className="modal-body">
              <div className="ratio ratio-16x9">
                <iframe
                  className="embed-responsive-item"
                  src={videoSrc || null}
                  allowFullScreen
                  allow="autoplay"
                  title="video"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Modal End */}

            {/* Programs Start */}
            <div className="container-fluid program py-5">
              <div className="container py-5">
                <div
                  className="mx-auto text-center wow fadeIn"
                  data-wow-delay="0.1s"
                  style={{ maxWidth: 700 }}
                >
                  <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
                    Our Programs
                  </h4>
                  <h1 className="mb-5 display-4">
                    We Offer An Exclusive Program For Kids
                  </h1>
                </div>
      
                <div className="row g-5 justify-content-center mt-4">
      
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="col-md-6 col-lg-6 col-xl-4 wow fadeIn"
                      data-wow-delay={`${0.1 + (i - 1) * 0.2}s`}
                    >
                      <div className="program-item rounded shadow-sm">
      
                        <div className="program-img position-relative">
                          <div className="overflow-hidden img-border-radius">
                            <img
                              src={`../assets/img/program-${i}.jpg`}
                              className="img-fluid w-100"
                              alt={`Program ${i}`}
                            />
                          </div>
      
                          <div className="px-4 py-2 bg-primary text-white program-rate">
                            $60.99
                          </div>
                        </div>
      
                        <div className="program-text bg-white px-4 pb-3">
                          <div className="program-text-inner">
                            <Link to="#" className="h4">
                              {i === 1
                                ? "English For Today"
                                : i === 2
                                ? "Graphics Arts"
                                : "General Science"}
                            </Link>
      
                            <p className="mt-3 mb-0">
                              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                              Donec sed purus consectetur.
                            </p>
                          </div>
                        </div>
      
                        <div className="program-teacher d-flex align-items-center border-top border-primary bg-white px-4 py-3">
                          <img
                            src="../assets/img/program-teacher.jpg"
                            className="img-fluid rounded-circle p-2 border border-primary bg-white"
                            alt="Teacher"
                            style={{ width: 70, height: 70 }}
                          />
      
                          <div className="ms-3">
                            <h6 className="mb-0 text-primary">Mary Mordern</h6>
                            <small>Arts Designer</small>
                          </div>
                        </div>
      
                        <div className="d-flex justify-content-between px-4 py-2 bg-primary rounded-bottom">
                          <small className="text-white">
                            <i className="fas fa-wheelchair me-1" /> 30 Seats
                          </small>
                          <small className="text-white">
                            <i className="fas fa-book me-1" /> 11 Lessons
                          </small>
                          <small className="text-white">
                            <i className="fas fa-clock me-1" /> 60 Hours
                          </small>
                        </div>
      
                      </div>
                    </div>
                  ))}
      
                  <div
                    className="d-inline-block text-center wow fadeIn mt-4"
                    data-wow-delay="0.1s"
                  >
                    <Link
                      to="#"
                      className="btn btn-primary px-5 py-3 text-white btn-border-radius"
                    >
                      View All Programs
                    </Link>
                  </div>
      
                </div>
              </div>
            </div>
            {/*program end */}

      {/* Events Start */}
      <div className="container-fluid events py-5 bg-light">
        <div className="container py-5">
          <div className="mx-auto text-center wow fadeIn" data-wow-delay="0.1s" style={{ maxWidth: 700 }}>
            <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
              Our Events
            </h4>
            <h1 className="mb-5 display-3">Our Upcoming Events</h1>
          </div>

          <div className="row g-5 justify-content-center">
            {[1, 2, 3].map((item) => (
              <div key={item} className="col-md-6 col-lg-6 col-xl-4 wow fadeIn">
                <div className="events-item bg-primary rounded">
                  <div className="events-inner position-relative">
                    <div className="events-img overflow-hidden rounded-circle position-relative">
                      <img src={`../assets/img/event-${item}.jpg`} className="img-fluid w-100 rounded-circle" alt={`Event ${item}`} />

                      <div className="event-overlay">
                        <a href={`../assets/img/event-${item}.jpg`} data-lightbox={`event-${item}`}>
                          <i className="fas fa-search-plus text-white fa-2x" />
                        </a>
                      </div>
                    </div>

                    <div className="px-4 py-2 bg-secondary text-white text-center events-rate">29 Nov</div>

                    <div className="d-flex justify-content-between px-4 py-2 bg-secondary">
                      <small className="text-white">
                        <i className="fas fa-calendar me-1 text-primary" /> 10:00am - 12:00pm
                      </small>
                      <small className="text-white">
                        <i className="fas fa-map-marker-alt me-1 text-primary" /> New York
                      </small>
                    </div>
                  </div>

                  <div className="events-text p-4 border border-primary bg-white border-top-0 rounded-bottom">
                    <a href="#" className="h4">
                      {item === 1
                        ? "Music & drawing workshop"
                        : item === 2
                        ? "Why need study"
                        : "Child health consciousness"}
                    </a>

                    <p className="mb-0 mt-3">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Events End */}

      {/* Blog Start */}
      <div className="container-fluid blog py-5">
        <div className="container py-5">
          <div className="mx-auto text-center wow fadeIn" data-wow-delay="0.1s" style={{ maxWidth: 600 }}>
            <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
              Latest News & Blog
            </h4>
            <h1 className="mb-5 display-3">Read Our Latest News & Blog</h1>
          </div>

          <div className="row g-5 justify-content-center">
            {[1, 2, 3].map((item) => (
              <div key={item} className="col-md-6 col-lg-6 col-xl-4 wow fadeIn">
                <div className="blog-item rounded-bottom">
                  <div className="blog-img overflow-hidden position-relative img-border-radius">
                    <img src={`../assets/img/blog-${item}.jpg`} className="img-fluid w-100" alt={`Blog ${item}`} />
                  </div>

                  <div className="d-flex justify-content-between px-4 py-3 bg-light border-bottom border-primary">
                    <small className="text-dark"><i className="fas fa-calendar me-1" /> 29 Nov 2023</small>
                    <small className="text-dark"><i className="fas fa-comment-alt me-1" /> Comments (15)</small>
                  </div>

                  <div className="blog-content d-flex align-items-center px-4 py-3 bg-light">
                    <div className="overflow-hidden rounded-circle border border-primary">
                      <img
                        src="../assets/img/program-teacher.jpg"
                        className="img-fluid rounded-circle p-2"
                        alt="Author"
                        style={{ width: 70, height: 70 }}
                      />
                    </div>
                    <div className="ms-3">
                      <h6 className="text-primary">Mary Mordern</h6>
                      <p className="text-muted">Baby Care</p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 bg-light rounded-bottom">
                    <a href="#" className="h4">
                      {item === 1
                        ? "How to pay attention to your child?"
                        : item === 2
                        ? "Play outdoor sports with your child"
                        : "How to make time for your kids?"}
                    </a>

                    <p className="mt-3 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

                    <div className="text-center">
                      <a href="#" className="btn btn-primary text-white px-4 py-2 mb-3 btn-border-radius">
                        View Details
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Blog End */}

      {/* Team Start */}
      <div className="container-fluid team py-5">
        <div className="container py-5">
          <div className="mx-auto text-center wow fadeIn" data-wow-delay="0.1s" style={{ maxWidth: 600 }}>
            <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
              Our Team
            </h4>
            <h1 className="mb-5 display-3">Meet With Our Expert Teacher</h1>
          </div>

          <div className="row g-5 justify-content-center">
            {[1, 2, 3, 4].map((member) => (
              <div key={member} className="col-md-6 col-lg-4 col-xl-3 wow fadeIn">
                <div className="team-item border border-primary img-border-radius overflow-hidden">
                  <img src={`../assets/img/team-${member}.jpg`} className="img-fluid w-100" alt={`Team ${member}`} />

                  <div className="team-icon d-flex align-items-center justify-content-center">
                    <a className="share btn btn-primary btn-md-square text-white rounded-circle me-3" href="#">
                      <i className="fas fa-share-alt" />
                    </a>
                    <a className="share-link btn btn-primary btn-md-square text-white rounded-circle me-3" href="#">
                      <i className="fab fa-facebook-f" />
                    </a>
                    <a className="share-link btn btn-primary btn-md-square text-white rounded-circle me-3" href="#">
                      <i className="fab fa-twitter" />
                    </a>
                    <a className="share-link btn btn-primary btn-md-square text-white rounded-circle" href="#">
                      <i className="fab fa-instagram" />
                    </a>
                  </div>

                  <div className="team-content text-center py-3">
                    <h4 className="text-primary">Linda Carlson</h4>
                    <p className="text-muted mb-2">English Teacher</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Team End */}

      {/* Testimonials */}
      <div className="container-fluid testimonial py-5">
        <div className="container py-5">
          <div className="mx-auto text-center wow fadeIn" data-wow-delay="0.1s" style={{ maxWidth: 700 }}>
            <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
              Our Testimonials
            </h4>
            <h1 className="mb-5 display-3">Parents Say About Us</h1>
          </div>

          <div className="owl-carousel testimonial-carousel wow fadeIn" data-wow-delay="0.3s">
            {[1, 2, 3].map((testi) => (
              <div key={testi} className="testimonial-item img-border-radius bg-light border border-primary p-4">
                <div className="p-4 position-relative">
                  <i className="fa fa-quote-right fa-2x text-primary position-absolute" style={{ top: 15, right: 15 }} />

                  <div className="d-flex align-items-center">
                    <div className="border border-primary bg-white rounded-circle">
                      <img
                        src="../assets/img/testimonial-2.jpg"
                        className="rounded-circle p-2"
                        style={{ width: 80, height: 80 }}
                        alt="Client"
                      />
                    </div>

                    <div className="ms-4">
                      <h4 className="text-dark">Client Name</h4>
                      <p className="m-0 pb-3">Profession</p>

                      <div className="d-flex pe-5">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className="fas fa-star text-primary" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-top border-primary mt-4 pt-3">
                    <p className="mb-0">
                      Lorem Ipsum is simply dummy text of the printing industry.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Testimonials End */}
    </>
  );
};

export default Home;
