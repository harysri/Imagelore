//server/Routes/Auth.js
const express = require("express");
const router = express.Router();
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const PersonModel = require("../models/person.js");
//import authenticate middleware
const authenticateUser = require("../middlewares/authenticate.js");
//import nodemailer for sending forgot password emails
const nodemailer = require("nodemailer");

dotenv.config();

//user login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  //validation of email
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  try {
    const user = await PersonModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    //check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign(
      {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        createdAt: user.createdAt,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.json({
      token,
      user: { _id: user._id, fullName: user.fullName, email: user.email },
    });
  } catch (err) {
    console.error("Error during login:", err);
    res.status(500).json({ message: "Server error" });
  }
});

//configure emailer transporter with gmail
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // Your Gmail address
    pass: process.env.EMAIL_APP_PASSWORD, // Gmail App Password (NOT regular password)
  },
});

//user signup
router.post("/signup", async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;
    //validation of all fields
    if (!fullName || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }
    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters" });
    }
    const existingUser = await PersonModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already in use" });
    }
    // Hash password and create new user
    const hashedPassword = await bcrypt.hash(password, 10);
    const newPerson = new PersonModel({
      fullName,
      email,
      password: hashedPassword,
    });
    await newPerson.save();

    // Send welcome email
    try {
      const welcomeEmailOptions = {
        from: `"ImageLore" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Welcome to ImageLore",
        html: `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="x-apple-disable-message-reformatting">
      <meta name="color-scheme" content="light">
      <meta name="supported-color-schemes" content="light">
      <style>
        :root {
          color-scheme: light;
        }
        body {
          font-family: 'Instrument Sans', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background-color: #ffffff;
          margin: 0;
          padding: 0;
          color: #231f20;
        }
        .email-container {
          max-width: 600px;
          margin: 40px auto;
          background: #ffffff;
          border: 1px solid #231f2014;
          border-radius: 28px;
          overflow: hidden;
          box-shadow: 0 16px 40px #231f2014;
        }

        /* Header */
        .header {
          background: #ffffff;
          padding: 40px 32px 24px;
        }
        .eyebrow {
          font-family: 'IBM Plex Mono', 'Courier New', monospace;
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #231f2099;
          margin: 0 0 14px;
        }
        .wordmark {
          font-family: 'Bricolage Grotesque', 'Segoe UI', sans-serif;
          font-size: 34px;
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.1;
          color: #231f20;
          margin: 0;
        }
        .wordmark .accent {
          color: #ff6b00;
        }

        /* Content */
        .content {
          padding: 8px 32px 40px;
        }
        .welcome-text {
          font-family: 'Bricolage Grotesque', 'Segoe UI', sans-serif;
          font-size: 28px;
          line-height: 1.2;
          letter-spacing: -0.01em;
          color: #231f20;
          margin: 0 0 16px;
        }
        .lead {
          font-size: 16px;
          line-height: 1.6;
          color: #231f20b3;
          margin: 0 0 8px;
        }
        .lead strong {
          color: #231f20;
        }
        .hairline {
          height: 1px;
          background: #231f2014;
          margin: 28px 0;
        }

        /* Features */
        .section-eyebrow {
          font-family: 'IBM Plex Mono', 'Courier New', monospace;
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #231f2099;
          margin: 0 0 16px;
        }
        .feature-item {
          margin: 0 0 18px;
        }
        .feature-title {
          color: #231f20;
          font-weight: 600;
          font-size: 15px;
          margin-bottom: 3px;
        }
        .feature-desc {
          color: #231f20b3;
          font-size: 14px;
          line-height: 1.5;
          margin: 0;
        }

        /* Tips panel */
        .tips-panel {
          background: #f7f7f7;
          border-radius: 14px;
          padding: 20px 22px;
          margin: 24px 0 0;
        }
        .tips-title {
          color: #231f20;
          font-size: 15px;
          font-weight: 600;
          margin: 0 0 10px;
        }
        .tips-list {
          margin: 0;
          padding-left: 18px;
          color: #231f20b3;
          font-size: 14px;
          line-height: 1.8;
        }

        /* Footer */
        .footer {
          background: #fafafa;
          border-top: 1px solid #231f2014;
          padding: 24px 32px;
          text-align: center;
        }
        .footer-meta {
          font-family: 'IBM Plex Mono', 'Courier New', monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #231f2080;
          margin: 0;
        }

        @media (max-width: 640px) {
          .email-container { margin: 0; border-radius: 0; border: none; box-shadow: none; }
          .header, .content, .footer { padding-left: 20px; padding-right: 20px; }
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <!-- Header -->
        <div class="header">
          <p class="eyebrow">Your creative AI studio</p>
          <h1 class="wordmark">ImageLore<span class="accent">.</span></h1>
        </div>

        <!-- Content -->
        <div class="content">
          <p class="welcome-text">Welcome, ${fullName}.</p>

          <p class="lead">
            We're glad to have you in the <strong>ImageLore</strong> community.
            You now have access to a set of AI tools built to move your creative
            and academic work forward.
          </p>

          <div class="hairline"></div>

          <!-- Features -->
          <p class="section-eyebrow">What you can do</p>

          <div class="feature-item">
            <div class="feature-title">Text-to-Image Generation</div>
            <p class="feature-desc">Turn a written prompt into a finished visual, ready to use.</p>
          </div>

          <div class="feature-item">
            <div class="feature-title">Image-to-Description</div>
            <p class="feature-desc">Upload an image and receive a clear, detailed description.</p>
          </div>

          <div class="feature-item">
            <div class="feature-title">Image-to-Voice</div>
            <p class="feature-desc">Generate natural-sounding voice narrations of your images using Kokoro TTS.</p>
          </div>

          <div class="feature-item">
            <div class="feature-title">Askademia</div>
            <p class="feature-desc">Your AI study companion for Math, Science, and History.</p>
          </div>

          <div class="feature-item">
            <div class="feature-title">Fast by Default</div>
            <p class="feature-desc">Results in seconds on infrastructure tuned for speed.</p>
          </div>

          <!-- Quick start -->
          <div class="tips-panel">
            <p class="tips-title">Quick start</p>
            <ul class="tips-list">
              <li>Generate your first image from a short creative prompt</li>
              <li>Ask Askademia a question from your coursework</li>
              <li>Upload an image to get an AI-written description</li>
              <li>Turn an image into a natural voice narration</li>
              <li>Open your profile to tailor the experience</li>
            </ul>
          </div>
        </div>

        <!-- Footer -->
        <div class="footer">
          <p class="footer-meta">© ${new Date().getFullYear()} ImageLore — You're receiving this because you created an account.</p>
        </div>
      </div>
    </body>
    </html>
  `,
      };

      await transporter.sendMail(welcomeEmailOptions);
      console.log("Welcome email sent successfully to:", email);
    } catch (emailError) {
      // Don't fail signup if email fails
      console.error("Failed to send welcome email:", emailError);
    }

    // Create token and return user + token to client
    const token = jwt.sign(
      {
        _id: newPerson._id,
        fullName: newPerson.fullName,
        email: newPerson.email,
        createdAt: newPerson.createdAt,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.status(201).json({
      token,
      user: {
        _id: newPerson._id,
        fullName: newPerson.fullName,
        email: newPerson.email,
      },
    });
  } catch (err) {
    console.error("Error during signup:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get user profile (protected)
router.get("/profile", authenticateUser, async (req, res) => {
  try {
    res.json({
      Person: {
        id: req.user._id,
        fullName: req.user.fullName,
        email: req.user.email,
        joinedDate: req.user.createdAt,
      },
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({ message: "Server error fetching profile" });
  }
});

module.exports = router;

// ==========================================
// ROUTE 1: Send OTP to Email
// POST /api/auth/send-otp
// Body: { email }
// ==========================================
router.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body;

    // Validate email
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Check if user exists
    const user = await PersonModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res
        .status(404)
        .json({ message: "No account found with this email" });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Set OTP and expiration (5 minutes from now)
    user.resetOTP = otp;
    user.resetOTPExpires = Date.now() + 5 * 60 * 1000; // 5 minutes
    await user.save();

    // Email content

    const mailOptions = {
      from: `"ImageLore" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your verification code — ImageLore",
      html: `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <meta name="x-apple-disable-message-reformatting">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
    <style>
      :root {
        color-scheme: light;
      }
      body {
        font-family: 'Instrument Sans', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        background-color: #ffffff;
        margin: 0;
        padding: 0;
        color: #231f20;
      }
      .email-container {
        max-width: 600px;
        margin: 40px auto;
        background: #ffffff;
        border: 1px solid #231f2014;
        border-radius: 28px;
        overflow: hidden;
        box-shadow: 0 16px 40px #231f2014;
      }

      /* Header */
      .header {
        background: #ffffff;
        padding: 40px 32px 24px;
      }
      .eyebrow {
        font-family: 'IBM Plex Mono', 'Courier New', monospace;
        font-size: 11px;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: #231f2099;
        margin: 0 0 14px;
      }
      .wordmark {
        font-family: 'Bricolage Grotesque', 'Segoe UI', sans-serif;
        font-size: 34px;
        font-weight: 800;
        letter-spacing: -0.02em;
        line-height: 1.1;
        color: #231f20;
        margin: 0;
      }
      .wordmark .dot {
        color: #ff6b00;
      }

      .content {
        padding: 8px 32px 40px;
      }

      .title-text {
        font-family: 'Bricolage Grotesque', 'Segoe UI', sans-serif;
        font-size: 28px;
        line-height: 1.2;
        letter-spacing: -0.01em;
        color: #231f20;
        margin: 0 0 14px;
      }
      .description {
        font-size: 16px;
        line-height: 1.6;
        color: #231f20b3;
        margin: 0 0 8px;
      }
      .description strong {
        color: #231f20;
      }

      /* Voucher / scratch pad */
      .voucher-container {
        background: #f2f2f0;
        padding: 8px;
        border-radius: 20px;
        border: 1px solid #231f2014;
        margin: 28px 0;
      }
      .voucher-scratch-pad {
        background: #ffffff;
        border-radius: 14px;
        padding: 28px;
        text-align: center;
        box-shadow: inset 0 2px 6px #231f2014;
        border: 2px dashed #231f2040;
      }
      .otp-label {
        font-family: 'IBM Plex Mono', 'Courier New', monospace;
        color: #231f2099;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        margin-bottom: 12px;
      }
      .otp-code {
        font-family: 'IBM Plex Mono', 'Courier New', monospace;
        font-size: 42px;
        font-weight: 700;
        color: #231f20;
        letter-spacing: 8px;
      }

      /* Expiry note */
      .expiry-note {
        background: #c8471c14;
        border-left: 4px solid #c8471c;
        border-radius: 10px;
        padding: 14px 18px;
        margin: 0 0 24px;
      }
      .expiry-note p {
        margin: 0;
        color: #231f20b3;
        font-size: 14px;
        line-height: 1.5;
      }
      .expiry-note strong {
        color: #c8471c;
        font-weight: 700;
      }

      /* Security notice */
      .security-notice {
        background: #f7f7f7;
        border-radius: 14px;
        padding: 18px 20px;
        margin: 0;
      }
      .security-notice p {
        margin: 0;
        color: #231f20b3;
        font-size: 14px;
        line-height: 1.6;
      }
      .security-notice strong {
        color: #231f20;
      }

      /* Footer */
      .footer {
        background: #fafafa;
        border-top: 1px solid #231f2014;
        padding: 24px 32px;
        text-align: center;
      }
      .footer-meta {
        font-family: 'IBM Plex Mono', 'Courier New', monospace;
        font-size: 11px;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #231f2080;
        margin: 0;
      }

      @media (max-width: 640px) {
        .email-container { margin: 0; border-radius: 0; border: none; box-shadow: none; }
        .header, .content, .footer { padding-left: 20px; padding-right: 20px; }
        .otp-code { font-size: 34px; letter-spacing: 6px; }
      }
    </style>
  </head>
  <body>
    <div class="email-container">
      <div class="header">
        <p class="eyebrow">Password reset</p>
        <h1 class="wordmark">ImageLore<span class="dot">.</span></h1>
      </div>

      <div class="content">
        <p class="title-text">Reset your password</p>

        <p class="description">
          Hello <strong>${user.fullName}</strong>, we received a request to reset the
          password on your ImageLore account. Your verification code is revealed below.
        </p>

        <div class="voucher-container">
          <div class="voucher-scratch-pad">
            <div class="otp-label">Verification code</div>
            <div class="otp-code">${otp}</div>
          </div>
        </div>

        <div class="expiry-note">
          <p>
            This code expires in <strong>5 minutes</strong>. If it lapses, request a
            new one from the reset page.
          </p>
        </div>

        <div class="security-notice">
          <p>
            <strong>Didn't request this?</strong> You can safely ignore this email.
            Your password stays unchanged and your account remains secure.
          </p>
        </div>
      </div>

      <div class="footer">
        <p class="footer-meta">© ${new Date().getFullYear()} ImageLore — Sent because a password reset was requested for your account.</p>
      </div>
    </div>
  </body>
  </html>`,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({
      message: "OTP sent successfully to your email",
      email: email,
    });
  } catch (error) {
    console.error("Send OTP error:", error);
    res.status(500).json({ message: "Failed to send OTP. Please try again." });
  }
});

