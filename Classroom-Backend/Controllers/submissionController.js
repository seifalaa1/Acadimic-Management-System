const Submission = require('../Models/submission');
const Assignment = require('../Models/assignment');

exports.submitAssignment = async (req, res) => {
  try {
    const { assignmentId, text } = req.body;
    const studentId = req.user._id; 
    if (!text && !req.file) {
    return res.status(400).json({ message: 'Submission must include either text or a file.' });
    }
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) return res.status(404).json({ message: 'Assignment not found' });

    const existingSubmission = await Submission.findOne({
    student: studentId,
    assignment: assignmentId,
    });

    if (existingSubmission) {
    return res.status(400).json({ message: 'You already submitted this assignment.' });
    }


    const submittedAt = new Date();
    const isLate = submittedAt > new Date(assignment.dueDate);

    const submission = new Submission({
        assignment: assignmentId,
        student: studentId,
        submittedAt,
        isLate,
        text,
      // file: req.file ? req.file.path : undefined
        file: req.file ? `/uploads/${req.file.filename}` : undefined

    });

    await submission.save();
    res.status(201).json({ message: 'Submitted successfully', submission });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong' });
  }
};

exports.getSubmissionsByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;

    const submissions = await Submission.find({ student: studentId })
      .populate('assignment')
      .populate('student');  

    res.status(200).json({ data: submissions });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch submissions', error: err.message });
  }
};