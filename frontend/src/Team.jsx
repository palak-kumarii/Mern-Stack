import React from "react";
import { Link } from "react-router-dom";

const Team = () => {
  const teamMembers = [
    { img: "team-1.jpg", name: "Linda Carlson", role: "English Teacher" },
    { img: "team-2.jpg", name: "John Doe", role: "Math Teacher" },
    { img: "team-3.jpg", name: "Jane Smith", role: "Science Teacher" },
    { img: "team-4.jpg", name: "Mark Wilson", role: "History Teacher" },
  ];

  const socialIcons = [
    { icon: "fas fa-share-alt", link: "#" },
    { icon: "fab fa-facebook-f", link: "#" },
    { icon: "fab fa-twitter", link: "#" },
    { icon: "fab fa-instagram", link: "#" },
  ];

  return (
    <>
      {/* Page Header Start */}
      <div className="container-fluid page-header py-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center py-5">
          <h1 className="display-2 text-white mb-4">Our Team</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="#">Pages</Link>
              </li>
              <li className="breadcrumb-item text-white" aria-current="page">
                Our Team
              </li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      {/* Team Start */}
      <div className="container-fluid team py-5">
        <div className="container py-5">
          <div className="mx-auto text-center wow fadeIn" data-wow-delay="0.1s" style={{ maxWidth: 600 }}>
            <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
              Our Team
            </h4>
            <h1 className="mb-5 display-3">Meet With Our Expert Teachers</h1>
          </div>

          <div className="row g-5 justify-content-center">
            {teamMembers.map((member, index) => (
              <div key={index} className="col-md-6 col-lg-4 col-xl-3 wow fadeIn" data-wow-delay={`${0.1 + index * 0.2}s`}>
                <div className="team-item border border-primary img-border-radius overflow-hidden">
                  <img src={`assets/img/${member.img}`} className="img-fluid w-100" alt={member.name} />
                  <div className="team-icon d-flex align-items-center justify-content-center">
                    {socialIcons.map((social, i) => (
                      <a
                        key={i}
                        className="btn btn-primary btn-md-square text-white rounded-circle me-3"
                        href={social.link}
                        aria-label={`Visit ${member.name}'s social link`}
                      >
                        <i className={social.icon}></i>
                      </a>
                    ))}
                  </div>
                  <div className="team-content text-center py-3">
                    <h4 className="text-primary">{member.name}</h4>
                    <p className="text-muted mb-2">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Team End */}
    </>
  );
};

export default Team;
