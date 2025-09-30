import React from "react";
import { Link } from "react-router-dom";

const Testimonial = () => {
  const testimonials = [
    {
      img: "testimonial-2.jpg",
      name: "Client Name",
      profession: "Profession",
      text: "Lorem Ipsum is simply dummy text of the printing Ipsum has been the industry's standard dummy text ever since the 1500s,"
    },
    {
      img: "testimonial-2.jpg",
      name: "Client Name",
      profession: "Profession",
      text: "Lorem Ipsum is simply dummy text of the printing Ipsum has been the industry's standard dummy text ever since the 1500s,"
    },
    {
      img: "testimonial-2.jpg",
      name: "Client Name",
      profession: "Profession",
      text: "Lorem Ipsum is simply dummy text of the printing Ipsum has been the industry's standard dummy text ever since the 1500s,"
    }
  ];

  return (
    <>
      {/* Page Header Start */}
      <div className="container-fluid page-header py-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center py-5">
          <h1 className="display-2 text-white mb-4">Testimonial</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="#">Pages</Link>
              </li>
              <li className="breadcrumb-item text-white" aria-current="page">
                Testimonial
              </li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      {/* Testimonial Start */}
      <div className="container-fluid testimonial py-5">
        <div className="container py-5">
          <div
            className="mx-auto text-center wow fadeIn"
            data-wow-delay="0.1s"
            style={{ maxWidth: 700 }}
          >
            <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
              Our Testimonials
            </h4>
            <h1 className="mb-5 display-3">Parents Say About Us</h1>
          </div>

          <div className="owl-carousel testimonial-carousel wow fadeIn" data-wow-delay="0.3s">
            {testimonials.map((t, index) => (
              <div
                key={index}
                className="testimonial-item img-border-radius bg-light border border-primary p-4"
              >
                <div className="p-4 position-relative">
                  <i
                    className="fa fa-quote-right fa-2x text-primary position-absolute"
                    style={{ top: 15, right: 15 }}
                  ></i>
                  <div className="d-flex align-items-center">
                    <div className="border border-primary bg-white rounded-circle d-flex align-items-center justify-content-center">
                      <img
                        src={`assets/img/${t.img}`}
                        className="rounded-circle p-2"
                        style={{
                          width: 80,
                          height: 80,
                          borderStyle: "dotted",
                          borderColor: "var(--bs-primary)"
                        }}
                        alt={t.name}
                      />
                    </div>
                    <div className="ms-4">
                      <h4 className="text-dark">{t.name}</h4>
                      <p className="m-0 pb-3">{t.profession}</p>
                      <div className="d-flex">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className="fas fa-star text-primary"></i>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="border-top border-primary mt-4 pt-3">
                    <p className="mb-0">{t.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Testimonial End */}
    </>
  );
};

export default Testimonial;
