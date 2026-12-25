import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        // Fetch users when component loads
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then((res) => setUsers(res.data))
            .catch((err) => console.error("Error fetching users:", err));
    }, []);

    return (
        <div>
            <h2>User List</h2>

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