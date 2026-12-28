// Importing Essentials 
const express = require("express");
const noteValidationMiddleware = require("../middlewares/validateNote");
const noteController = require("../controllers/note.controller");
const router = express.Router();

// Api routes
router.get("/", noteController.getAllNotes);
router.get("/:id", noteController.getNoteById);
router.get("/category", noteController.getNoteByCategory);
router.post("/", noteValidationMiddleware, noteController.createNote);
router.put("/:id", noteValidationMiddleware, noteController.updateNote);
router.delete("/:id", noteController.deleteNote);

// Exporting essentials
module.exports = router;
