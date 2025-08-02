const express = require('express')
const router = express.Router()
const courseController = require('../Controllers/courseController')
const { auth } = require("../middlewares/auth")

router.post("/create-course",auth(['admin']), courseController.createCourse)
router.put("/update-course/:id",auth(['admin']), courseController.updateCourse)
module.exports = router
