const Career = require("../models/careerModel");

const createCareerApplication = async (req, res) => {
  try {
    const {
      fullName,
      email,
      mobile,
      country,
      position,
      experience,
      linkedin,
      coverLetter,
    } = req.body;

    // Required fields
    if (
      !fullName ||
      !email ||
      !mobile ||
      !country ||
      !position ||
      !experience ||
      !coverLetter
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // Check CV
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload your CV.",
      });
    }

    const application = await Career.create({
      fullName,
      email,
      mobile,
      country,
      position,
      experience,
      linkedin,
      coverLetter,
      cv: req.file.filename,
    });

    res.status(201).json({
      success: true,
      message: "Career application submitted successfully.",
      data: application,
    });
  } catch (error) {
    console.error("Career Controller Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
      error: error.message,
    });
  }
};

module.exports = {
  createCareerApplication,
};
