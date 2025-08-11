const express = require("express");
const {adminOnly, protect } = require("../middleware/authMiddleware");
const { getUsers, getUserById, deleteUser } = require("../controllers/userController");

const router = express.Router();

// User Routes
router.get("/", protect, adminOnly, getUsers);// Get all users [Admin]
router.get("/:id", protect, getUserById); // Get user by ID
router.delete("/:id", protect, adminOnly, deleteUser); // Delete user by ID [Admin]

module.exports = router;