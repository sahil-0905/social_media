const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  username: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const postSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  username: { type: String, required: true },
  text: { type: String, default: '' },
  imageUrl: { type: String, default: '' },
  likes: [{ type: String }],        // stores usernames of people who liked
  comments: [commentSchema]
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);