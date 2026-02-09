import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className ="navbar">
      <h1>🏨 Hotel Booking</h1>
      <Link to="/">Home</Link>
    </nav>
  );
};

export default Navbar;
