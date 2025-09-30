import React from "react";
import { Link } from "react-router-dom";

const Event = () => {
  const events = [
    {
      img: "event-1.jpg",
      title: "Music & Drawing Workshop",
      date: "29 Nov",
      time: "10:00am - 12:00pm",
      location: "New York",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed purus consectetur.",
    },
    {
      img: "event-2.jpg",
      title: "Why Need Study",
      date: "29 Nov",
      time: "10:00am - 12:00pm",
      location: "New York",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed purus consectetur.",
    },
    {
      img: "event-3.jpg",
      title: "Child Health Consciousness",
      date: "29 Nov",
      time: "10:00am - 12:00pm",
      location: "New York",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed purus consectetur.",
    },
  ];

  return (
    <>
      {/* Page Header Start */}
      <div className="container-fluid page-header py-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center py-5">
          <h1 className="display-2 text-white mb-4">Events</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/pages">Pages</Link>
              </li>
              <li className="breadcrumb-item text-white" aria-current="page">
                Events
              </li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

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
            {events.map((event, idx) => (
              <div key={idx} className="col-md-6 col-lg-6 col-xl-4 wow fadeIn" data-wow-delay={`${0.1 + idx * 0.2}s`}>
                <div className="events-item bg-primary rounded">
                  <div className="events-inner position-relative">
                    <div className="events-img overflow-hidden position-relative img-border-radius">
                      <img src={`assets/img/${event.img}`} className="img-fluid w-100" alt={event.title} />
                      <div className="event-overlay">
                        <a href={`assets/img/${event.img}`} data-lightbox={`event-${idx}`}>
                          <i className="fas fa-search-plus text-white fa-2x" />
                        </a>
                      </div>
                    </div>
                    <div className="px-4 py-2 bg-secondary text-white text-center events-rate">
                      {event.date}
                    </div>
                    <div className="d-flex justify-content-between px-4 py-2 bg-secondary">
                      <small className="text-white">
                        <i className="fas fa-calendar me-1 text-primary" /> {event.time}
                      </small>
                      <small className="text-white">
                        <i className="fas fa-map-marker-alt me-1 text-primary" /> {event.location}
                      </small>
                    </div>
                  </div>
                  <div className="events-text p-4 border border-primary bg-white border-top-0 rounded-bottom">
                    <Link to="/event-details" className="h4">
                      {event.title}
                    </Link>
                    <p className="mb-0 mt-3">{event.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Events End */}
    </>
  );
};

export default Event;
