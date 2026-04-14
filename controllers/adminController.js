const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

/**
 * @desc    Get all users (admin only)
 * @route   GET /api/admin/users
 * @access  Private/Admin
 */
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({})
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error("Get all users error:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching users.",
    });
  }
};

/**
 * @desc    Get dashboard statistics (admin only)
 * @route   GET /api/admin/stats
 * @access  Private/Admin
 */
const getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalProducts, totalOrders, revenueAgg] =
      await Promise.all([
        User.countDocuments(),
        Product.countDocuments(),
        Order.countDocuments(),
        Order.aggregate([
          {
            $group: {
              _id: null,
              totalRevenue: { $sum: "$totalPrice" },
              avgOrderValue: { $avg: "$totalPrice" },
            },
          },
        ]),
      ]);

    const revenue = revenueAgg[0] || { totalRevenue: 0, avgOrderValue: 0 };

    // Order status breakdown
    const statusBreakdown = await Order.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const statusMap = {};
    statusBreakdown.forEach((s) => {
      statusMap[s._id] = s.count;
    });

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue: revenue.totalRevenue,
        avgOrderValue: Math.round(revenue.avgOrderValue || 0),
        ordersByStatus: statusMap,
      },
    });
  } catch (error) {
    console.error("Get dashboard stats error:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching dashboard stats.",
    });
  }
};

module.exports = { getAllUsers, getDashboardStats };
