const express = require("express");
const { createProvider } = require("../controllers/providerController");

const router = express.Router();

router.post("/", createProvider);

module.exports = router;
