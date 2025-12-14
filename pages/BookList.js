import React, { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

export default function BookList() {
  const [books, setBooks] = useState([]);

  const loadBooks = async () => {
    const res = await api.get("/allbooks");
    setBooks(res.data);
  };

  const deleteBook = async (id) => {
    await api.post(`/deleteBook/${id}`);
    loadBooks();
  };

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div style={{ padding: 20, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <h2 style={{ textAlign: "center", color: "#333" }}>📚 Online Library</h2>

      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <Link to="/add" style={{ backgroundColor: "#4a90e2", color: "white", padding: "10px 20px", textDecoration: "none", borderRadius: "5px" }}>➕ Add New Book</Link>
      </div>

      {books.length === 0 ? (
        <p style={{ textAlign: "center", color: "#666" }}>No books available</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {books.map((b) => (
            <div key={b._id} style={{ backgroundColor: "white", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", padding: "20px" }}>
              <h3 style={{ marginTop: 0, color: "#333" }}>{b.booktitle}</h3>
              <p><strong>Year:</strong> {b.PubYear}</p>
              <p><strong>Author:</strong> {b.author}</p>
              <p><strong>Topic:</strong> {b.Topic}</p>
              <p><strong>Format:</strong> {b.formate}</p>
              <div style={{ marginTop: "10px" }}>
                <Link to={`/edit/${b._id}`} style={{ backgroundColor: "#ffa500", color: "white", padding: "5px 10px", textDecoration: "none", borderRadius: "3px", marginRight: "10px" }}>Edit</Link>
                <button onClick={() => deleteBook(b._id)} style={{ backgroundColor: "#dc143c", color: "white", border: "none", padding: "5px 10px", borderRadius: "3px", cursor: "pointer" }}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
