const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    ticketId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ticket",
      required: true
    },

    action: {
      type: String,
      required: true
    },

    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true
    },

    metadata: {
      type: Object
    }

  },
  { timestamps: true }
);

module.exports.ticketActivityModel = mongoose.model(
  "ticketActivity",
  activitySchema
);