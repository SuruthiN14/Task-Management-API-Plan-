
const mongoose = require("mongoose");
const Task = require("../models/taskModel");

// 1. CREATE TASK
const createTask = async (req, res, next) => {
    try {
        const {
            title,
            description,
            status,
            priority,
            dueDate,
            category
        } = req.body;

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required."
            });
        }

        const task = await Task.create({
            title: title.trim(),
            description,
            status,
            priority,
            dueDate,
            category
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully!",
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// 2. GET ALL TASKS + FILTER + SEARCH + SORT + PAGINATION
const getAllTasks = async (req, res, next) => {
    try {
        const {
            status,
            priority,
            search,
            sort,
            category
        } = req.query;

        // Pagination
        const page = Number(req.query.page ?? 1);
        const limit = Number(req.query.limit ?? 10);

        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Page must be positive and limit must be between 1 and 100."
            });
        }

        const filter = {};

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        if (category) {
            filter.category = category;
        }

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        let sortOption = { createdAt: -1 };

        if (sort === "oldest") {
            sortOption = { createdAt: 1 };
        } else if (sort === "dueDate") {
            sortOption = { dueDate: 1 };
        } else if (sort && sort !== "latest") {
            return res.status(400).json({
                success: false,
                message: "Invalid sort value. Use latest, oldest or dueDate."
            });
        }

        const totalTasks = await Task.countDocuments(filter);

        const tasks = await Task.find(filter)
            .sort(sortOption)
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            success: true,
            page,
            limit,
            totalTasks,
            totalPages: Math.ceil(totalTasks / limit),
            count: tasks.length,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};

// 3. GET SINGLE TASK
const getTaskById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID."
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found."
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// 4. UPDATE TASK
const updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID."
            });
        }

        const allowedFields = [
            "title",
            "description",
            "status",
            "priority",
            "dueDate",
            "category"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide at least one valid field to update."
            });
        }

        if (
            updates.title !== undefined &&
            (typeof updates.title !== "string" || !updates.title.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Task title cannot be empty."
            });
        }

        if (updates.title !== undefined) {
            updates.title = updates.title.trim();
        }

        const task = await Task.findByIdAndUpdate(
            id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully!",
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// 5. DELETE TASK
const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID."
            });
        }

        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully!"
        });
    } catch (error) {
        next(error);
    }
};

// 6. TASK SUMMARY
const getTaskStats = async (req, res, next) => {
    try {
        const [total, pending, inProgress, completed] =
            await Promise.all([
                Task.countDocuments(),
                Task.countDocuments({ status: "Pending" }),
                Task.countDocuments({ status: "In Progress" }),
                Task.countDocuments({ status: "Completed" })
            ]);

        res.status(200).json({
            success: true,
            data: {
                total,
                pending,
                inProgress,
                completed
            }
        });
    } catch (error) {
        next(error);
    }
};

// 7. GET OVERDUE TASKS
// GET OVERDUE TASKS
const getOverdueTasks = async (req, res, next) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const tasks = await Task.find({
            dueDate: { $lt: today },
            status: { $ne: "Completed" }
        }).sort({ dueDate: 1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            message: "Overdue tasks retrieved successfully!",
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats,
    getOverdueTasks
};
