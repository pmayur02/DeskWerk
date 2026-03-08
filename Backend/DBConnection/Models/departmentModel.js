const mongoose = require("mongoose");


const departmentSchema = mongoose.Schema({
    deptName: {
        type: String,
        required: true
    },
    deptEmail: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    deptContact: {
        type: String,
        required: true
    },
    orgId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "organisation",
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    }
}, { timestamps: true })


module.exports.departmentModel = mongoose.model("department", departmentSchema);

