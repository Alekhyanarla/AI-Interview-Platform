const jwt = require("jsonwebtoken");

const MIN_SECRET_LENGTH = 32;

function getJwtSecret() {
  const secret = process.env.JWT_SECRET || "";
  return secret.length >= MIN_SECRET_LENGTH ? secret : null;
}

function assertJwtConfig() {
  if (!getJwtSecret()) {
    const err = new Error("JWT_SECRET is missing or too short");
    err.name = "ConfigurationError";
    throw err;
  }
}

function signToken(userId) {
  assertJwtConfig();

  return jwt.sign({ sub: String(userId) }, getJwtSecret(), {
    algorithm: "HS256",
    expiresIn: "1h"
  });
}

function verifyToken(token) {
  assertJwtConfig();

  return jwt.verify(token, getJwtSecret(), { algorithms: ["HS256"] });
}

function protect(req, res, next) {
  const secret = getJwtSecret();
  if (!secret) {
    console.error("Authentication configuration error:", "ConfigurationError");
    return res.status(503).json({
      success: false,
      message: "Service unavailable"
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

module.exports = { assertJwtConfig, signToken, verifyToken, protect };
