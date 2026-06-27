import React, { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "../../components/Navbar";
// import Home from "../../pages/Home";
// import About from "../../pages/About";
// import Careers from "../../pages/Careers";
// import NotFound from "../../pages/NotFound";

const Home = lazy(() => import("../../pages/Home"));
const About = lazy(() => import("../../pages/About"));
const Careers = lazy(() => import("../../pages/Careers"));
const NotFound = lazy(() => import("../../pages/NotFound"));

const Routing1 = () => {
  return (
    <div>
      <Suspense fallback={<h1 className="text-9xl">Loading....</h1>}>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </Suspense>
    </div>
  );
};

export default Routing1;
