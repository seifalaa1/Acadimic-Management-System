const mongoose = require('mongoose')

const roomSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        
    },
    code: {
        type: String,
        unique: true,
        required:true
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "course",
        required:true
    },
    professor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true
    },
    students: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
     waitingList: [   
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    term: {
        type: String,
        enum: ['first', 'second'],
        required:true
    }

}, { timestamps: true })

module.exports = mongoose.model('Room', roomSchema);