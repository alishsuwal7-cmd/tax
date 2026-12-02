const express = require("express");

const {
  createClientOnboarding,
} = require("../controllers/clientonboardingController");

const router = express.Router();

// POST /api/client-onboarding
router.post("/", createClientOnboarding);

module.exports = router;
