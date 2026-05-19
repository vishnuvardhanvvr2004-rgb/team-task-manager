const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// CREATE TASK (ADMIN ONLY)
router.post("/", auth, async (req, res) => {
    try {
        if (req.user.role !== "Admin") {
            return res.status(403).json({ message: "Only Admin can create tasks" });
        }

        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            project: req.body.projectId,
            assignedTo: req.body.assignedTo,
            dueDate: req.body.dueDate,
            createdBy: req.user.id
        });

        res.json(task);
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
});

// GET TASKS (Admin sees all, Member sees only assigned)
router.get("/", auth, async (req, res) => {
    try {
        const filter = req.user.role === "Admin" ? {} : { assignedTo: req.user.id };

        const tasks = await Task.find(filter)
            .populate("assignedTo", "name email")
            .populate("project", "name");

        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
});

// UPDATE TASK STATUS
router.put("/:id", auth, async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        // Admin can update anything, Member can only update their own task status
        if (req.user.role !== "Admin" && task.assignedTo.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized" });
        }

        const updated = await Task.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        ).populate("assignedTo", "name email").populate("project", "name");

        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
});

// DELETE TASK (ADMIN ONLY)
router.delete("/:id", auth, async (req, res) => {
    try {
        if (req.user.role !== "Admin") {
            return res.status(403).json({ message: "Only Admin can delete tasks" });
        }

        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: "Task deleted" });
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
});

module.exports = router;