import React from "react";
import "./NavBar.css";

function NavBar() {
    return (
        <div className="navbar">
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
        </div>
    );
}

export default NavBar;