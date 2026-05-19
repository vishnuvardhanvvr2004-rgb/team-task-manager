const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title: String,
    description: String,

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project"
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    dueDate: Date

}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);