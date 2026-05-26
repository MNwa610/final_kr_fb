const express = require("express");

const { authenticate } = require("../middleware/authenticate");
const { requireRole } = require("../middleware/requireRole");
const { listUsers } = require("../db");

const router = express.Router();

function sanitizeUser(user) {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt || user.created_at,
  };
}

router.get("/users", authenticate, requireRole("admin"), async (req, res) => {
  const users = await listUsers();
  return res.json({ users: users.map(sanitizeUser) });
});

module.exports = { adminRouter: router };

