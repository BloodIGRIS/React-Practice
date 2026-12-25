import React from "react";
import { Link } from "react-router-dom";
import "../styles/NavBar.css";

function NavBar() {
    return (
        <nav className="navbar">
            <Link to="/">Home</Link>
            <Link to="/students">Students</Link>
            <Link to="/add">Add Student</Link>
        </nav>
    );
}

export default NavBar;