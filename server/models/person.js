const mongoose = require("mongoose");
const savedImageSchema = new mongoose.Schema({
  imageUrl: {
    type: String,
    required: true,
  },
  prompt: {
    type: String,
    required: true,
  },
  filename: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const personSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },

  // ADD THESE FIELDS FOR OTP PASSWORD RESET
  resetOTP: {
    type: String,
    default: null,
  },
  resetOTPExpires: {
    type: Date,
    default: null,
  },

  savedImages: [savedImageSchema], // Array of saved images
  createdAt: { type: Date, default: Date.now },
});
const PersonModel = mongoose.model("Person", personSchema);
module.exports = PersonModel;
