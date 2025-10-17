const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const providerSchema = new mongoose.Schema(
  {
    providerId: {
      type: String,
      default: () => `provider_${uuidv4().split("-")[0]}`
    },
    name: { type: String, required: true },
    apiKey: { type: String, required: true },
    priority: { type: Number, default: 1 },
    dailyLimit: { type: Number, default: 1000 },
    type: {
      type: String,
      enum: ["transactional", "marketing", "alerts"],
      required: true
    },
    enabled: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Provider", providerSchema);
