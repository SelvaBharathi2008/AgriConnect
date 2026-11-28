import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <ul className="nav">

        <h1 className="heading">Training MERN</h1>

        <li className="list"><Link to="/">Home</Link></li>
        <li className="list"><Link to="/dashboard">Dashboard</Link></li>
        <li className="list"><Link to="/about">About</Link></li>
        <li className="list"><Link to="/contact">Contact</Link></li>
        <li className="list"><Link to="/service">Service</Link></li>
        <li className="list"><Link to="/props">Props</Link></li>
        <li className="list"><Link to="/counter">Counter</Link></li>
        <li className="list"><Link to="/effect">Effect</Link></li>
        <li className="list"><Link to="/userdata">Fetch API</Link></li>
        <li className="list"><Link to="/reducer">Reducer</Link></li>
        <li className="list"><Link to="/course">Course</Link></li>
        <li className="list"><Link to="/student">Student</Link></li>

        <li className="list"><Link to="/login">Login</Link></li>

      </ul>
    </nav>
  );
};

export default Navbar;