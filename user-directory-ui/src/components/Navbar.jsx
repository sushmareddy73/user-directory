import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 16, background: "#222" }}>
      <Link to="/" style={{ color: "#fff", marginRight: 16 }}>List</Link>
      <Link to="/add" style={{ color: "#fff" }}>Add</Link>
    </nav>
  );
}
