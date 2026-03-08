const mongoose = require("mongoose");


const embedSchema = mongoose.Schema({
    title: {
        type: String,
    },
    description: {
        type: String,
    },
    ticketId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ticket",
    },
    suggestions: {
        type: [mongoose.Schema.Types.Mixed],
        default: []
    },
    embedding: { type: [Number] }
}, { timestamps: true })


module.exports.embedModel = mongoose.model("embedding", embedSchema);