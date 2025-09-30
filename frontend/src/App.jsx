import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import About from "./About";
import Service from "./Service";
import Program from "./Program";
import Event from "./Event";
import Blog from "./Blog";
import Team from "./Team";
import Testimonial from "./Testimonial";
import NotFound from "./NotFound";
import Contact from "./Contact";

import Master from "./Layout/Master";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Master />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="service" element={<Service />} />
          <Route path="program" element={<Program />} />
          <Route path="event" element={<Event />} />
          <Route path="blog" element={<Blog />} />
          <Route path="team" element={<Team />} />
          <Route path="testimonial" element={<Testimonial />} />
          <Route path="notfound" element={<NotFound />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
