const mongoose = require("mongoose");
const Job = require("../models/Job");
const { JOB_STATUSES } = require("../config/constants");

// Only these fields may be written by the client (prevents setting `user`, etc.)
const EDITABLE_FIELDS = [
  "company",
  "role",
  "location",
  "jobType",
  "status",
  "appliedDate",
  "description",
];

const pickJobFields = (body) => {
  const data = {};
  for (const field of EDITABLE_FIELDS) {
    if (body[field] !== undefined) data[field] = body[field];
  }
  // An empty date string means "not provided"
  if (!data.appliedDate) delete data.appliedDate;
  return data;
};

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// POST /api/jobs
const addJob = async (req, res) => {
  const job = await Job.create({ ...pickJobFields(req.body), user: req.user.id });
  res.status(201).json({ message: "Job application added successfully", job });
};

// GET /api/jobs?search=&status=&jobType=
const getJobs = async (req, res) => {
  const { search, status, jobType } = req.query;
  const filter = { user: req.user.id };

  if (status) filter.status = status;
  if (jobType) filter.jobType = jobType;

  if (search && search.trim()) {
    const pattern = new RegExp(escapeRegex(search.trim()), "i");
    filter.$or = [{ company: pattern }, { role: pattern }];
  }

  const jobs = await Job.find(filter).sort({ createdAt: -1 });
  res.status(200).json({ count: jobs.length, jobs });
};

// GET /api/jobs/stats
const getJobStats = async (req, res) => {
  const rows = await Job.aggregate([
    { $match: { user: new mongoose.Types.ObjectId(req.user.id) } },
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);

  const stats = { total: 0 };
  JOB_STATUSES.forEach((s) => (stats[s] = 0));
  rows.forEach((r) => {
    stats[r._id] = r.count;
    stats.total += r.count;
  });

  res.status(200).json({ stats });
};

// GET /api/jobs/:id
const getJobById = async (req, res) => {
  const job = await Job.findOne({ _id: req.params.id, user: req.user.id });
  if (!job) return res.status(404).json({ message: "Job application not found" });
  res.status(200).json({ job });
};

// PUT /api/jobs/:id
const updateJob = async (req, res) => {
  const job = await Job.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    pickJobFields(req.body),
    { new: true, runValidators: true },
  );

  if (!job) return res.status(404).json({ message: "Job application not found" });
  res.status(200).json({ message: "Job application updated successfully", job });
};

// DELETE /api/jobs/:id
const deleteJob = async (req, res) => {
  const job = await Job.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  if (!job) return res.status(404).json({ message: "Job application not found" });
  res.status(200).json({ message: "Job application deleted successfully" });
};

module.exports = { addJob, getJobs, getJobStats, getJobById, updateJob, deleteJob };
