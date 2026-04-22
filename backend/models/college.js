const mongoose = require("mongoose");

const collegeSchema = new mongoose.Schema({
  name: String,
  location: String,
  type: String,
  examAccepted: [String],
  courses: [
    {
      name: String,
      cutoffScore: Number,
      fees: Number,
      duration: String,
    },
  ],
  ranking: Number,
  website: String,
});

module.exports = mongoose.model("College", collegeSchema);
