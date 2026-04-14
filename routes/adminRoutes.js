const express = require("express");
const router = express.Router();
const { getAllUsers, getDashboardStats } = require("../controllers/adminController");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

// All routes require authentication + admin role
router.use(authMiddleware, adminMiddleware);

// Admin routes
router.get("/users", getAllUsers);
router.get("/stats", getDashboardStats);

module.exports = router;
