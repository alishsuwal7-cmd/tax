const ClientOnboarding = require("../models/clientonboardingModel");

// Create client onboarding
const createClientOnboarding = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      contactNo,
      residentialAddress,
      country,
      maritalStatus,
      businessType,
      tin,
      dateOfBirth,
      declaration,
      name,
      date,
      signature,
    } = req.body;

    // Check required fields
    if (
      !firstName ||
      !lastName ||
      !email ||
      !contactNo ||
      !residentialAddress ||
      !country ||
      !maritalStatus ||
      !tin ||
      !dateOfBirth ||
      !name ||
      !date
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // Create client
    const client = new ClientOnboarding({
      firstName,
      lastName,
      email,
      contactNo,
      residentialAddress,
      country,
      maritalStatus,
      businessType,
      tin,
      dateOfBirth,
      declaration,
      name,
      date,
      signature,
    });

    // Save to MongoDB
    const savedClient = await client.save();

    return res.status(201).json({
      success: true,
      message: "Client onboarding submitted successfully.",
      data: savedClient,
    });
  } catch (error) {
    console.error("Client onboarding error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit client onboarding.",
      error: error.message,
    });
  }
};

module.exports = {
  createClientOnboarding,
};
