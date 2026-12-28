// Importing Essentials 
const mongoose = require("mongoose");

// dbConnection function
const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Db connected");
    }
    catch (err) {
        console.log(err);
    }
};

// Exporting essentials
module.exports = dbConnection;