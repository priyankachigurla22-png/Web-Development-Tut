const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/productRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_request, response) => {
  response.json({ status: "ok", service: "mongodb-express-api-learning" });
});

app.get("/api", (_request, response) => {
  response.json({
    message:
      "Use /api/products/search for filtering and /api/products/stats for aggregates.",
  });
});

app.use("/api/products", productRoutes);
app.use(errorHandler);

module.exports = app;
