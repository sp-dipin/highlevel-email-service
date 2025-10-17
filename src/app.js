const express = require("express");
const bodyParser = require("body-parser");
const morgan = require("morgan");
const cors = require("cors");
const dotenv = require("dotenv");
const {connectDB} = require("./config/db");
const providersRouter = require("./routes/providers");
const templatesRouter = require("./routes/templates");

dotenv.config();
const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(bodyParser.json());

connectDB();

app.use("/api/providers", providersRouter);
app.use("/api/templates", templatesRouter);

app.get("/", (req, res) => {
  res.send("Email Notification Service is running 🚀");
});

module.exports = app;
