const express = require("express");
const router = express.Router();
const controller = require("../controllers/syncController");

router.get("/sync/status",controller.getSyncStatus);

module.exports = router;