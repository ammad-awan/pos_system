export function errorHandler(err, req, res, next) {
  console.error(err)
  const message = err?.message || 'Internal server error'
  res.status(500).json({ error: message })
}
