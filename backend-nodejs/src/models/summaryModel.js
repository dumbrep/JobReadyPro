const mongoose = require("mongoose");

const summarySchema = new mongoose.Schema(
  {
    overall_performance: { type: String },
    strengths: [{ type: String }],
    areas_of_improvement: [{ type: String }],
    question_response_highlights: [
      {
        question: { type: String },
        candidate_key_points: { type: String },
        assessment: { type: String }
      }
    ],
    interviewTime: { type: Date, default: Date.now }
  } 
);

const userSummarySchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    summaries: [summarySchema] 
  }
);

const UserSummary = mongoose.model("userSummary", userSummarySchema, "userSummary"); // model name , schema , collection name

module.exports = UserSummary;
