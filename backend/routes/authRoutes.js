const express = require("express");
const router = express.Router();

console.log("AUTH ROUTES LOADED");

router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Auth routes are working"
  });
});

const { registerUser } = require("../controllers/authController");

router.post("/register", registerUser);

module.exports = router;
