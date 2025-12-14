import mongoose from "mongoose";

const BookSchema = new mongoose.Schema({
  booktitle: {
    type: String,
    required: true,
    trim: true
  },
  PubYear: {
    type: Number
  },
  author: {
    type: String,
    trim: true
  },
  Topic: {
    type: String,
    trim: true
  },
  formate: {
    type: String,
    enum: ["Electronic", "Hard Copy"],
    default: "Electronic"
  }
});

export default mongoose.model("bookmodel", BookSchema, "BookCollection2");
