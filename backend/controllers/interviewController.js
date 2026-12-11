
const mongoose = require("mongoose");
const Interview = require("../models/interview");

const createInterview = async (req, res) => {
  try {
    const { userId, category, question, answer } = req.body;

    // ── Input validation ──────────────────────────────
    if (
      typeof userId !== "string" ||
      typeof category !== "string" ||
      typeof question !== "string" ||
      (answer !== undefined && answer !== null && typeof answer !== "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "User ID, category, question, and answer must be strings"
      });
    }

    const trimmedUserId = userId.trim();
    const trimmedQuestion = question.trim();
    const trimmedAnswer = typeof answer === "string" ? answer.trim() : "";

    if (!trimmedUserId || !trimmedQuestion) {
      return res.status(400).json({
        success: false,
        message: "User ID and question are required"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(trimmedUserId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID"
      });
    }

    if (category !== "Technical" && category !== "Behavioral") {
      return res.status(400).json({
        success: false,
        message: "Category must be Technical or Behavioral"
      });
    }

    if (trimmedQuestion.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Question must be 2000 characters or fewer"
      });
    }

    if (trimmedAnswer.length > 10000) {
      return res.status(400).json({
        success: false,
        message: "Answer must be 10000 characters or fewer"
      });
    }
    // ─────────────────────────────────────────────────

    const interview = await Interview.create({
      userId: trimmedUserId,
      category,
      question: trimmedQuestion,
      answer: trimmedAnswer
    });

    res.status(201).json({
      success: true,
      message: "Interview practice saved successfully",
      interview
    });
  } catch (error) {
    // Unexpected error: log for operators (name/code only, never body content),
    // but return only a generic message to the client.
    console.error("Interview save failed:", error.name, error.code);

    res.status(500).json({
      success: false,
      message: "Unable to save interview practice"
    });
  }
};

const getInterviews = async (req, res) => {
  try {
    const userId = req.params.userId;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID"
      });
    }

    const interviews = await Interview.find({
      userId
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      interviews
    });
  } catch (error) {
    // Unexpected error: log for operators (name/code only, never request data),
    // but return only a generic message to the client.
    console.error("Interview fetch failed:", error.name, error.code);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve interview practices"
    });
  }
};

module.exports = { createInterview, getInterviews };
