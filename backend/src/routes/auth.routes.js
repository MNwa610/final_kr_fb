const express = require("express");
const jwt = require("jsonwebtoken");
const { z } = require("zod");

const { authenticate } = require("../middleware/authenticate");
const { hashPassword, verifyPassword } = require("../utils/password");
const { createUser, getUserByEmail, getUserById } = require("../db");

const router = express.Router();

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(72),
});

const loginSchema = registerSchema;

function sanitizeUser(user) {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt || user.created_at,
  };
}

router.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid input", errors: parsed.error.flatten() });
  }

  const { email, password } = parsed.data;

  const existing = await getUserByEmail(email);
  if (existing) return res.status(409).json({ message: "User already exists" });

  const passwordHash = await hashPassword(password);
  const user = await createUser({ email, passwordHash, role: "user" });

  return res.status(201).json({ user: sanitizeUser(user) });
});

router.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid input", errors: parsed.error.flatten() });
  }

  const { email, password } = parsed.data;

  const user = await getUserByEmail(email);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await verifyPassword(password, user.password_hash);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { sub: user.id, role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
  );

  return res.json({ token, user: sanitizeUser(user) });
});

router.get("/me", authenticate, async (req, res) => {
  const userId = req.user.id;
  const user = await getUserById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });
  return res.json({ user: sanitizeUser(user) });
});

module.exports = { authRouter: router };

