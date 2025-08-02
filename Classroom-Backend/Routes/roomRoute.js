const express = require('express');
const router = express.Router();
const roomController = require('../Controllers/roomController');
const { auth } = require('../middlewares/auth');

router.get('/student-rooms', auth(['student']), roomController.getStudentRooms);
router.get('/student-all-rooms', auth(['student']), roomController.getExpectedStudentRooms);
router.post('/:roomId/join', auth(['student']), roomController.joinRoom);
router.post('/:roomId/approve/:studentId', auth(['professor']), roomController.approveJoinRequest);

router.get('/professor/rooms', auth(['professor']), roomController.getProfessorRooms);

router.get('/:roomId/join-requests', auth(['professor']), roomController.getJoinRequests);

router.post('/:roomId/reject-request',auth(['professor']),roomController.rejectRequests)
router.get('/:roomId/users', auth(['student', 'professor']), roomController.getRoomUsers);

router.delete('/:roomId/members/:memberId', auth(['professor']), roomController.deleteMember)

router.get('/allRooms', auth(['admin']), roomController.getAllRooms);
router.delete('/deleteRoom/:roomId', auth(['admin']),roomController.deleteRoom);
module.exports = router;
