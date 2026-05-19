const express = require("express");
const Project = require("../models/Project");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// CREATE PROJECT (ADMIN ONLY)
router.post("/", auth, async (req, res) => {
    try {
        if (req.user.role !== "Admin") {
            return res.status(403).json({ message: "Only Admin can create project" });
        }

        const project = await Project.create({
            name: req.body.name,
            description: req.body.description,
            createdBy: req.user.id
        });

        res.json(project);
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
});

// GET ALL PROJECTS
router.get("/", auth, async (req, res) => {
    try {
        const projects = await Project.find()
            .populate("members", "name email role")
            .populate("createdBy", "name email");
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
});

// ADD MEMBER TO PROJECT (ADMIN ONLY)
router.post("/:id/members", auth, async (req, res) => {
    try {
        if (req.user.role !== "Admin") {
            return res.status(403).json({ message: "Only Admin can add members" });
        }

        const project = await Project.findByIdAndUpdate(
            req.params.id,
            { $addToSet: { members: req.body.userId } },
            { new: true }
        ).populate("members", "name email role");

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        res.json(project);
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
});

// DELETE PROJECT (ADMIN ONLY)
router.delete("/:id", auth, async (req, res) => {
    try {
        if (req.user.role !== "Admin") {
            return res.status(403).json({ message: "Only Admin can delete project" });
        }

        await Project.findByIdAndDelete(req.params.id);
        res.json({ message: "Project deleted" });
    } catch (err) {
        res.status(500).json({ message: "Server error", err });
    }
});

module.exports = router;