import React, { useEffect, useState } from "react";
import axios from 'axios';
import DisplayData from "./DisplayData";

export default function FncDisplayBooks() {
  const [books, setBooks] = useState([]);
  let url = "http://localhost:5000/";

  useEffect(() => {
    axios.get(url + 'allbooks')
      .then(res => {
        setBooks(res.data);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ marginTop: 10 }}>
      <h3>All Books</h3>
      <DisplayData books={books} />
    </div>
  );
}
