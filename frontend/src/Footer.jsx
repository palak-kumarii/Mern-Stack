import React from "react";

const Footer = () => {
  return (
    <>
      {/* Footer Start */}
      <div className="container-fluid footer py-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container py-5">
          <div className="row g-5">

            {/* BabyCare & Newsletter */}
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="footer-item">
                <h2 className="fw-bold mb-3">
                  <span className="text-primary mb-0">Baby</span>
                  <span className="text-secondary">Care</span>
                </h2>
                <p className="mb-4">
                  There cursus massa at urnaaculis estieSed aliquamellus vitae ultrs
                  condmentum leo massamollis its estiegittis miristum.
                </p>

                <div className="border border-primary p-3 rounded bg-light">
                  <h5 className="mb-3">Newsletter</h5>

                  <div
                    className="position-relative mx-auto border border-primary rounded"
                    style={{ maxWidth: 400 }}
                  >
                    <input
                      className="form-control border-0 w-100 py-3 ps-4 pe-5"
                      type="text"
                      placeholder="Your email"
                    />

                    <button
                      type="button"
                      className="btn btn-primary py-2 position-absolute top-0 end-0 mt-2 me-2 text-white"
                    >
                      SignUp
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="footer-item">
                <div
                  className="d-flex flex-column p-4 ps-5 text-dark border border-primary"
                  style={{ borderRadius: "50% 20% / 10% 40%" }}
                >
                  <p>Monday: 8am to 5pm</p>
                  <p>Tuesday: 8am to 5pm</p>
                  <p>Wednesday: 8am to 5pm</p>
                  <p>Thursday: 8am to 5pm</p>
                  <p>Friday: 8am to 5pm</p>
                  <p>Saturday: 8am to 5pm</p>
                  <p className="mb-0">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Location & Social */}
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="footer-item">
                <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
                  LOCATION
                </h4>

                <div className="d-flex flex-column align-items-start">
                  <a href="#" className="text-body mb-4">
                    <i className="fa fa-map-marker-alt text-primary me-2" /> 
                    104 North tower New York, USA
                  </a>

                  <a href="#" className="text-start rounded-0 text-body mb-4">
                    <i className="fa fa-phone-alt text-primary me-2" /> 
                    (+012) 3456 7890 123
                  </a>

                  <a href="#" className="text-start rounded-0 text-body mb-4">
                    <i className="fas fa-envelope text-primary me-2" /> 
                    exampleemail@gmail.com
                  </a>

                  <a href="#" className="text-start rounded-0 text-body mb-4">
                    <i className="fa fa-clock text-primary me-2" /> 
                    26/7 Hours Service
                  </a>

                  <div className="footer-icon d-flex">
                    <a className="btn btn-primary btn-sm-square me-3 rounded-circle text-white" href="">
                      <i className="fab fa-facebook-f" />
                    </a>
                    <a className="btn btn-primary btn-sm-square me-3 rounded-circle text-white" href="">
                      <i className="fab fa-twitter" />
                    </a>
                    <a className="btn btn-primary btn-sm-square me-3 rounded-circle text-white" href="#">
                      <i className="fab fa-instagram" />
                    </a>
                    <a className="btn btn-primary btn-sm-square rounded-circle text-white" href="#">
                      <i className="fab fa-linkedin-in" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Gallery */}
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="footer-item">
                <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
                  OUR GALLERY
                </h4>

                <div className="row g-2">
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <div className="col-4" key={num}>
                      <div className="footer-gallery-img rounded-circle border border-primary overflow-hidden">
                        <img
                          src={`/assets/img/galary-${num}.jpg`}
                          className="img-fluid"
                          alt={`Gallery ${num}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
      {/* Footer End */}
    </>
  );
};

export default Footer;
