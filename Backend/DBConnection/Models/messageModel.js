const mongoose = require("mongoose");

const ticketMessageSchema = new mongoose.Schema(
{
  ticket: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ticket",
    required: true
  },

  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true
  },

  message: {
    type: String,
    required: true
  }

},
{ timestamps: true }
);

module.exports.messageModel = mongoose.model("message", ticketMessageSchema);