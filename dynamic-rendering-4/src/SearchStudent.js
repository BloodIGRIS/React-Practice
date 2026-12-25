import React, { useState } from "react";

function SearchStudent() {
  const [search, setSearch] = useState("");
  const students = [
    "Amit", "Pooja", "Rahul", "Sneha", "Ravi", "Priya"
  ];

  // filter the list based on search term
  const filteredStudents = students.filter((student) =>
    student.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Search Student</h2>
      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {filteredStudents.map((student, index) => (
          <li key={index}>{student}</li>
        ))}
      </ul>
    </div>
  );
}

export default SearchStudent;
