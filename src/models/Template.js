const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const templateSchema = new mongoose.Schema(
  {
    templateId: {
      type: String,
      default: () => `template_${uuidv4().split("-")[0]}`
    },
    name: { type: String, required: true, unique: true },
    subject: { type: String, required: true },
    body: { type: String, required: true },
    variables: { type: [String], default: [] },
    category: {
      type: String,
      enum: ["transactional", "marketing", "alerts"],
      required: true
    },
    version: { type: Number, default: 1 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Template", templateSchema);
