const Assignment = require('../Models/assignment');
const Submission = require('../Models/submission');
const User = require('../Models/users'); // 
exports.createAssignment = async (req, res) => {
  try {
    const { title, description, dueDate, roomId } = req.body;

    const newAssignment = await Assignment.create({
      title,
      description,
      dueDate,
      room: roomId,
      professor: req.user._id 
    });

    res.status(201).json({ message: 'Assignment created', data: newAssignment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.getAssignmentsByRoom = async (req, res) => {
  try {
    const { roomId } = req.params;

    const assignments = await Assignment.find({ room: roomId })
      .populate('room')
      .populate('professor', 'name');

    res.json({ data: assignments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.updateAssignment = async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const { title, description, dueDate } = req.body;

    const updated = await Assignment.findByIdAndUpdate(
      assignmentId,
      { title, description, dueDate },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    res.json({ message: 'Assignment updated', data: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};


exports.deleteAssignment = async (req, res) => {
  try {
    const { assignmentId } = req.params;

    const deleted = await Assignment.findByIdAndDelete(assignmentId);

    if (!deleted) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    res.json({ message: 'Assignment deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};




// exports.getAssignmentDashboard = async (req, res) => {
//   try {
//     const { assignmentId } = req.params;
//         const assignment = await Assignment.findById(assignmentId)
//       .populate({
//         path: 'room',
//         populate: {
//           path: 'students',
//           model: 'User'
//         }
//       });
      
//       if (!assignment) return res.status(404).json({ message: 'Assignment not found' });
//     const room = assignment.room;
//     const students = room.students;
    
//     const submissions = await Submission.find({ assignment: assignmentId }).populate('student');

//     const submittedStudentIds = submissions.map(s => s.student._id.toString());

//     const submitted = submissions.map(s => ({
//       studentId: s.student._id,
//       name: `${s.student.firstname} ${s.student.lastname}`,
//       submittedAt: s.submittedAt,
//       isLate: s.isLate,
//     }));

//     const notSubmitted = students
//       .filter(s => !submittedStudentIds.includes(s._id.toString()))
//       .map(s => ({
//         studentId: s._id,
//         name: `${s.firstname} ${s.lastname}`,
//       }));

//     res.json({
//       assignment: {
//         title: assignment.title,
//         dueDate: assignment.dueDate,
//         description: assignment.description,
//       },
//       submitted,
//       notSubmitted,
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error', error: err.message });
//   }
// };

exports.getAssignmentDashboard = async (req, res) => {
  try {
    const { assignmentId } = req.params;

    const assignment = await Assignment.findById(assignmentId)
      .populate({
        path: 'room',
        populate: {
          path: 'students',
          model: 'User'
        }
      });

    if (!assignment) return res.status(404).json({ message: 'Assignment not found' });

    const room = assignment.room;
    const students = room.students;

    const submissions = await Submission.find({ assignment: assignmentId }).populate('student');

    const submittedStudentIds = submissions.map(s => s.student._id.toString());

    const submitted = submissions.map(s => {
      const hasText = !!s.text;
      const hasFile = !!s.file;
      let fileType = null;

      if (hasFile) {
        const ext = s.file.split('.').pop().toLowerCase();
        if (['jpg', 'jpeg', 'png', 'gif'].includes(ext)) {
          fileType = 'image';
        } else if (ext === 'pdf') {
          fileType = 'pdf';
        } else {
          fileType = 'other';
        }
      }

      return {
        studentId: s.student._id,
        name: `${s.student.firstname} ${s.student.lastname}`,
        submittedAt: s.submittedAt,
        isLate: s.isLate,
        text: s.text || null,
        file: s.file || null,
        fileType,
        submissionType: hasText && hasFile
          ? 'Text & File'
          : hasText
          ? 'Text only'
          : hasFile
          ? 'File only'
          : 'None'
      };
    });

    const notSubmitted = students
      .filter(s => !submittedStudentIds.includes(s._id.toString()))
      .map(s => ({
        studentId: s._id,
        name: `${s.firstname} ${s.lastname}`,
      }));

    res.json({
      assignment: {
        title: assignment.title,
        dueDate: assignment.dueDate,
        description: assignment.description,
      },
      submitted,
      notSubmitted,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
