import React from "react";
import { Link } from "react-router-dom";

const Service = () => {
  const services = [
    {
      icon: "fas fa-gamepad",
      title: "Study & Game",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus, culpa qui officiis animi Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    },
    {
      icon: "fas fa-sort-alpha-down",
      title: "A to Z Programs",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus, culpa qui officiis animi Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    },
    {
      icon: "fas fa-users",
      title: "Expert Teacher",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus, culpa qui officiis animi Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    },
    {
      icon: "fas fa-user-nurse",
      title: "Mental Health",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus, culpa qui officiis animi Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    },
  ];

  return (
    <>
      {/* Page Header Start */}
      <div
        className="container-fluid page-header py-5 wow fadeIn"
        data-wow-delay="0.1s"
      >
        <div className="container text-center py-5">
          <h1 className="display-2 text-white mb-4">Services</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="#">Pages</Link>
              </li>
              <li className="breadcrumb-item text-white" aria-current="page">
                Services
              </li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      {/* Service Start */}
      <div className="container-fluid service py-5">
        <div className="container py-5">
          <div
            className="mx-auto text-center wow fadeIn"
            data-wow-delay="0.1s"
            style={{ maxWidth: 700 }}
          >
            <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
              What We Do
            </h4>
            <h1 className="mb-5 display-3">
              Thanks To Get Started With Our School
            </h1>
          </div>

          <div className="row g-5">
            {services.map((service, index) => (
              <div
                key={index}
                className="col-md-6 col-lg-6 col-xl-3 wow fadeIn"
                data-wow-delay={`${0.1 + index * 0.2}s`}
              >
                <div className="text-center border-primary border bg-white service-item">
                  <div className="service-content d-flex align-items-center justify-content-center p-4">
                    <div className="service-content-inner">
                      <div className="p-4">
                        <i className={`${service.icon} fa-6x text-primary`} />
                      </div>
                      <Link to="#" className="h4">
                        {service.title}
                      </Link>
                      <p className="my-3">{service.description}</p>
                      <Link
                        to="#"
                        className="btn btn-primary text-white px-4 py-2 my-2 btn-border-radius"
                      >
                        Read More
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Service End */}
    </>
  );
};

export default Service;
