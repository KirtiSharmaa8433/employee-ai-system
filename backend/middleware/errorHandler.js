const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((item) => item.message);

    return res.status(400).json({
      message: "Validation error",
      errors: messages
    });
  }

  res.status(500).json({
    message: err.message || "Server error"
  });
};

module.exports = errorHandler;