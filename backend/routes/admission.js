const express = require("express");
const router = express.Router();
const Admission = require("../models/Admission_model");
const College = require("../models/college");
const jwt = require("jsonwebtoken");

// ============ AUTHENTICATION MIDDLEWARE ============
const authMiddleware = (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "your_secret_key",
    );
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};

// ============ MODULE 5: ADMISSION GUIDANCE ENDPOINTS ============

// 1. Save user preferences (exam scores, branch preferences)
router.post("/preferences", authMiddleware, async (req, res) => {
  try {
    const {
      examType,
      examScore,
      preferredBranch,
      preferredLocation,
      budget,
      category,
    } = req.body;

    let admission = await Admission.findOne({ userId: req.userId });
    if (!admission) {
      admission = new Admission({ userId: req.userId });
    }

    admission.examType = examType;
    admission.examScore = examScore;
    admission.preferredBranch = preferredBranch;
    admission.preferredLocation = preferredLocation;
    admission.budget = budget;
    admission.category = category;
    await admission.save();

    res.json({ success: true, data: admission });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Get college recommendations based on exam score
router.get("/recommendations", authMiddleware, async (req, res) => {
  try {
    const admission = await Admission.findOne({ userId: req.userId });
    if (!admission) {
      return res.json({
        success: true,
        data: [],
        message: "No preferences found",
      });
    }

    const colleges = await College.find({ examAccepted: admission.examType });
    const recommendations = [];

    for (let college of colleges) {
      for (let course of college.courses) {
        if (admission.preferredBranch.includes(course.name)) {
          let probability = 50;
          if (course.cutoffScore) {
            probability = Math.min(
              95,
              (admission.examScore / course.cutoffScore) * 70,
            );
          }
          recommendations.push({
            collegeName: college.name,
            course: course.name,
            cutoffScore: course.cutoffScore,
            probability: Math.round(probability),
            status:
              probability > 70 ? "Safe" : probability > 40 ? "Target" : "Dream",
            fees: course.fees,
            location: college.location,
          });
        }
      }
    }

    recommendations.sort((a, b) => b.probability - a.probability);
    res.json({ success: true, data: recommendations });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Get document checklist for admission
router.get("/documents", authMiddleware, (req, res) => {
  const documents = [
    { id: 1, name: "10th Marksheet", required: true, category: "Academic" },
    { id: 2, name: "12th Marksheet", required: true, category: "Academic" },
    {
      id: 3,
      name: "Entrance Exam Scorecard",
      required: true,
      category: "Exam",
    },
    { id: 4, name: "Transfer Certificate", required: true, category: "School" },
    {
      id: 5,
      name: "Migration Certificate",
      required: true,
      category: "School",
    },
    {
      id: 6,
      name: "Passport Size Photos",
      required: true,
      category: "General",
    },
    { id: 7, name: "Aadhar Card", required: true, category: "ID Proof" },
  ];
  res.json({ success: true, data: documents });
});

// 4. Track applications
router.post("/track-application", authMiddleware, async (req, res) => {
  try {
    const { collegeName, course, deadline } = req.body;

    const admission = await Admission.findOne({ userId: req.userId });
    if (!admission) {
      return res.status(404).json({ error: "No admission record found" });
    }

    admission.applications.push({
      collegeName,
      course,
      applicationDate: new Date(),
      deadline: new Date(deadline),
      status: "Applied",
    });

    await admission.save();
    res.json({ success: true, data: admission.applications });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Get admission dashboard with stats
router.get("/dashboard", authMiddleware, async (req, res) => {
  try {
    const admission = await Admission.findOne({ userId: req.userId });
    if (!admission) {
      return res.json({ success: true, data: null, message: "No data found" });
    }

    const stats = {
      examScore: admission.examScore,
      examType: admission.examType,
      preferredBranches: admission.preferredBranch,
      applicationsSubmitted: admission.applications?.length || 0,
    };

    res.json({ success: true, data: admission, stats });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 6. Get all colleges (for browsing)
router.get("/colleges", async (req, res) => {
  try {
    const colleges = await College.find();
    res.json({ success: true, data: colleges });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ YOUR ORIGINAL ROUTES (keep for admin use) ============
router.post("/add", async (req, res) => {
  try {
    const admission = new Admission(req.body);
    await admission.save();
    res.json(admission);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/all", async (req, res) => {
  try {
    const data = await Admission.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
