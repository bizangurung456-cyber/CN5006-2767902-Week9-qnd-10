import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate, useParams, Link } from "react-router-dom";

export default function BookForm() {
  const [form, setForm] = useState({
    booktitle: "",
    PubYear: "",
    author: "",
    Topic: "",
    formate: "Electronic"
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      api.get(`/getbook/${id}`).then((res) => {
        setForm(res.data);
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.booktitle.trim()) {
      alert("Book title is required");
      return;
    }

    if (id) {
      await api.post(`/updatebook/${id}`, form);
      alert("Book updated");
    } else {
      await api.post("/addbooks", form);
      alert("Book added");
    }

    navigate("/");
  };

  return (
    <div style={{ padding: 20, backgroundColor: "#f5f5f5", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", width: "100%", maxWidth: "500px" }}>
        <h2 style={{ textAlign: "center", color: "#333", marginBottom: "20px" }}>{id ? "Edit Book" : "Add Book"}</h2>

        <Link to="/" style={{ color: "#4a90e2", textDecoration: "none", fontSize: "16px", marginBottom: "20px", display: "inline-block" }}>⬅ Back</Link>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>Book Title</label>
            <input
              name="booktitle"
              placeholder="Book Title"
              value={form.booktitle}
              onChange={handleChange}
              style={{ width: "100%", padding: "10px", border: "1px solid #ccc", borderRadius: "4px", fontSize: "16px" }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>Publication Year</label>
            <input
              name="PubYear"
              placeholder="Publication Year"
              value={form.PubYear}
              onChange={handleChange}
              style={{ width: "100%", padding: "10px", border: "1px solid #ccc", borderRadius: "4px", fontSize: "16px" }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>Author</label>
            <input
              name="author"
              placeholder="Author"
              value={form.author}
              onChange={handleChange}
              style={{ width: "100%", padding: "10px", border: "1px solid #ccc", borderRadius: "4px", fontSize: "16px" }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>Topic</label>
            <input
              name="Topic"
              placeholder="Topic"
              value={form.Topic}
              onChange={handleChange}
              style={{ width: "100%", padding: "10px", border: "1px solid #ccc", borderRadius: "4px", fontSize: "16px" }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>Format</label>
            <select
              name="formate"
              value={form.formate}
              onChange={handleChange}
              style={{ width: "100%", padding: "10px", border: "1px solid #ccc", borderRadius: "4px", fontSize: "16px" }}
            >
              <option value="Electronic">Electronic</option>
              <option value="Hard Copy">Hard Copy</option>
            </select>
          </div>

          <button type="submit" style={{ width: "100%", padding: "12px", backgroundColor: "#4a90e2", color: "white", border: "none", borderRadius: "4px", fontSize: "16px", cursor: "pointer" }}>
            {id ? "Update" : "Add"}
          </button>
        </form>
      </div>
    </div>
  );
}
