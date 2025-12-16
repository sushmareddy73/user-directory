import { useState } from "react";
import { addUser } from "../API/usersApi";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const [form, setForm] = useState({
    name: "", age: "", city: "", state: "", pincode: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();

    if (form.name.length < 2) return setError("Name too short");

    try {
      await addUser({ ...form, age: Number(form.age) });
      alert("User created successfully");
      navigate("/");
    } catch {
      setError("Failed to create user");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add User</h2>
      {error && <p>{error}</p>}

      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="age" type="number" placeholder="Age" onChange={handleChange} required />
      <input name="city" placeholder="City" onChange={handleChange} required />
      <input name="state" placeholder="State" onChange={handleChange} required />
      <input name="pincode" placeholder="Pincode" onChange={handleChange} required />

      <button type="submit">Save</button>
    </form>
  );
}
