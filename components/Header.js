import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div style={{ background: "#4a90e2", color: "white", padding: "20px", textAlign: "center" }}>
      <h1 style={{ margin: 0 }}>📖 Online Library</h1>
      <nav style={{ marginTop: "10px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none", margin: "0 10px" }}>Home</Link>
        <Link to="/add" style={{ color: "white", textDecoration: "none", margin: "0 10px" }}>Add Book</Link>
      </nav>
    </div>
  );
}
