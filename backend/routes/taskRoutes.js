const express = require("express");
const { protect,adminOnly } = require("../middleware/authMiddleware");
const{ getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
  updateTaskChecklist,
  getDashboardData,
  getUserDashboardData
} = require("../controllers/taskController");

const router = express.Router();

// Task Control routes
router.get("/dashboard-data", protect, getDashboardData);
router.get("/user-dashboard-data", protect, getUserDashboardData);
router.get("/", protect, getTasks);// Get all tasks Admin(all) and User(own tasks)
router.get("/:id", protect, getTaskById);// Get task by ID 
router.post("/", protect, adminOnly, createTask);// Create a new task(Admin only)
router.put("/:id", protect, updateTask);// Update task by ID
router.delete("/:id", protect, adminOnly, deleteTask);// Delete task by ID
router.put("/:id/status", protect, updateTaskStatus);// Update task status by ID
router.put("/:id/todo", protect, updateTaskChecklist);// Update task todo by ID

module.exports = router;