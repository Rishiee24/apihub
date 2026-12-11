import { Book } from "../models/apps/book.model.js";
import { ApiResponse } from "../utils/api-response.js"; // Adjust path based on project structure
import { ApiError } from "../utils/api-error.js";

// @desc    Get all books
// @route   GET /api/v1/books
export const getBooks = async (req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json(new ApiResponse(200, books, "Books fetched successfully"));
    } catch (error) {
        throw new ApiError(500, "Failed to fetch books");
    }
};

// @desc    Create a new book
// @route   POST /api/v1/books
export const createBook = async (req, res) => {
    const { title, author, year, genre } = req.body;
    if (!title || !author) {
        throw new ApiError(400, "Title and author are required");
    }
    try {
        const book = await Book.create({ title, author, year, genre });
        res.status(201).json(new ApiResponse(201, book, "Book created successfully"));
    } catch (error) {
        throw new ApiError(500, "Failed to create book");
    }
};

// You'll need to add updateBook and deleteBook following similar patterns.
// Check the todo controller for exact response wrappers and error handling.