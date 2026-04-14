const express = require("express");
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  getOrderById,
} = require("../controllers/orderController");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

// User routes (authenticated)
router.post("/", authMiddleware, createOrder);
router.get("/my", authMiddleware, getMyOrders);

// Admin-only routes
router.get("/", authMiddleware, adminMiddleware, getAllOrders);
router.put("/:id", authMiddleware, adminMiddleware, updateOrderStatus);

// Shared route (user sees own, admin sees all)
router.get("/:id", authMiddleware, getOrderById);

module.exports = router;
