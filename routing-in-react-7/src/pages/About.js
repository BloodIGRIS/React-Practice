// import React from "react";

// function About() {
//     return <h2>About Us: This is a React Router demo</h2>;
// }

// export default About;

import React from "react";
import { Link, Routes, Route } from "react-router-dom";

function Company() {
    return <p>Our company is awesome 🚀</p>;
}

function Team() {
    return <p>Meet our amazing team 󰠁󰞵</p>;
}

function About() {
    return (
        <div>
            <h2>About Us</h2>

            <nav>
                <Link to="company">Company</Link> |{" "}
                <Link to="team">Team</Link>
            </nav>

            <Routes>
                <Route path="company" element={<Company />} />
                <Route path="team" element={<Team />} />
            </Routes>
        </div>
    );
}

export default About;