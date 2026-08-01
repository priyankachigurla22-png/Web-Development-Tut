const express = require("express");
const cors = require("cors");
const noteRoutes = require("./routes/noteRoutes");
const notFoundHandler = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_request, response) => {
  response.json({ status: "ok", service: "nodejs-rest-api-learning" });
});

app.get("/api", (_request, response) => {
  response.json({
    message:
      "Use /api/notes for the full collection, /api/notes/search for filters, and /api/notes/stats for summary data.",
  });
});

app.use("/api/notes", noteRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
