const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const submissionController = require('../Controllers/submissionController');


const { auth } = require('../middlewares/auth');

router.post('/', auth(['student']), upload.single('file'), submissionController.submitAssignment);
router.get('/student/:studentId', submissionController.getSubmissionsByStudent);
module.exports = router;
