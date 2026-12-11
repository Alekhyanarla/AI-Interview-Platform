
const Interview = require("../models/Interview");

const createInterview = async (req, res) => {
  try {
    const { userId, category, question, answer } = req.body;

    if (!userId || !category || !question) {
      return res.status(400).json({
        success: false,
        message: "User ID, category and question are required"
      });
    }

    const interview = await Interview.create({
      userId,
      category,
      question,
      answer: answer || ""
    });

    res.status(201).json({
      success: true,
      message: "Interview practice saved successfully",
      interview
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to save interview practice"
    });
  }
};

const getInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      userId: req.params.userId
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      interviews
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to retrieve interview practices"
    });
  }
};

module.exports = { createInterview, getInterviews };
