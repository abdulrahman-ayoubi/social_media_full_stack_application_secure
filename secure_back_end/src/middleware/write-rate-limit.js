const rateLimit = require("express-rate-limit");

// Shared per-account limit for content creation. Applied after requireAuth.
module.exports = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => `user:${req.user._id.toString()}`,
  message: {
    message: "Too many content creation requests. Please try again later.",
  },
});
