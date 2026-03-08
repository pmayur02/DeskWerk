const mongoose = require("mongoose");


const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    employeeCode: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true,
        enum: ["admin", "agent", "resolver", "user"],
        default: "user"
    },
    status: {
        type: String,
        required: true,
        enum: ["active", "inactive"],
        default: "active"
    },
    orgId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "organisation",
        required: true
    },
    deptId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "department",
        required: true,
        required: function () {
            return this.role !== "admin";
        }

    },
    pendingTicketsCount: {
        type: Number,
        default: 0,
        min: 0
    },
    setPasswordToken: { type: String, default: "" },
    setPasswordTokenExpiry: { type: Date },

}, { timestamps: true })

module.exports.userModel = mongoose.model("user", userSchema);