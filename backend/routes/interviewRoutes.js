const express = require("express");
const router = express.Router();
console.log("INTERVIEW ROUTES LOADED");
const {
  createInterview,
  getInterviews
} = require("../controllers/interviewController");
const { protect } = require("../middleware/auth");

router.post("/", protect, createInterview);
router.get("/", protect, getInterviews);

module.exports = router;