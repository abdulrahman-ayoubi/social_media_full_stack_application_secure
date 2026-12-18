const allowedOrigins = new Set(
  [
    process.env.CLIENT_ORIGIN,
    process.env.NODE_ENV === "production" ? null : "http://localhost:3000",
    process.env.NODE_ENV === "production" ? null : "http://127.0.0.1:3000",
  ].filter(Boolean)
);

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

module.exports = function csrfOriginGuard(req, res, next) {
  if (SAFE_METHODS.has(req.method)) return next();

  const origin = req.get("Origin");
  // Non-browser tools may omit Origin; browser-sent Origin values must match
  // the exact frontend origin. Cookie SameSite remains an additional layer.
  if (origin && !allowedOrigins.has(origin)) {
    return res.status(403).json({ message: "Untrusted request origin." });
  }

  return next();
};
