import React, { useState } from "react";
import axios from "axios";

function AddUser() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const newUser = { name, email };

        axios.post("https://jsonplaceholder.typicode.com/users", newUser)
            .then((res) => {
                console.log(res.data);
                setMessage("User added successfully (mock)!");
                setName("");
                setEmail("");
            })
            .catch((err) => {
                console.error("Error adding user:", err);
                setMessage("Error adding user!");
            });
    };

    return (
        <div>
            <h2>Add User</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">Add User</button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
}

export default AddUser;