import { useEffect, useState } from "react";
import { getUsers } from "../API/usersApi";

export default function ListUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getUsers()
      .then(res => setUsers(res.data))
      .catch(() => setError("Failed to load users"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (users.length === 0) return <p>No users found.</p>;

  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Name</th><th>Age</th><th>City</th><th>State</th><th>Pincode</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u.id}>
            <td>{u.name}</td>
            <td>{u.age}</td>
            <td>{u.city}</td>
            <td>{u.state}</td>
            <td>{u.pincode}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
