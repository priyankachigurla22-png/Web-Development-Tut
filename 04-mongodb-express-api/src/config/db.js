const mongoose = require("mongoose");

async function connectDatabase() {
  // Connecting in a single place makes startup and error handling easy to follow.
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");
}

module.exports = connectDatabase;
