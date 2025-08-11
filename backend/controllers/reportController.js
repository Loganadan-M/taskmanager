const Task = require("../models/Task");
const User = require("../models/User");
const excelJS = require("exceljs");

// Export all tasks as an Excel file
const exportTasksReport = async (req, res) => {
    try {
        const tasks = await Task.find().populate("assignedTo", "name email");

        const workbook = new excelJS.Workbook();
        const worksheet = workbook.addWorksheet("Tasks Report");

        worksheet.columns = [
            { header: "Task ID", key: "id", width: 15 },
            { header: "Title", key: "title", width: 30 },
            { header: "Description", key: "description", width: 60 },
            { header: "Priority", key: "priority", width: 15 },
            { header: "Status", key: "status", width: 20 },
            { header: "Due Date", key: "dueDate", width: 20 },
            { header: "Assigned To", key: "assignedTo", width: 30 },
        ];

        tasks.forEach((task) => {
            let assignedTo = task.assignedTo;
            worksheet.addRow({
                id: task.id,
                title: task.title,
                description: task.description,
                priority: task.priority,
                status: task.status,
                dueDate:task.dueDate.toISOString().split("T")[0],
                assignedTo: assignedTo|| "Unassigned",
            });
        });

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        res.setHeader(
            "Content-Disposition",
            "attachment; filename=tasks_report.xlsx"
        );

        await workbook.xlsx.write(res).then(()=>{
            res.end();
        });
    } catch (error) {
        res.status(500).json({ message: "Error in exporting tasks", error: error.message });
    }
};

// Export user-task summary report
const exportUsersReport = async (req, res) => {
    try {
        const users = await User.find().select("name email _id").lean();
        const tasks = await Task.find().populate("assignedTo", "name email _id");

        // Initialize user task map
        const userTaskMap = {};
        users.forEach((user) => {
            userTaskMap[user._id] = {
                name: user.name,
                email: user.email,
                taskCount: 0,
                pendingTasks: 0,
                inProgressTasks: 0,
                completedTasks: 0,
            };
        });

        userTasks.forEach((task) => {
            if (task.assignedTo) {
                task.assignedTo.forEach((user) => {
                    if (userTaskMap[user._id]) {
                        userTaskMap[user._id].taskCount+=1;
                        switch (task.status) {
                            case "pending":
                                userTaskMap[user._id].pendingTasks+=1;
                                break;
                            case "in-progress":
                                userTaskMap[user._id].inProgressTasks+=1;
                                break;
                            case "completed":
                                userTaskMap[user._id].completedTasks+=1;
                                break;
                        }
                    }
                });
            }
        });

        const workbook = new excelJS.Workbook();
        const worksheet = workbook.addWorksheet("User Task Report");

        worksheet.columns = [
            { header: "User Name", key: "name", width: 30 },
            { header: "Email", key: "email", width: 30 },
            { header: "Total Assigned Tasks", key: "taskCount", width: 20 },
            { header: "Pending Tasks", key: "pendingTasks", width: 20 },
            { header: "In Progress Tasks", key: "inProgressTasks", width: 20 },
            { header: "Completed Tasks", key: "completedTasks", width: 20 },
        ];

        Object.values(userTaskMap).forEach((user) => {
            worksheet.addRow(user);
        });

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        res.setHeader(
            "Content-Disposition",
            "attachment; filename=user_task_report.xlsx"
        );

        await workbook.xlsx.write(res).then(() => {
            res.end()
        });
        
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

module.exports = {
    exportTasksReport,
    exportUsersReport,
};
