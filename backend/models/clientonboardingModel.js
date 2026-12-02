const mongoose = require("mongoose");

const clientOnboardingSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    contactNo: {
      type: String,
      required: true,
      trim: true,
    },

    residentialAddress: {
      type: String,
      required: true,
      trim: true,
    },

    country: {
      type: String,
      required: true,
      trim: true,
    },

    maritalStatus: {
      type: String,
      required: true,
      trim: true,
    },

    businessType: {
      type: String,
      default: "individual",
      trim: true,
    },

    tin: {
      type: String,
      required: true,
      trim: true,
    },

    dateOfBirth: {
      type: Date,
      required: true,
    },

    declaration: {
      type: String,
      default: "",
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    date: {
      type: Date,
      required: true,
    },

    signature: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const ClientOnboarding = mongoose.model(
  "ClientOnboarding",
  clientOnboardingSchema
);

module.exports = ClientOnboarding;
