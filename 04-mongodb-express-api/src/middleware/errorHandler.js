function errorHandler(error, _request, response, _next) {
  // Mongoose validation errors still flow through this same function, which keeps the app simple.
  const status = error.status || 500;
  const message = error.message || "Internal server error";

  response.status(status).json({
    error: true,
    message,
  });
}

module.exports = errorHandler;
