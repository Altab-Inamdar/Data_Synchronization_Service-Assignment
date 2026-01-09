const express = require("express");
const router = express.Router();
const controller = require("../controllers/orderController");

router.post("/orders", controller.createOrder);
router.put("/orders/:id", controller.updateOrder);

module.exports = router;
