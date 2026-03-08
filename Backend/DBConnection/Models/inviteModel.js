const mongoose = require("mongoose");

const InviteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: { type: String, required: true },
  employeeCode: {
    type: String,
    required: true,
    unique: true
  },
  role: {
    type: String,
    enum: ["admin", "agent", "solver", "user"],
    default: "user"
  },
  tenantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "organisation",
    required: true
  },
  tokenHash: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  isUsed: { type: Boolean, default: false },
  sentBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  }
}, { timestamps: true });


module.exports.inviteModel = mongoose.model("invite", InviteSchema);
