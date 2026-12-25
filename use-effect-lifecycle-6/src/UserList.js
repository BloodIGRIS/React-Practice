import React, { useState, useEffect } from "react";

function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        // Fetch from fake API
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => setUsers(data))
            .catch((err) => console.error("Error fetching data:", err));
    }, []); // Run once

    return (
        <div>
            <h2>User List (API Fetch)</h2>

            {users.length === 0 ? (
                <p>Loading users...</p>
            ) : (
                <ul>
                    {users.map((u) => (
                        <li key={u.id}>
                            {u.name} - {u.email}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default UserList;