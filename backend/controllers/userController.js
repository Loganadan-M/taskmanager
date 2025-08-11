const Task= require("../models/Task");
const User = require("../models/User");
const bycrypt = require("bcryptjs");

// Get all users [Admin]
const getUsers = async (req, res) => {
    try {
        const users = await User.find({role:'member'}).select("-password");
        // add task count to each user
            const usersWithTaskCount = await Promise.all(users.map(async (user) => {
            const pendingTasks = await Task.countDocuments({ user: user._id, status: "pending" });
            const inProgressTasks = await Task.countDocuments({ user: user._id, status: "in-progress" });
            const completedTasks = await Task.countDocuments({ user: user._id, status: "completed" });

            return { ...user._doc, pendingTasks, inProgressTasks, completedTasks };

        }));
        res.status(200).json(usersWithTaskCount);
    } catch (error) {
        console.error("Error in getUsers:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};
// Get user by ID
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        console.error("Error in getUserById:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};
// Delete user by ID [Admin]
const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        // Delete all tasks associated with the user
        await Task.deleteMany({ user: user._id });
        // Delete the user
        await User.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("Error in deleteUser:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};
module.exports = {
    getUsers,
    getUserById,
    deleteUser};