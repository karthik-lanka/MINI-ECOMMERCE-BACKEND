const Product = require("../models/Product");

/**
 * @desc    Get all products (with filtering, sorting, pagination)
 * @route   GET /api/products
 * @access  Public
 */
const getProducts = async (req, res) => {
  try {
    const {
      category,
      brand,
      minPrice,
      maxPrice,
      search,
      sort,
      page = 1,
      limit = 12,
    } = req.query;

    // Build filter object
    const filter = {};

    if (category) filter.category = category;
    if (brand) filter.brand = { $regex: brand, $options: "i" };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    // Build sort object
    let sortObj = { createdAt: -1 }; // default: newest first
    if (sort === "price_asc") sortObj = { price: 1 };
    if (sort === "price_desc") sortObj = { price: -1 };
    if (sort === "name_asc") sortObj = { name: 1 };
    if (sort === "name_desc") sortObj = { name: -1 };

    // Pagination
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    // Execute query
    const [products, total] = await Promise.all([
      Product.find(filter).sort(sortObj).skip(skip).limit(limitNum),
      Product.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: products,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(total / limitNum),
        totalProducts: total,
        hasMore: pageNum * limitNum < total,
      },
    });
  } catch (error) {
    console.error("Get products error:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching products.",
    });
  }
};

/**
 * @desc    Get single product by ID
 * @route   GET /api/products/:id
 * @access  Public
 */
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    if (error.kind === "ObjectId") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format.",
      });
    }
    console.error("Get product error:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching product.",
    });
  }
};

/**
 * @desc    Create a new product (admin only)
 * @route   POST /api/products
 * @access  Private/Admin
 */
const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, brand, sizes, images, stock } =
      req.body;

    // Validate required fields
    if (!name || !description || price === undefined || !category || !brand) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide name, description, price, category, and brand.",
      });
    }

    // Accept image URLs directly from request body
    let imageUrls = [];
    if (images && Array.isArray(images)) {
      imageUrls = images;
    } else if (images && typeof images === "string") {
      imageUrls = [images];
    }

    // Parse sizes if sent as JSON string
    let parsedSizes = sizes;
    if (typeof sizes === "string") {
      try {
        parsedSizes = JSON.parse(sizes);
      } catch {
        parsedSizes = sizes.split(",").map((s) => s.trim());
      }
    }

    const product = await Product.create({
      name,
      description,
      price: Number(price),
      category,
      brand,
      sizes: parsedSizes || [],
      images: imageUrls,
      stock: Number(stock) || 0,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully.",
      data: product,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }
    console.error("Create product error:", error);
    res.status(500).json({
      success: false,
      message: "Server error creating product.",
    });
  }
};

/**
 * @desc    Update a product (admin only)
 * @route   PUT /api/products/:id
 * @access  Private/Admin
 */
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    const { name, description, price, category, brand, sizes, images, stock } =
      req.body;

    // Update fields if provided
    if (name) product.name = name;
    if (description) product.description = description;
    if (price !== undefined) product.price = Number(price);
    if (category) product.category = category;
    if (brand) product.brand = brand;
    if (stock !== undefined) product.stock = Number(stock);

    // Parse sizes
    if (sizes) {
      if (typeof sizes === "string") {
        try {
          product.sizes = JSON.parse(sizes);
        } catch {
          product.sizes = sizes.split(",").map((s) => s.trim());
        }
      } else if (Array.isArray(sizes)) {
        product.sizes = sizes;
      }
    }

    // Accept image URLs from request body
    if (images) {
      if (Array.isArray(images)) {
        product.images = images;
      } else if (typeof images === "string") {
        product.images = [images];
      }
    }

    await product.save();

    res.status(200).json({
      success: true,
      message: "Product updated successfully.",
      data: product,
    });
  } catch (error) {
    if (error.kind === "ObjectId") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format.",
      });
    }
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }
    console.error("Update product error:", error);
    res.status(500).json({
      success: false,
      message: "Server error updating product.",
    });
  }
};

/**
 * @desc    Delete a product (admin only)
 * @route   DELETE /api/products/:id
 * @access  Private/Admin
 */
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Product deleted successfully.",
    });
  } catch (error) {
    if (error.kind === "ObjectId") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format.",
      });
    }
    console.error("Delete product error:", error);
    res.status(500).json({
      success: false,
      message: "Server error deleting product.",
    });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
