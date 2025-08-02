const express=require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config();
const app = express()
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected To DB'))
    .catch((err) => console.log("DB Error", err));

app.get('/', (req,res) => {
    res.send('API Running .....')
})

const createUserPath=require('./Routes/authRoute')
const userRoutes=require('./Routes/userRoutes')
const courseRoutes=require('./Routes/courseRoute')
const roomRoutes = require('./Routes/roomRoute')
const postRoutes = require('./Routes/postRoute');
const assignmentRoutes = require('./Routes/assignRoute');
const submissionRoutes = require('./Routes/submissionRoute');

const path = require('path');


app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(cors());
app.use(express.json());
app.use("/api/auth", createUserPath)
app.use("/api/users",userRoutes)
app.use("/api/courses",courseRoutes)
app.use("/api/rooms",roomRoutes)
app.use('/api/posts', postRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/submissions', submissionRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log('Server Is Running');
    
})

