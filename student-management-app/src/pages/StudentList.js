import React from "react";
import { Link } from "react-router-dom";

function StudentList({ students, setStudents }) {

    const handleDelete = (id) => {
        setStudents(students.filter((s) => s.id !== id));
    };

    return (
        <div>
            <h2>Student List</h2>

            {students.length === 0 ? (
                <p>No students added yet.</p>
            ) : (
                <ul>
                    {students.map((s) => (
                        <li key={s.id}>
                            {s.name} - {s.email}
                            {"  "}

                            <Link to={`/edit/${s.id}`}>
                                Edit
                            </Link>

                            {" | "}

                            <button onClick={() => handleDelete(s.id)}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default StudentList;