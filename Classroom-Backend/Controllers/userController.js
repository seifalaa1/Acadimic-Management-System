const User = require('../Models/users');
const Room = require('../Models/rooms');
exports.updateUser = async (req, res) => {
    try {
    const updatedUser = await User.findOneAndUpdate({_id:req.params.id}, req.body, {
            new:true
        })

        if (!updatedUser) {
            return res.status(401).json({message : "User Not Found "})
        }
        res.status(200).json(
            {
                message:"User Updated Successfully",
                data: updatedUser
            })
    }
    catch (err) {
        console.error("Error in deleteUser:", err);
        res.status(500).json({message:"Server Error"})
    }
}

exports.deleteUser = async (req, res) => {
    try {
        
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        if (!deletedUser) {
            return res.status(401).json({message:"User Not Found"})
        }
        res.status(200).json({
            message: "User Deleted Successfully",
            data:deletedUser
        })
    }
    catch (err) {
        return res.status(500).json({ message:"Server Error"})
    }

}

exports.getRoomDetails = async (req, res) => {
  try {
    const student = req.user;

    if (!student || student.role !== 'student') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const roomId = req.params.id;

    const room = await Room.findById(roomId)
      .populate('professor', 'firstname lastname')
      .populate('course');

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    const isJoined = room.students.some(id => id.toString() === student._id.toString());

    if (!isJoined) {
      return res.status(403).json({ message: 'You are not enrolled in this room' });
    }

    res.status(200).json({
      message: 'Room details fetched successfully',
      room
    });
  } catch (error) {
    console.error('Error fetching room details:', error.message);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, '-password'); 
    res.status(200).json({ message: 'All users fetched', users });
  } catch (error) {
    console.error("Error fetching users:", error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};
