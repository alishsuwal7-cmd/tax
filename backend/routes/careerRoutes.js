const express = require("express");
const multer = require("multer");
const path = require("path");

const {
  createCareerApplication,
} = require("../controllers/careerController");

const router = express.Router();

// ===============================
// Multer storage configuration
// ===============================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

// ===============================
// File filter
// ===============================
const fileFilter = (req, file, cb) => {
  const allowedTypes = /pdf|doc|docx/;

  const extension = path
    .extname(file.originalname)
    .toLowerCase();

  if (allowedTypes.test(extension)) {
    cb(null, true);
  } else {
    cb(
      new Error("Only PDF, DOC, and DOCX files are allowed.")
    );
  }
};

// ===============================
// Upload middleware
// ===============================
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
});

// ===============================
// Career application route
// ===============================
router.post(
  "/",
  upload.single("cv"),
  createCareerApplication
);

module.exports = router;
