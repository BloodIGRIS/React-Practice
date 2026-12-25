import React, { useState } from "react";
import "./Form.css";

function RegistrationForm() {
    const [name, setName] = useState("");

    return (
        <div className="form-container">
            <h2>Registration Form</h2>

            <input
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="email"
                placeholder="Enter Email"
            />

            <input
                type="password"
                placeholder="Enter Password"
            />

            <button>Register</button>
        </div>
    );
}

export default RegistrationForm;