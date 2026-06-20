import Task from "../models/Task.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const allowedSorts = new Set(["createdAt", "-createdAt", "deadline", "-deadline"]);

function buildTaskFilters(userId, query) {
  const filters = { user: userId };
  const { status, priority, category, search } = query;

  if (status) filters.status = status;
  if (priority) filters.priority = priority;
  if (category) filters.category = category;
  if (search) filters.title = { $regex: search.trim(), $options: "i" };

  return filters;
}

function normalizeTaskPayload(payload) {
  const next = { ...payload };

  if (Object.prototype.hasOwnProperty.call(next, "status")) {
    next.completedAt = next.status === "done" ? new Date() : null;
  }

  if (next.deadline === "") {
    next.deadline = null;
  }

  return next;
}

export const getTasks = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
  const sort = allowedSorts.has(req.query.sort) ? req.query.sort : "-createdAt";
  const filters = buildTaskFilters(req.user._id, req.query);

  const [tasks, total] = await Promise.all([
    Task.find(filters)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit),
    Task.countDocuments(filters),
  ]);

  res.json({
    tasks,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit) || 1,
    },
  });
});

export const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json({ task });
});

export const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({
    ...normalizeTaskPayload(req.body),
    user: req.user._id,
  });

  res.status(201).json({ task });
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    normalizeTaskPayload(req.body),
    { new: true, runValidators: true }
  );

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json({ task });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json({ message: "Task deleted" });
});

export const updateTaskStatus = asyncHandler(async (req, res) => {
  const completedAt = req.body.status === "done" ? new Date() : null;
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { status: req.body.status, completedAt },
    { new: true, runValidators: true }
  );

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json({ task });
});

export const getTaskStats = asyncHandler(async (req, res) => {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const user = req.user._id;

  const [total, done, overdue, today] = await Promise.all([
    Task.countDocuments({ user }),
    Task.countDocuments({ user, status: "done" }),
    Task.countDocuments({ user, status: { $ne: "done" }, deadline: { $lt: now } }),
    Task.countDocuments({ user, deadline: { $gte: startOfToday, $lt: endOfToday } }),
  ]);

  res.json({ total, done, overdue, today });
});
