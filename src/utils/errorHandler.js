/**
 * Centralized Express error handler.
 * Ensures consistent JSON error shape across the API: { error: true, message }.
 * - Expected errors (4xx) return their own message to the client.
 * - Unexpected errors (5xx) are logged on the server and return a generic
 *   message, so internal details never leak to the client.
 */
export function errorHandler (err, _req, res, _next) {
  const status = err?.status ?? 500
  if (status >= 500) {
    console.error(err)
    return res.status(status).json({ error: true, message: 'Internal Server Error' })
  }
  res.status(status).json({ error: true, message: err?.message ?? 'Error' })
}
