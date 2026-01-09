const express = require("express");
const router = express.Router();
const controller = require("../controllers/userController");

router.post("/users", controller.createUser);
router.put("/users/:id", controller.updateUser);

module.exports = router;
