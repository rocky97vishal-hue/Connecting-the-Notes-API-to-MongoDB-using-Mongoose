// Importing Essentials 
const mongoose = require("mongoose");
// noteSchema
const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ["General", "Work", "Personal", "Ideas"],
        default: "General"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const note = mongoose.model("notes", noteSchema);
//  Exporting essentials
module.exports = note;
