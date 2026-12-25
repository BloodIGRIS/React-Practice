import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import StudentList from "./pages/StudentList";
import StudentForm from "./pages/StudentForm";

function App() {
    const [students, setStudents] = useState([]);

    return (
        <BrowserRouter>
            <NavBar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route
                    path="/students"
                    element={
                        <StudentList
                            students={students}
                            setStudents={setStudents}
                        />
                    }
                />

                <Route
                    path="/add"
                    element={
                        <StudentForm
                            students={students}
                            setStudents={setStudents}
                        />
                    }
                />

                <Route
                    path="/edit/:id"
                    element={
                        <StudentForm
                            students={students}
                            setStudents={setStudents}
                        />
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;