const express = require('express');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { exportTasksReport, exportUsersReport } = require('../controllers/reportController');
const router = express.Router();

router.get("/export/tasks",protect,adminOnly,exportTasksReport); // To export all reports as exel/pdf
router.get("/export/users",protect,adminOnly,exportUsersReport); //export user task report

module.exports = router;