const Template = require("../models/Template");

exports.createTemplate = async (req, res) => {
  try {
    const { name, subject, body, variables, category } = req.body;

    if (!name || !subject || !body || !category) {
      return res.status(400).json({ message: "name, subject, body, and category are required" });
    }

    // check if template with same name already exists
    const existing = await Template.findOne({ name });
    if (existing) {
      // increment version instead of error (optional enhancement)
      const newVersion = existing.version + 1;
      const newTemplate = new Template({
        name,
        subject,
        body,
        variables,
        category,
        version: newVersion
      });
      await newTemplate.save();
      return res.status(201).json({
        id: newTemplate.templateId,
        name: newTemplate.name,
        version: newTemplate.version,
        createdAt: newTemplate.createdAt
      });
    }

    // create new template
    const template = new Template({
      name,
      subject,
      body,
      variables,
      category
    });

    await template.save();

    res.status(201).json({
      id: template.templateId,
      name: template.name,
      version: template.version,
      createdAt: template.createdAt
    });
  } catch (error) {
    console.error("❌ Error creating template:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
