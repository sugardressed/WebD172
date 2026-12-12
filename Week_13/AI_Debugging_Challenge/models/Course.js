const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    units: { type: Number, required: true }
});

module.exports = mongoose.model("Course", courseSchema);
