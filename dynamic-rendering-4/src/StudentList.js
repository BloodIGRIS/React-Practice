import React from "react";

function StudentList() {
  const students = [
    { id: 1, name: "Parth" },
    { id: 2, name: "Pooja" },
    { id: 3, name: "Rahul" },
    { id: 4, name: "Sneha" },
  ];

  return (
    <div>
      <h2>Student List</h2>
      <ul>
        {students.map((student) => (
          <li key={student.id}>{student.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
