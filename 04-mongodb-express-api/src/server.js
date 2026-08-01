require("dotenv").config();

const app = require("./app");
const connectDatabase = require("./config/db");

const port = process.env.PORT || 4000;

async function startServer() {
  try {
    await connectDatabase();

    app.listen(port, () => {
      console.log(`MongoDB Express API listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
