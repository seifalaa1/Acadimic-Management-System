const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true
  },
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', 
    required: true
  },
  type: {
    type: String,
    enum: ['announcement', 'assignment', 'question'],
    default: 'announcement'
  },
  attachments: [
    {
      url: String,
      name: String
    }
  ],
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);
