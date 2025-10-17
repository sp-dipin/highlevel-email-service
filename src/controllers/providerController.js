const Provider = require("../models/Provider");

exports.createProvider = async (req, res) => {
  try {
    console.log(req.body)
    const { name, apiKey, priority, dailyLimit, type, enabled } = req.body;

    if (!name || !apiKey || !type) {
      return res.status(400).json({ message: "name, apiKey, and type are required" });
    }

    const provider = new Provider({
      name,
      apiKey,
      priority,
      dailyLimit,
      type,
      enabled
    });

    await provider.save();

    res.status(201).json({
      id: provider.providerId,
      name: provider.name,
      priority: provider.priority,
      type: provider.type,
      createdAt: provider.createdAt
    });
  } catch (error) {
    console.error("❌ Error creating provider:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
