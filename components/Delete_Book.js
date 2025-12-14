import React from "react";
import axios from 'axios';
import { useParams, useNavigate } from "react-router-dom";

export default function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  let url = "http://localhost:5000/";

  const deleteBook = () => {
    axios.post(url + 'deleteBook/' + id)
      .then(res => {
        console.log(res.data);
        navigate('/DisplayBooksF1');
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={{ marginTop: 10 }}>
      <h3>Delete Book</h3>
      <p>Are you sure you want to delete this book?</p>
      <button onClick={deleteBook} className="btn btn-danger">Delete</button>
      <button onClick={() => navigate('/DisplayBooksF1')} className="btn btn-secondary" style={{ marginLeft: 10 }}>Cancel</button>
    </div>
  );
}
