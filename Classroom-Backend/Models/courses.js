const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    name: {
        type: String,
        required:true
    },
    dep: {
        type: String,
        enum: ["IS", "IT", "CS", "GN"],
        required:true
    },
    year: {
        type: String,
        required: true,
        enum: ["1", "2", "3", "4"]
    },
    code: {
        type: String,
        unique:true
    },
    term: {
        type: String,
        enum: ['first', 'second'],
        required: true
    },
    professor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("course", courseSchema);
