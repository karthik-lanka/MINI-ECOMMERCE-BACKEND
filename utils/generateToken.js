const jwt = require("jsonwebtoken");

/**
 * Generate JWT token
 * @param {string} id - User ID to encode in token
 * @returns {string} JWT token string
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
};

module.exports = generateToken;
