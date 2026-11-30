
const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || 'Internal server error.';
  let errors = [];

  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Request validation failed.';
    errors = Object.values(err.errors).map((error) => ({
      field: error.path,
      message: error.message
    }));
  } else if (err.name === 'CastError') {
    statusCode = 404;
    message = 'Requested resource was not found.';
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'A resource with the provided value already exists.';
    errors = Object.keys(err.keyValue || {}).map((field) => ({
      field,
      message: `${field} already exists.`
    }));
  } else if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON request body.';
  } else if (err.type === 'entity.too.large') {
    statusCode = 413;
    message = 'Request body is too large.';
  } else if (statusCode >= 500) {
    statusCode = 500;
    message = 'Internal server error.';
  }

  return res.status(statusCode).json({
    success: false,
    message,
    errors
  });
};

module.exports = errorMiddleware;
