const express = require("express");
const router = express.Router();

const {
  addJob,
  getJobs,
  getJobStats,
  getJobById,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");
const { protect } = require("../middleware/authMiddleware");
const {
  createJobRules,
  updateJobRules,
  idRule,
  listJobRules,
} = require("../middleware/validators");

// Every job route requires a logged-in user
router.use(protect);

router.post("/", createJobRules, addJob);
router.get("/", listJobRules, getJobs);
router.get("/stats", getJobStats); // must be before "/:id"
router.get("/:id", idRule, getJobById);
router.put("/:id", updateJobRules, updateJob);
router.delete("/:id", idRule, deleteJob);

module.exports = router;
