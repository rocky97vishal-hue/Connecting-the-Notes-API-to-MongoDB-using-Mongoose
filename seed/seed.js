// Importing Essentials  
require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const dbConnection = require("../config/dbConnection.config");
const mongoose = require("mongoose");
const notes = require("../models/note.model");

// Sample notes
const seedNotes = [
  {
    title: 'Morning Reset',
    content: 'Wake up, drink water, review top 3 priorities, and check calendar.',
    category: 'General',
  },
  {
    title: 'Lunch & Wind-Down',
    content: 'Eat lunch away from the desk, take a short walk, and close open tabs.',
    category: 'General',
  },
  {
    title: 'API & Postman Check',
    content: 'Verify .env values, run CRUD routes, and confirm 400/404 responses.',
    category: 'Work',
  },
  {
    title: 'Grocery & Bills',
    content: 'Pick up coffee, fruits, and oats; pay pending utility bills via UPI.',
    category: 'Personal',
  },
  {
    title: 'Search & Filter Feature',
    content: 'Add category query filtering and pagination to GET /api/notes.',
    category: 'Ideas',
  },
];

// seed function
const seed = async () => {
  try {
    await dbConnection();
    for (const note of seedNotes) {
      await notes.updateOne(
        { title: note.title },
        { $set: note },
        { upsert: true, runValidators: true }
      );
    }
    console.log('Seed completed successfully');

  }
  catch (err) {
    console.log(err);
    process.exitCode = 1;
  }
  finally {
    await mongoose.connection.close();
  }
};

seed();