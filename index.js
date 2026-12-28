// Importing Essentials 
const express = require("express");
require("dotenv").config();
const app = express();
const { PORT } = require("./config/server.config");
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const dbConnection = require("./config/dbConnection.config");
const router = require("./routes/note.route");
const errorHandler = require("./utils/errorHandler");

// express.json middleware
app.use(express.json());

// Health route
app.get("/", (req, res)=>{
    res.status(200).json({
        "status": "OK",
        "message": "API Running"
    });
});


app.use("/api/data", router);

app.use(errorHandler);

// Database connection
dbConnection().catch(() => process.exit(1));
// Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
