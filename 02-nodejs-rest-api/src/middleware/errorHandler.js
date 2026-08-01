function errorHandler(error, _request, response, _next) {
  // Centralized error handling keeps route handlers focused on normal flow.
  const status = error.status || 500;
  const message = error.message || "Internal server error";

  response.status(status).json({
    error: true,
    message,
  });
}

module.exports = errorHandler;
