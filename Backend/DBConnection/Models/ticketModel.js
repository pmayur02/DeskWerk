const mongoose = require("mongoose");


const ticketSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
    },
    agentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
    },
    resolverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
    },
    assignedRole: { type: String, enum: ["agent", "resolver"] },
    orgId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "organisation",
        required: true
    },
    deptId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "department",
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
    },
    status: {
        type: String,
        enum: [
            "open",
            "assigned_to_agent",
            "in-progress",
            "escalated_to_resolver",
            "resolved",
            "closed",
            "reopened"
        ],
        default: "open"
    },
    priority: {
        type: String,
        enum: ["low", "medium", "high", "urgent"],
        default: "medium",
    },
    resolvedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    escalationLevel: { type: Number, default: 1 },
}, { timestamps: true })


module.exports.ticketModel = mongoose.model("ticket", ticketSchema);