import express from "express";
import cors from "cors";
import connectDB from "./MongoDBConnect.js";
import Books from "./BooksSchema.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.send("✅ Online Library Backend is running");
});

app.get("/allbooks", async (req, res) => {
  try {
    const books = await Books.find().sort({ _id: -1 });
    return res.json(books);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.get("/getbook/:id", async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });
    return res.json(book);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.post("/addbooks", async (req, res) => {
  try {
    const newBook = new Books(req.body);
    await newBook.save();
    return res.status(200).json({ message: "Book added successfully" });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

app.post("/updatebook/:id", async (req, res) => {
  try {
    const updated = await Books.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ error: "Book not found" });

    return res.json({ message: "Book updated successfully", book: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.post("/deleteBook/:id", async (req, res) => {
  try {
    const deleted = await Books.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Book not found" });
    return res.status(200).send("Book Deleted");
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

(async () => {
  await connectDB();
  app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
})();
