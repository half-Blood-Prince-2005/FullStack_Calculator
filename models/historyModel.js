const mongoose = require("mongoose");

const historySchema = new mongoose.Schema({
    calBody: {
        type: String,
        required: true
    },
    calRes: {
        type: String,
        required: true
    }
}, { timestamps: true }); // adds createdAt & updatedAt

module.exports = mongoose.model("History", historySchema);
