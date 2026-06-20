import express from "express";
import { body, param, query } from "express-validator";
import {
  createTask,
  deleteTask,
  getTask,
  getTaskStats,
  getTasks,
  updateTask,
  updateTaskStatus,
} from "../controllers/taskController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";

const router = express.Router();
const statuses = ["todo", "in_progress", "done"];
const priorities = ["low", "medium", "high"];
const categories = ["personal", "work", "study", "health", "shopping", "other"];

const taskBodyRules = [
  body("title").trim().notEmpty().withMessage("Title is required").isLength({ max: 100 }),
  body("description").optional({ values: "falsy" }).trim().isLength({ max: 500 }),
  body("status").optional().isIn(statuses),
  body("priority").optional().isIn(priorities),
  body("category").optional().isIn(categories),
  body("deadline").optional({ values: "falsy" }).isISO8601().withMessage("Deadline must be a valid date"),
];

const filterRules = [
  query("status").optional().isIn(statuses),
  query("priority").optional().isIn(priorities),
  query("category").optional().isIn(categories),
  query("search").optional().trim().isLength({ max: 100 }),
  query("sort").optional().isIn(["createdAt", "-createdAt", "deadline", "-deadline"]),
  query("page").optional().isInt({ min: 1 }),
  query("limit").optional().isInt({ min: 1, max: 100 }),
];

const idRule = param("id").isMongoId().withMessage("Invalid task id");

router.use(protect);

router.get("/stats", getTaskStats);
router.get("/", filterRules, validate, getTasks);
router.post("/", taskBodyRules, validate, createTask);
router.get("/:id", idRule, validate, getTask);
router.put("/:id", idRule, taskBodyRules, validate, updateTask);
router.delete("/:id", idRule, validate, deleteTask);
router.patch("/:id/status", idRule, body("status").isIn(statuses), validate, updateTaskStatus);

export default router;
