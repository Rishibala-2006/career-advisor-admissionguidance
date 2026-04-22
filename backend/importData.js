const mongoose = require("mongoose");
const College = require("./models/College");
const collegesData = require("./collegesData");

mongoose
  .connect("mongodb://localhost:27017/career_advisor")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Connection error:", err));

async function importData() {
  try {
    await College.deleteMany(); // Clear existing
    await College.insertMany(collegesData);
    console.log(`✅ Imported ${collegesData.length} colleges successfully!`);
    process.exit();
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

importData();
