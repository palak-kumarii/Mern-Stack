import React from "react";
import { Link } from "react-router-dom";

const Blog = () => {
  const blogs = [
    {
      img: "blog-1.jpg",
      authorImg: "program-teacher.jpg",
      authorName: "Mary Mordern",
      category: "Baby Care",
      title: "How to pay attention to your child?",
      link: "/blog/how-to-pay-attention-to-your-child",
      date: "29 Nov 2023",
      comments: 15,
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed purus.",
    },
    {
      img: "blog-2.jpg",
      authorImg: "program-teacher.jpg",
      authorName: "Mary Mordern",
      category: "Baby Care",
      title: "Play outdoor sports with your child",
      link: "/blog/play-outdoor-sports-with-your-child",
      date: "29 Nov 2023",
      comments: 15,
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed purus.",
    },
    {
      img: "blog-3.jpg",
      authorImg: "program-teacher.jpg",
      authorName: "Mary Mordern",
      category: "Baby Care",
      title: "How to make time for your kids?",
      link: "/blog/how-to-make-time-for-your-kids",
      date: "29 Nov 2023",
      comments: 15,
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed purus.",
    },
  ];

  return (
    <>
      {/* Page Header Start */}
      <div className="container-fluid page-header py-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container text-center py-5">
          <h1 className="display-2 text-white mb-4">Our Blog</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="#">Pages</Link>
              </li>
              <li className="breadcrumb-item text-white" aria-current="page">
                Our Blog
              </li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}

      {/* Blog Start */}
      <div className="container-fluid blog py-5">
        <div className="container py-5">
          <div
            className="mx-auto text-center wow fadeIn"
            data-wow-delay="0.1s"
            style={{ maxWidth: 600 }}
          >
            <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
              Latest News &amp; Blog
            </h4>
            <h1 className="mb-5 display-3">Read Our Latest News &amp; Blog</h1>
          </div>

          <div className="row g-5 justify-content-center">
            {blogs.map((blog, index) => (
              <div
                key={index}
                className="col-md-6 col-lg-6 col-xl-4 wow fadeIn"
                data-wow-delay={`${0.1 + index * 0.2}s`}
              >
                <div className="blog-item rounded-bottom">
                  <div className="blog-img overflow-hidden position-relative img-border-radius">
                    {blog.img ? (
                      <img src={`assets/img/${blog.img}`} className="img-fluid w-100" alt={blog.title} />
                    ) : (
                      <div className="bg-secondary text-white w-100" style={{ height: 250 }}>
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="d-flex justify-content-between px-4 py-3 bg-light border-bottom border-primary blog-date-comments">
                    <small className="text-dark">
                      <i className="fas fa-calendar me-1 text-dark" /> {blog.date}
                    </small>
                    <small className="text-dark">
                      <i className="fas fa-comment-alt me-1 text-dark" /> Comments ({blog.comments})
                    </small>
                  </div>

                  <div className="blog-content d-flex align-items-center px-4 py-3 bg-light">
                    <div className="overflow-hidden rounded-circle rounded-top border border-primary">
                      {blog.authorImg ? (
                        <img
                          src={`assets/img/${blog.authorImg}`}
                          className="img-fluid rounded-circle p-2 rounded-top"
                          alt={blog.authorName}
                          style={{ width: 70, height: 70, borderStyle: "dotted", borderColor: "var(--bs-primary)" }}
                        />
                      ) : (
                        <div
                          className="bg-secondary text-white d-flex align-items-center justify-content-center"
                          style={{ width: 70, height: 70, borderRadius: "50%" }}
                        >
                          No Image
                        </div>
                      )}
                    </div>
                    <div className="ms-3">
                      <h6 className="text-primary">{blog.authorName}</h6>
                      <p className="text-muted">{blog.category}</p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 bg-light rounded-bottom">
                    <div className="blog-text-inner">
                      <Link to={blog.link} className="h4">
                        {blog.title}
                      </Link>
                      <p className="mt-3 mb-4">{blog.desc}</p>
                    </div>
                    <div className="text-center">
                      <Link to={blog.link} className="btn btn-primary text-white px-4 py-2 mb-3 btn-border-radius">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Blog End */}
    </>
  );
};

export default Blog;
