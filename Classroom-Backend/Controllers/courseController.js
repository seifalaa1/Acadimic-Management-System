const course = require('../Models/courses')
const User = require('../Models/users')
const Room=require('../Models/rooms')
exports.createCourse = async (req, res) => {
    try {
        const { name, dep, year, term, professorUsername } = req.body;

        if (!name || !dep || !year || !term || !professorUsername) {
            return res.status(400).json({ message: "All fields are required including professor username" });
        }
        const existingCourse = await course.findOne({ name, dep, year });
        if (existingCourse) {
            return res.status(400).json({ message: "Course with the same name already exists for this department and year" });
        }


        const professor = await User.findOne({ firstname: professorUsername, role: 'professor' });
        if (!professor) {
            return res.status(404).json({ message: "Professor not found" });
        }

        const count = await course.countDocuments({ dep, year });
        const courseNumber = (count + 1).toString().padStart(2, "0");
        const code = `${dep}${year}${courseNumber}`;

        const newCourse = new course({
            name,
            dep,
            year,
            code,
            term,
            professor: professor._id
        });

        await newCourse.save();

        const students = await User.find({ role: "student", dep, year });
        const studentIds = students.map(student => student._id);

        const room = new Room({
            name: newCourse.name,
            code: newCourse.code,
            course: newCourse._id,
            professor: professor._id,
            students: studentIds,
            term: term
        });

        await room.save();

        res.status(201).json({
            data: newCourse,
            room: room,
            message: "Course and room created successfully"
        });

    } catch (error) {
        console.error(error);


        if (error.code === 11000 && error.keyPattern?.code) {
            return res.status(400).json({ message: "Course code already exists, try again" });
        }

        res.status(500).json({ message: "Error in Course Creation" });
    }
};


exports.updateCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, dep, year } = req.body;

        const courseUpdate = await course.findById(id);
        if (!courseUpdate) {
            return res.status(404).json({ message: "Course not found" });
        }


        if (name && (dep || year)) {
            const depToCheck = dep || courseUpdate.dep;
            const yearToCheck = year || courseUpdate.year;

            const existingCourse = await course.findOne({
                _id: { $ne: id },
                name,
                dep: depToCheck,
                year: yearToCheck
            });

            if (existingCourse) {
                return res.status(400).json({ message: "Another course with the same name exists in this department and year" });
            }
        }

        if (name) courseUpdate.name = name;
        if (dep) courseUpdate.dep = dep;
        if (year) courseUpdate.year = year;


        if (dep || year) {
            const depFinal = courseUpdate.dep;
            const yearFinal = courseUpdate.year;

            const lastCourse = await course
                .find({ dep: depFinal, year: yearFinal })
                .sort({ code: -1 })
                .limit(1);

            let lastCodeNumber = 0;
            if (lastCourse.length > 0) {
                const codeStr = lastCourse[0].code;
                lastCodeNumber = parseInt(codeStr.slice(-2));
            }

            const newCodeNumber = (lastCodeNumber + 1).toString().padStart(2, "0");
            courseUpdate.code = `${depFinal}${yearFinal}${newCodeNumber}`;
        }

        await courseUpdate.save();
        res.status(200).json({ message: 'Course updated successfully', data: courseUpdate });

    } catch (error) {
        console.error(error);

        if (error.code === 11000 && error.keyPattern?.code) {
            return res.status(400).json({ message: "Generated course code already exists, try updating again" });
        }

        res.status(500).json({ message: "Error updating course" });
    }
};


exports.deleteCourse = async (req, res) => {
    const { id } = req.params
    const courseDelete = await course.findByIdAndDelete(id)
    
}