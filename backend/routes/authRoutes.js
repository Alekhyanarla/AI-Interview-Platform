
const express = require("express");
const { rateLimit, ipKeyGenerator } = require("express-rate-limit");
const router = express.Router();

console.log("AUTH ROUTES LOADED");

router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Auth routes are working"
  });
});

const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many attempts. Please try again later."
  }
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => {
    const ip = ipKeyGenerator(req.ip);
    const email = String(req.body?.email || "").trim().toLowerCase();
    return `${ip}:${email}`;
  },
  message: {
    success: false,
    message: "Too many attempts. Please try again later."
  }
});

const { registerUser, loginUser } = require("../controllers/authController");

router.post("/register", registerLimiter, registerUser);
router.post("/login", loginLimiter, loginUser);

module.exports = router;
