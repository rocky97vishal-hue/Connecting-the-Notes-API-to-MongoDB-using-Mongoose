// Importing Essentials  
const noteModel = require("../models/note.model");
// Allowed categories
const allowed_categories = ["General", "Work", "Personal", "Ideas"];

// Defining essential functions
const getAllNotes = async () => {
    return await noteModel.find();
};

const getNoteById = async (id) => {
    return await noteModel.findById(id);
};

const getNoteByCategory = async (data = {}) => {
    const filter = {};
    const category = data.category;
    if (!allowed_categories.includes(category)) {
        const error = new Error("Invalid category");
        error.statusCode = 404;
        throw error;
    }
    if (typeof category === 'string' && category.trim() !== '') {
        filter.category = category.trim();
    }
    return await noteModel.find(filter).sort({ createdAt: -1 });
};

const createNote = async (data) => {
    const note = new noteModel(data);
    return await note.save();
};

const updateNote = async (data, id) => {
    const note = await noteModel.findById(id);
    if (!note) return null;
    note.title = data.title ?? note.title;
    note.content = data.content ?? note.content;
    note.category = data.category ?? note.category;

    return await note.save();
};

const deleteNote = async (id) => {
    return await noteModel.findByIdAndDelete(id);
};

// Exporting essentials
module.exports = {
    getAllNotes, getNoteById, getNoteByCategory, createNote, updateNote, deleteNote
};

