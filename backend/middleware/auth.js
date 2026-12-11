const jwt = require("jsonwebtoken");

const MIN_SECRET_LENGTH = 32;

function getJwtSecret() {
  const secret = process.env.JWT_SECRET || "";
  return secret.length >= MIN_SECRET_LENGTH ? secret : null;
}

function signToken(userId) {
  const secret = getJwtSecret();
  if (!secret) {
    const err = new Error("JWT_SECRET is missing or too short");
    err.name = "ConfigurationError";
    throw err;
  }

  return jwt.sign({ sub: String(userId) }, secret, {
    algorithm: "HS256",
    expiresIn: "1h"
  });
}

function verifyToken(token) {
  const secret = getJwtSecret();
  if (!secret) {
    const err = new Error("JWT_SECRET is missing or too short");
    err.name = "ConfigurationError";
    throw err;
  }

  return jwt.verify(token, secret, { algorithms: ["HS256"] });
}

function protect(req, res, next) {
  const secret = getJwtSecret();
  if (!secret) {
    console.error("Authentication configuration error:", "ConfigurationError");
    return res.status(500).json({
      success: false,
      message: "Authentication is not configured"
    });
  }

  const authHeader = req.get ? req.get("Authorization") : req.headers?.authorization;
  const [scheme, token] = typeof authHeader === "string" ? authHeader.split(" ") : [];

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({
      success: false,
      message: "Authentication required"
    });
  }

  try {
    const payload = verifyToken(token);
    req.userId = payload.sub;
    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Authentication required"
    });
  }
}

module.exports = { signToken, verifyToken, protect };
