import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "../../pages/Layout";
import Home from "../../pages/Home";
import About from "../../pages/About";
import Careers from "../../pages/Careers";
import NotFound from "../../pages/NotFound";

let myRoutes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/careers",
        element: <Careers />,
      },
      {
        path: "/*",
        element: <NotFound />,
      },
    ],
  },
]);
const Routing2 = () => {
  return (
    <div>
      <RouterProvider router={myRoutes}></RouterProvider>
    </div>
  );
};

export default Routing2;
