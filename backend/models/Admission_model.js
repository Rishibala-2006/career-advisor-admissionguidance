const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Exam details
    examType: {
      type: String,
      enum: ["JEE", "NEET", "CET", "GATE", "CAT", "OTHER"],
      required: true,
    },
    examScore: {
      type: Number,
      required: true,
    },
    // Preferences
    preferredBranch: [String],
    preferredLocation: [String],
    budget: Number,
    category: {
      type: String,
      enum: ["General", "OBC", "SC", "ST", "EWS"],
      default: "General",
    },
    // College recommendations
    recommendations: [
      {
        collegeName: String,
        course: String,
        cutoffScore: Number,
        probability: Number,
        status: String,
        fees: Number,
        location: String,
      },
    ],
    // Application tracking
    applications: [
      {
        collegeName: String,
        course: String,
        applicationDate: Date,
        deadline: Date,
        status: {
          type: String,
          enum: [
            "Not Applied",
            "Applied",
            "Shortlisted",
            "Selected",
            "Rejected",
          ],
          default: "Not Applied",
        },
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Admission", admissionSchema);
