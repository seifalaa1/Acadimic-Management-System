const express = require("express");
const router = express.Router();
const controller = require("../Controllers/userController");
const { auth } = require("../middlewares/auth");

router.put("/updateUser/:id", auth(['admin']), controller.updateUser)

router.delete("/deleteUser/:id",auth(['admin']), controller.deleteUser)
router.get('/room/:id', auth(['student']), controller.getRoomDetails)

router.get("/all", auth(["admin"]), controller.getAllUsers);

module.exports = router;
