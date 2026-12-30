
const express = require("express");
const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats,
    getOverdueTasks
} = require("../controllers/taskController");

router.post("/", createTask);

router.get("/stats", getTaskStats);
router.get("/overdue", getOverdueTasks);

router.get("/", getAllTasks);

router.get("/:id", getTaskById);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
