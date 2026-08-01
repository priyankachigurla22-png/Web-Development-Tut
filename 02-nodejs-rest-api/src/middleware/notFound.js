function notFoundHandler(_request, _response, next) {
  next({ status: 404, message: "Route not found" });
}

module.exports = notFoundHandler;
