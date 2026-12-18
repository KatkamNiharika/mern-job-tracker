// 404 for unknown routes
const notFound = (req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// Central error handler. Express 5 forwards errors thrown in async handlers here.
const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err.name === "ValidationError") {
    const message = Object.values(err.errors).map((e) => e.message).join(", ");
    return res.status(400).json({ message });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID format" });
  }

  if (err.code === 11000) {
    return res.status(409).json({ message: "Duplicate value, record already exists" });
  }

  // Malformed JSON body
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error("Unhandled error:", err);
  res.status(500).json({
    message:
      process.env.NODE_ENV === "production" ? "Server error" : err.message || "Server error",
  });
};

module.exports = { notFound, errorHandler };
