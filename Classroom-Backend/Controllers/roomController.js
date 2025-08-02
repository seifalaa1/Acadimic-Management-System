const Room = require('../Models/rooms');
const course = require('../Models/courses');
const User = require('../Models/users');

function getCurrentTerm() {
    const month = new Date().getMonth() + 1;
    return (month >= 1 && month <= 6) ? 'second' : 'first';
}


exports.getStudentRooms = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized: No user found" });
        }

        const student = req.user;

        if (student.role !== "student") {
            return res.status(403).json({ message: "Not authorized: User is not a student" });
        }

        if (!student.dep || !student.year) {
            return res.status(400).json({ message: "Student department or year is missing" });
        }

        const term = getCurrentTerm();

        console.log("Fetching rooms for student:", student._id, "Term:", term);
        console.log("Student data:", {
            id: student._id,
            dep: student.dep,
            year: student.year,
            role: student.role
        });

        const rooms = await Room.find({
            term,
            students: student._id,
        })
            .populate({
                path: "course",
                match: {
                    dep: student.dep,
                    year: student.year
                }
            })
            .populate("professor", "firstname lastname");

        console.log("Rooms before filtering:", rooms);

        const filteredRooms = rooms.filter(room => room.course !== null);

        console.log("Rooms after filtering:", filteredRooms);

        if (filteredRooms.length === 0) {
            return res.status(200).json({
                message: "No rooms found for the student in the current term",
                term,
                data: []
            });
        }

        res.status(200).json({
            message: "Student rooms fetched successfully",
            term,
            total: filteredRooms.length,
            data: filteredRooms
        });
    } catch (error) {
        console.error("Error fetching student rooms:", error.message);
        res.status(500).json({ message: "Error fetching student rooms" });
    }
};

exports.getExpectedStudentRooms = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized: No user found" });
        }

        const student = req.user;

        if (student.role !== "student") {
            return res.status(403).json({ message: "Not authorized: User is not a student" });
        }

        if (!student.dep || !student.year) {
            return res.status(400).json({ message: "Student department or year is missing" });
        }

        const term = getCurrentTerm();

        const expectedRooms = await Room.find({ term })
            .populate({
                path: "course",
                match: {
                    dep: student.dep,
                    year: student.year
                }
            })
            .populate("professor", "firstname lastname");

        const filteredRooms = expectedRooms.filter(room => room.course !== null);

        const roomsWithJoinStatus = filteredRooms.map(room => {
        const isJoined = room.students.some(id => id.toString() === student._id.toString());
        const isRequested = room.waitingList.some(id => id.toString() === student._id.toString());
        return {
        ...room.toObject(),
        joined: isJoined,
        requested: isRequested
    };
});


        res.status(200).json({
            message: "Expected student rooms fetched successfully",
            term,
            total: roomsWithJoinStatus.length,
            data: roomsWithJoinStatus
        });

    } catch (error) {
        console.error("Error fetching expected student rooms:", error);
        res.status(500).json({ message: "Error fetching expected student rooms" });
    }
};


