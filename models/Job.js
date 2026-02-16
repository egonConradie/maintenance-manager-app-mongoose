const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema({
  description: { type: String, required: true },
  location: { type: String, required: true },
  priority: { type: String, required: true },
  status: {
    type: String,
    enum: ["submitted", "in progress", "completed"],
    default: "submitted",
  },
  submittedDate: { type: Date, default: Date.now },
  archived: { type: Boolean, default: false }, // For "soft delete"
});

module.exports = mongoose.model("Job", JobSchema);
