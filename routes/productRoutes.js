const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

// Public routes
router.get("/", getProducts);
router.get("/:id", getProductById);

// Admin-only routes (no file upload — images sent as URLs in JSON body)
router.post("/", authMiddleware, adminMiddleware, createProduct);
router.put("/:id", authMiddleware, adminMiddleware, updateProduct);
router.delete("/:id", authMiddleware, adminMiddleware, deleteProduct);

module.exports = router;
