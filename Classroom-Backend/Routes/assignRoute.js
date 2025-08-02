const express = require('express');
const router = express.Router();
const assignmentController = require('../Controllers/assignController');
const {auth} = require('../middlewares/auth'); 

router.post('/create-assign', auth(['professor']), assignmentController.createAssignment);
router.get('/room/:roomId', auth(['professor', 'student']), assignmentController.getAssignmentsByRoom);


router.put('/:assignmentId', auth(['professor']), assignmentController.updateAssignment);
router.delete('/:assignmentId', auth(['professor']), assignmentController.deleteAssignment);
router.get('/dashboard/:assignmentId', auth(['professor']), assignmentController.getAssignmentDashboard);

module.exports = router;
