const crypto = require("crypto");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { assertJwtConfig, signToken } = require("../middleware/auth");

// Precomputed once so unknown-email logins spend the same bcrypt
// time as wrong-password logins (no account-existence timing leak).
const dummyHashPromise = bcrypt.hash(crypto.randomBytes(32).toString("hex"), 10);
const BCRYPT_HASH_REGEX = /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/;

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // ── Input validation ──────────────────────────────
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password must be strings"
      });
    }

    const trimmedName = name.trim();
    const normalizedEmail = email.toLowerCase().trim();

    if (!trimmedName || !normalizedEmail || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields"
      });
    }

    if (trimmedName.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Name must be 100 characters or fewer"
      });
    }

    if (normalizedEmail.length > 254) {
      return res.status(400).json({
        success: false,
        message: "Email is too long"
      });
    }

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address"
      });
    }

    if (password.length < 8 || password.length > 128) {
      return res.status(400).json({
        success: false,
        message: "Password must be 8–128 characters"
      });
    }
    // ─────────────────────────────────────────────────

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    assertJwtConfig();

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      password: hashedPassword
    });

    const token = signToken(user._id);

    res.status(201).json({
      success: true,
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    // Duplicate email race: the unique index rejected the insert
    // because another request registered this email first.
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    if (error.name === "ConfigurationError") {
      console.error("Registration failed:", error.name, error.code);
      return res.status(503).json({
        success: false,
        message: "Service unavailable"
      });
    }

    console.error("Registration failed:", error.name, error.code);

    res.status(500).json({
      success: false,
      message: "Registration failed"
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ── Input validation ──────────────────────────────
    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Email and password must be strings"
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    if (!normalizedEmail || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields"
      });
    }

    if (password.length > 128) {
      return res.status(400).json({
        success: false,
        message: "Password is too long"
      });
    }

    const user = await User.findOne({ email: normalizedEmail }).select("+password");

    const storedHash =
      user && typeof user.password === "string" && BCRYPT_HASH_REGEX.test(user.password)
        ? user.password
        : await dummyHashPromise;

    let passwordMatches = false;
    try {
      passwordMatches = await bcrypt.compare(password, storedHash);
    } catch {
      passwordMatches = false;
    }

    if (!user || !passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const token = signToken(user._id);

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error("Login failed:", error.name, error.code);

    if (error.name === "ConfigurationError") {
      return res.status(503).json({
        success: false,
        message: "Service unavailable"
      });
    }

    res.status(500).json({
      success: false,
      message: "Login failed"
    });
  }
};

module.exports = { registerUser, loginUser };
