const express = require("express");
const { createTemplate } = require("../controllers/templateController");

const router = express.Router();

router.post("/", createTemplate);

module.exports = router;
