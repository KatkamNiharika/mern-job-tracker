const mongoose = require("mongoose");
const { JOB_TYPES, JOB_STATUSES } = require("../config/constants");

const jobSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: [100, "Company name cannot exceed 100 characters"],
    },
    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      maxlength: [100, "Job role cannot exceed 100 characters"],
    },
    location: { type: String, trim: true, maxlength: 100 },
    jobType: {
      type: String,
      enum: { values: JOB_TYPES, message: "Invalid job type" },
      default: "Full-time",
    },
    status: {
      type: String,
      enum: { values: JOB_STATUSES, message: "Invalid status" },
      default: "Applied",
    },
    appliedDate: { type: Date, default: Date.now },
    description: { type: String, trim: true, maxlength: 1000 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Job", jobSchema);
