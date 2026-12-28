// Defining validation function
const validateNote = (req, res, next) => {
    const { title, content, category } = req.body;
    if (!title || !content || !category) {
        res.status(400).json({
            message: "All fields are required"
        });
    }
    next();
};

// Exporting essentials
module.exports = validateNote;