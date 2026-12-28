// Importing Essentials  
const noteService = require("../services/note.service");

// Defining essential functions
const getAllNotes = async (req, res, next) => {
    try {
        const note = await noteService.getAllNotes();
        res.status(200).json({
            data: note
        });
    }
    catch (err) {
        next(err);
    }
};

const getNoteById = async (req, res, next) => {
    try {
        const note = await noteService.getNoteById(req.params.id);
        res.status(200).json({
            data: note
        });
    }
    catch (err) {
        next(err);
    }
};

const getNoteByCategory = async (req, res, next) => {
    try {
        const note = await noteService.getNoteByCategory({ category: req.query.category });
        res.status(200).json({
            data: note
        });
    }
    catch (err) {
        next(err);
    }
};

const createNote = async (req, res, next) => {
    try {
        const note = await noteService.createNote(req.body);
        if (!note) {
            res.status(404).json({
                message: "Note not found"
            });
        }
        res.status(200).json({
            message: "Note created",
            data: note
        });
    }
    catch (err) {
        next(err);
    }
};

const updateNote = async (req, res, next) => {
    try {
        const note = await noteService.updateNote(req.body, req.params.id);
        if (!note) {
            res.status(404).json({
                message: "Note not found"
            });
        }
        res.status(200).json({
            message: "Note updated",
            data: note
        });
    }
    catch (err) {
        next(err);
    }
};

const deleteNote = async (req, res, next) => {
    try {
        const note = await noteService.deleteNote(req.params.id);
        res.status(200).json({
            message: "Note deleted",
            data: note
        });
    }
    catch (err) {
        next(err);
    }
};

// Exporting Essentials  
module.exports = {
    getAllNotes, getNoteById, getNoteByCategory, createNote, updateNote, deleteNote
};