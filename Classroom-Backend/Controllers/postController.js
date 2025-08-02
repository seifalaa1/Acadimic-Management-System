const Post = require('../Models/posts');
const Comment=require('../Models/comments')
exports.createPost = async (req, res) => {
  try {
    const { content, type, attachments } = req.body;
    const { roomId } = req.params;
    const authorId = req.user._id;

    const newPost = await Post.create({
      content,
      type,
      attachments,
      room: roomId,
      author: authorId
    });

    res.status(201).json({
      message: "Post created successfully",
      data: newPost
    });
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getPostsByRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const posts = await Post.find({ room: roomId })
      .populate('author', 'firstname lastname')
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Posts fetched successfully",
      data: posts
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { content, type, attachments } = req.body;
    const userId = req.user._id;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.author.toString() !== userId.toString()) {
      return res.status(403).json({ message: "You are not allowed to update this post" });
    }

    post.content = content || post.content;
    post.type = type || post.type;
    post.attachments = attachments || post.attachments;

    const updatedPost = await post.save();

    res.status(200).json({
      message: "Post updated successfully",
      data: updatedPost
    });
  } catch (error) {
    console.error("Error updating post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


exports.deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user._id;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.author.toString() !== userId.toString()) {
      return res.status(403).json({ message: "You are not allowed to delete this post" });
    }

    await post.deleteOne();

    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { postId } = req.params;
    const { content } = req.body;
    const author = req.user._id;

    const comment = await Comment.create({ post: postId, content, author });

    res.status(201).json({ message: 'Comment added', data: comment });
  } catch (error) {
    console.error("Add Comment Error:", error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getCommentsByPost = async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await Comment.find({ post: postId })
      .populate('author', 'firstname lastname')
      .sort({ createdAt: -1 });

    res.status(200).json({ message: 'Comments fetched', data: comments });
  } catch (error) {
    console.error("Get Comments Error:", error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
