import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return <div>
    <Navbar/>
    
    <Outlet/>   {/* it is used to render children routes */}
  </div>;
};

export default Layout;
