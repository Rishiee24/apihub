import { Router } from "express";
import { getBooks, createBook } from "../../controllers/apps/book.controller.js";

const router = Router();

router.route("/").get(getBooks).post(createBook);

// Add routes for /:id for update and delete
// router.route("/:id").get(getBookById).patch(updateBook).delete(deleteBook);

export default router;