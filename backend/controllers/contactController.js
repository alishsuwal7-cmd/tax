const Contact = require("../models/contactModel");

const createContact = async (req, res) => {
  try {
    const {
      fullName,
      email,
      country,
      mobile,
      subject,
      message,
    } = req.body;

    if (!fullName || !email || !country || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    const contact = await Contact.create({
      fullName,
      email,
      country,
      mobile,
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Message sent successfully.",
      data: contact,
    });
  } catch (error) {
    console.error("Contact Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error.",
      error: error.message,
    });
  }
};

module.exports = {
  createContact,
};
