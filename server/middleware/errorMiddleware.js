export function notFoundHandler(req, res, _next) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, _req, res, _next) {
  // Invalid JSON body sent by client
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }

  // Invalid MongoDB ObjectId
  if (err.name === 'CastError') {
    return res.status(400).json({ error: `Invalid ${err.path || 'id'} format` });
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: details.join('; ') || 'Validation failed' });
  }

  // Duplicate unique index violation
  if (err.code === 11000) {
    const fields = Object.keys(err.keyPattern || {});
    return res.status(409).json({
      error: `Duplicate entry${fields.length ? ` for ${fields.join(', ')}` : ''}`,
    });
  }

  const status = err.statusCode || 500;
  if (status >= 500) {
    console.error('Server error:', err);
  }
  return res.status(status).json({ error: err.message || 'Internal server error' });
}
