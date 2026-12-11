const express = require("express");
const router = express.Router();
console.log("INTERVIEW ROUTES LOADED");
const {
  createInterview,
  getInterviews
} = require("../controllers/interviewController");

router.post("/", createInterview);
router.get("/:userId", getInterviews);

module.exports = router;