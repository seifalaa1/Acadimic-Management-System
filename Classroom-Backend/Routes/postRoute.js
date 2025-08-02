const express = require('express');
const router = express.Router();
const postController = require('../Controllers/postController');
const {auth} = require('../middlewares/auth');

router.post('/room/:roomId/post', auth(['professor']), postController.createPost);
router.get('/room/:roomId/posts', auth(['student', 'professor']), postController.getPostsByRoom);


router.put('/:postId', auth(['professor']), postController.updatePost);
router.delete('/:postId', auth(['professor']), postController.deletePost);

router.post('/:postId/comments', auth(['student','professor']), postController.addComment);
router.get('/:postId/comments', auth(['student','professor']), postController.getCommentsByPost);

module.exports = router;