// ==========================================
// ROUTE 2: Verify OTP
// POST /api/auth/verify-otp
// Body: { email, otp }
// ==========================================
router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Validate input
    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }

    // Find user
    const user = await PersonModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if OTP exists
    if (!user.resetOTP) {
      return res
        .status(400)
        .json({ message: "No OTP found. Please request a new one." });
    }

    // Check if OTP has expired
    if (Date.now() > user.resetOTPExpires) {
      // Clear expired OTP
      user.resetOTP = null;
      user.resetOTPExpires = null;
      await user.save();
      return res
        .status(400)
        .json({ message: "OTP has expired. Please request a new one." });
    }

    // Verify OTP matches
    if (user.resetOTP !== otp) {
      return res
        .status(400)
        .json({ message: "Invalid OTP. Please try again." });
    }

    res.status(200).json({
      message: "OTP verified successfully",
      valid: true,
    });
  } catch (error) {
    console.error("Verify OTP error:", error);
    res
      .status(500)
      .json({ message: "Failed to verify OTP. Please try again." });
  }
});

// ==========================================
// ROUTE 3: Reset Password
// POST /api/auth/reset-password
// Body: { email, otp, newPassword }
// ==========================================
router.post("/reset-password", async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    // Validate input
    if (!email || !otp || !newPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Validate password length
    if (newPassword.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters long" });
    }

    // Find user
    const user = await PersonModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Verify OTP one final time
    if (!user.resetOTP || user.resetOTP !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (Date.now() > user.resetOTPExpires) {
      user.resetOTP = null;
      user.resetOTPExpires = null;
      await user.save();
      return res
        .status(400)
        .json({ message: "OTP has expired. Please request a new one." });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password and clear OTP fields
    user.password = hashedPassword;
    user.resetOTP = null;
    user.resetOTPExpires = null;
    await user.save();

    res.status(200).json({
      message:
        "Password reset successful. You can now login with your new password.",
    });
  } catch (error) {
    console.error("Reset password error:", error);
    res
      .status(500)
      .json({ message: "Failed to reset password. Please try again." });
  }
});
