import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/Form.css";

function StudentForm({ students, setStudents }) {

    const { id } = useParams();
    const navigate = useNavigate();

    const editingStudent = students.find(
        (s) => s.id === parseInt(id)
    );

    const [name, setName] = useState(
        editingStudent ? editingStudent.name : ""
    );

    const [email, setEmail] = useState(
        editingStudent ? editingStudent.email : ""
    );

    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !email.includes("@")) {
            setError("Please enter a valid name and email.");
            return;
        }

        if (editingStudent) {
            // Update existing student
            setStudents(
                students.map((s) =>
                    s.id === editingStudent.id
                        ? { ...s, name, email }
                        : s
                )
            );
        } else {
            // Add new student
            const newStudent = {
                id: Date.now(),
                name,
                email
            };

            setStudents([...students, newStudent]);
        }

        navigate("/students");
    };

    return (
        <div>
            <h2>
                {editingStudent ? "Edit Student" : "Add Student"}
            </h2>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <form className="form-container" onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button type="submit">
                    {editingStudent ? "Update" : "Add"}
                </button>

            </form>
        </div>
    );
}

export default StudentForm;