exports.joinRoom = async (req, res) => {
  try {
    const student = req.user;

    if (!student || student.role !== "student") {
      return res.status(403).json({ message: "Not authorized" });
    }

    const roomId = req.params.roomId;

    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    const alreadyInWaitingList = room.waitingList.includes(student._id);
    const alreadyJoined = room.students.includes(student._id);
    
    if (alreadyJoined) {
      return res.status(400).json({ message: "You are already in this room" });
    }

    if (alreadyInWaitingList) {
      return res.status(400).json({ message: "You have already requested to join this room" });
    }

    room.waitingList.push(student._id);
    await room.save();

    res.status(200).json({ message: "Join request sent successfully. Waiting for approval." });
  } catch (error) {
    console.error("Join room error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};


exports.approveJoinRequest = async (req, res) => {
  try {
    const professor = req.user;

    if (!professor || professor.role !== "professor") {
      return res.status(403).json({ message: "Not authorized: Only professors can approve" });
    }

    const roomId = req.params.roomId;
    const studentId = req.params.studentId;

    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (room.professor.toString() !== professor._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to approve join requests for this room" });
    }

    const isInWaitingList = room.waitingList.includes(studentId);
    if (!isInWaitingList) {
      return res.status(400).json({ message: "This student has not requested to join this room" });
    }

    room.waitingList = room.waitingList.filter(id => id.toString() !== studentId);
    room.students.push(studentId);

    await room.save();

    res.status(200).json({ message: "Student added to the room successfully" });
  } catch (error) {
    console.error("Approve join request error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};


exports.getProfessorRooms = async (req, res) => {
  try {
    const professor = req.user;

    if (!professor || professor.role !== "professor") {
      return res.status(403).json({ message: "Not authorized: Only professors can access their rooms" });
    }

    const rooms = await Room.find({ professor: professor._id })
      .populate("course", "name dep year")
      .populate("students", "firstname lastname")
      .sort({ createdAt: -1 });

    if (rooms.length === 0) {
      return res.status(200).json({ message: "No rooms found for this professor", data: [] });
    }

    res.status(200).json({
      message: "Professor rooms fetched successfully",
      total: rooms.length,
      data: rooms
    });

  } catch (error) {
    console.error("Error fetching professor rooms:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getJoinRequests = async (req, res) => {
  try {
    const professor = req.user;

    if (!professor || professor.role !== "professor") {
      return res.status(403).json({ message: "Not authorized: Only professors can view join requests" });
    }

    const roomId = req.params.roomId;

    const room = await Room.findById(roomId)
      .populate("waitingList", "firstname lastname email dep year code")
      .populate("course", "name");

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (room.professor.toString() !== professor._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to view this room's join requests" });
    }

    res.status(200).json({
      message: "Join requests fetched successfully",
      roomName: room.name,
      courseName: room.course?.name,
      joinRequests: room.waitingList.map(student => ({
        studentId: student._id,
        name: `${student.firstname} ${student.lastname}`,
        code:student.code,
        email: student.email,
        dep: student.dep.toUpperCase(),
        year:student.year
      }))
    });

  } catch (error) {
    console.error("Error fetching join requests:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.rejectRequests= async(req, res) => {
  const { roomId } = req.params;
  const { studentId } = req.body;

  try {
    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ message: 'Room not found' });

        room.waitingList = room.waitingList.filter(id => id.toString() !== studentId);
    
    await room.save();

    res.status(200).json({ message: 'Join request rejected' });
  } catch (error) {
    console.error('Reject join request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getRoomUsers = async (req, res) => {
  try {
    const roomId = req.params.roomId;

    const room = await Room.findById(roomId)
      .populate("students", "firstname lastname email code dep year")
      .populate("professor", "firstname lastname email code");

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    res.status(200).json({
      message: "Room users fetched successfully",
      roomName: room.name,
      courseCode: room.code,
      professor: {
        id: room.professor._id,
        name: `${room.professor.firstname} ${room.professor.lastname}`,
        email: room.professor.email,
        code: room.professor.code,
      },
      students: room.students.map(student => ({
        id: student._id,
        name: `${student.firstname} ${student.lastname}`,
        email: student.email,
        code: student.code,
        dep: student.dep,
        year: student.year
      }))
    });
  } catch (error) {
    console.error("Error fetching room users:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.deleteMember = async (req, res) => {
  try {
    const { roomId, memberId } = req.params;

    
    const room = await Room.findOne({ _id:roomId });

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    const isProfessor = room.professor.toString() === memberId;
    const isStudent = room.students.some(student => student.toString() === memberId);

    if (!isProfessor && !isStudent) {
      return res.status(404).json({ message: 'Member not found in this room' });
    }

    if (isProfessor) {
      room.professor = null; 
    }

    if (isStudent) {
      room.students = room.students.filter(student => student.toString() !== memberId);
    }

    await room.save();

    res.status(200).json({ message: 'Member deleted successfully' });
  } catch (error) {
    console.error('Error deleting member:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAllRooms = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admins can access this route" });
    }

    const rooms = await Room.find({})
      .populate("course", "name dep year")
      .populate("professor", "firstname lastname email")
      .populate("students", "firstname lastname")
      .sort({ createdAt: -1 });

    res.status(200).json({ message: "All rooms fetched", data: rooms });
  } catch (error) {
    console.error("Admin fetch rooms error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.deleteRoom = async (req, res) => {
  try {
    const deleted = await Room.findByIdAndDelete(req.params.roomId);
    if (!deleted) return res.status(404).json({ message: 'Room not found' });
    res.status(200).json({ message: 'Room deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting room', error });
  }
};