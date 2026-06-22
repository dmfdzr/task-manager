import Task from "../models/Task.js";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { signToken } from "../utils/token.js";

function serializeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    role: user.role || "user",
  };
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(409).json({ message: "Email is already registered" });
  }

  const user = await User.create({ name, email, password });
  const token = signToken(user._id);

  res.status(201).json({ token, user: serializeUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = signToken(user._id);

  res.json({ token, user: serializeUser(user) });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: serializeUser(req.user) });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;

  try {
    const updatedUser = await user.save();
    res.json({ user: serializeUser(updatedUser) });
  } catch (error) {
    if (error.code === 11000) {
      res.status(409);
      throw new Error("Email is already registered");
    }
    throw error;
  }
});

export const updatePassword = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("+password");

  if (user) {
    if (!(await user.comparePassword(req.body.currentPassword))) {
      res.status(401);
      throw new Error("Current password is incorrect");
    }

    user.password = req.body.newPassword;
    await user.save();

    res.json({ message: "Password updated successfully" });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

export const deleteAccount = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    await Task.deleteMany({ user: user._id });
    
    await user.deleteOne();
    res.json({ message: "User account deleted successfully" });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});
