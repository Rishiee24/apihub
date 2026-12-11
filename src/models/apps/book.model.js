import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        author: {
            type: String,
            required: true,
            trim: true,
        },
        year: {
            type: Number,
        },
        genre: {
            type: String,
            trim: true,
        },
    },
    { timestamps: true }
);

export const Book = mongoose.model("Book", bookSchema);