const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const testRoutes = require("./routes/test");
const admissionRoutes = require("./routes/admission");

const app = express();

// MongoDB Connection (SIMPLIFIED - no deprecated options)
mongoose
  .connect("mongodb://localhost:27017/career_advisor")
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", authRoutes);
app.use("/api", testRoutes);
app.use("/api/admission", admissionRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Server running");
});
// Debug route - test admission model directly
app.get("/debug-admission", async (req, res) => {
  try {
    const Admission = require("./models/Admission_model");
    const count = await Admission.countDocuments();
    res.json({
      status: "success",
      message: "Admission model loaded correctly",
      documentCount: count,
    });
  } catch (err) {
    res.json({
      status: "error",
      message: err.message,
      stack: err.stack,
    });
  }
});
// Start server
app.listen(5000, () => {
  console.log("Server started on port 5000");
});
