const { body, param, query, validationResult } = require("express-validator");
const { JOB_TYPES, JOB_STATUSES } = require("../config/constants");

// Runs after the rule arrays: returns 400 with the first message + all details
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const list = errors.array();
  return res.status(400).json({
    message: list[0].msg,
    errors: list.map((e) => ({ field: e.path, message: e.msg })),
  });
};

const registerRules = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email")
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage("Please provide a valid email address"),
  body("password")
    .isString()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  validate,
];

const loginRules = [
  body("email")
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage("Please provide a valid email address"),
  body("password").notEmpty().withMessage("Password is required"),
  validate,
];

// Fields shared by create and update. `required` = true for create
const jobFields = (required) => {
  const text = (field, label) => {
    const chain = body(field).trim();
    return required
      ? chain.notEmpty().withMessage(`${label} is required`)
      : chain.optional().notEmpty().withMessage(`${label} cannot be empty`);
  };

  return [
    text("company", "Company name"),
    text("role", "Job role"),
    body("location").optional().trim().isLength({ max: 100 }),
    body("jobType")
      .optional({ values: "falsy" })
      .isIn(JOB_TYPES)
      .withMessage(`Job type must be one of: ${JOB_TYPES.join(", ")}`),
    body("status")
      .optional({ values: "falsy" })
      .isIn(JOB_STATUSES)
      .withMessage(`Status must be one of: ${JOB_STATUSES.join(", ")}`),
    body("appliedDate")
      .optional({ values: "falsy" })
      .isISO8601()
      .withMessage("Applied date must be a valid date"),
    body("description")
      .optional()
      .trim()
      .isLength({ max: 1000 })
      .withMessage("Description cannot exceed 1000 characters"),
  ];
};

const createJobRules = [...jobFields(true), validate];
const updateJobRules = [
  param("id").isMongoId().withMessage("Invalid job ID"),
  ...jobFields(false),
  validate,
];
const idRule = [param("id").isMongoId().withMessage("Invalid job ID"), validate];

const listJobRules = [
  query("status")
    .optional({ values: "falsy" })
    .isIn(JOB_STATUSES)
    .withMessage("Invalid status filter"),
  query("jobType")
    .optional({ values: "falsy" })
    .isIn(JOB_TYPES)
    .withMessage("Invalid job type filter"),
  validate,
];

module.exports = {
  registerRules,
  loginRules,
  createJobRules,
  updateJobRules,
  idRule,
  listJobRules,
};
