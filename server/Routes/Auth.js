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
      { expiresIn: "1h" }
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
        subject: "Welcome to ImageLore! 🎨",
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background-color: #0f172a;
                margin: 0;
                padding: 0;
              }
              .email-container {
                max-width: 600px;
                margin: 40px auto;
                background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
                border-radius: 20px;
                overflow: hidden;
                box-shadow: 0 20px 60px rgba(139, 92, 246, 0.3);
              }
              .header {
                background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
                padding: 40px 30px;
                text-align: center;
              }
              .logo {
                font-size: 42px;
                margin-bottom: 10px;
              }
              .header h1 {
                color: white;
                margin: 0;
                font-size: 32px;
                font-weight: 800;
              }
              .content {
                padding: 40px 30px;
                color: #e2e8f0;
              }
              .welcome-text {
                font-size: 24px;
                color: #c084fc;
                margin-bottom: 20px;
                font-weight: 600;
              }
              .feature-box {
                background: rgba(139, 92, 246, 0.1);
                border: 1px solid rgba(139, 92, 246, 0.3);
                border-radius: 12px;
                padding: 20px;
                margin: 20px 0;
              }
              .feature-item {
                display: flex;
                align-items: start;
                margin: 15px 0;
              }
              .feature-icon {
                font-size: 24px;
                margin-right: 15px;
                min-width: 30px;
              }
              .feature-text {
                flex: 1;
              }
              .feature-title {
                color: #a78bfa;
                font-weight: 600;
                margin-bottom: 5px;
              }
              .feature-desc {
                color: #cbd5e1;
                font-size: 14px;
                line-height: 1.5;
              }
              .footer {
                background: rgba(15, 23, 42, 0.5);
                padding: 30px;
                text-align: center;
                color: #94a3b8;
                font-size: 14px;
                border-top: 1px solid rgba(139, 92, 246, 0.2);
              }
              .social-links {
                margin: 20px 0;
              }
              .social-links a {
                display: inline-block;
                margin: 0 10px;
                color: #a78bfa;
                text-decoration: none;
              }
              .divider {
                height: 1px;
                background: linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.5), transparent);
                margin: 30px 0;
              }
            </style>
          </head>
          <body>
            <div class="email-container">
              <!-- Header -->
              <div class="header">
                <div class="logo">✨</div>
                <h1>ImageLore</h1>
              </div>

              <!-- Content -->
              <div class="content">
                <p class="welcome-text">Welcome, ${fullName}! 🎉</p>
                
                <p style="font-size: 16px; line-height: 1.6; margin-bottom: 25px;">
                  We're thrilled to have you join the <strong style="color: #c084fc;">ImageLore</strong> community! 
                  You now have access to powerful AI tools that will transform your creative workflow.
                </p>

                <div class="divider"></div>

                <!-- Features Section -->
                <h2 style="color: #e2e8f0; font-size: 20px; margin-bottom: 20px;">🚀 What You Can Do:</h2>
                
                <div class="feature-box">
                  <div class="feature-item">
                    <div class="feature-icon">🎨</div>
                    <div class="feature-text">
                      <div class="feature-title">Text-to-Image Generation</div>
                      <div class="feature-desc">Transform your words into stunning visuals with AI-powered image generation.</div>
                    </div>
                  </div>

                  <div class="feature-item">
                    <div class="feature-icon">📸</div>
                    <div class="feature-text">
                      <div class="feature-title">Image-to-Description</div>
                      <div class="feature-desc">Upload any image and get detailed descriptions instantly.</div>
                    </div>
                  </div>

                  <div class="feature-item">
                    <div class="feature-icon">🎓</div>
                    <div class="feature-text">
                      <div class="feature-title">Askademia</div>
                      <div class="feature-desc">Your AI-powered academic companion for Math, Science, and History.</div>
                    </div>
                  </div>

                  <div class="feature-item">
                    <div class="feature-icon">⚡</div>
                    <div class="feature-text">
                      <div class="feature-title">Lightning Fast</div>
                      <div class="feature-desc">Get results in seconds with our optimized AI infrastructure.</div>
                    </div>
                  </div>
                </div>

                <!-- Getting Started Tips -->
                <h3 style="color: #e2e8f0; font-size: 18px; margin-bottom: 15px;">💡 Quick Start Tips:</h3>
                <ul style="color: #cbd5e1; line-height: 1.8; padding-left: 20px;">
                  <li>Start by generating your first image with a creative prompt</li>
                  <li>Explore Askademia to get instant answers to your academic questions</li>
                  <li>Upload images to get detailed AI-powered descriptions</li>
                  <li>Check your profile to customize your experience</li>
                </ul>

                <div style="background: rgba(236, 72, 153, 0.1); border-left: 4px solid #ec4899; padding: 15px; margin: 25px 0; border-radius: 8px;">
                  <p style="margin: 0; color: #fecdd3; font-size: 14px;">
                    <strong>💎 Pro Tip:</strong> Save your favorite generations and build your personal creative portfolio!
                  </p>
                </div>
              </div>

              <!-- Footer -->
              <div class="footer">
                <p style="margin: 10px 0;">
                  Need help? We're here for you!
                </p>
                <p style="margin: 10px 0;">
                  <a href="mailto:support@imagelore.com" style="color: #a78bfa; text-decoration: none;">
                    support@imagelore.com
                  </a>
                </p>
                
                <div class="divider" style="margin: 20px 0;"></div>
                
                <p style="margin: 10px 0; font-size: 12px;">
                  © 2024 ImageLore. All rights reserved.
                </p>
                <p style="margin: 10px 0; font-size: 12px; color: #64748b;">
                  You're receiving this email because you created an account at ImageLore.
                </p>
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
      { expiresIn: "1h" }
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
      from: `"ImageLore Security" <${process.env.EMAIL_USER}>`, // Updated sender name for professionalism
      to: email,
      subject: "Your Verification Code - ImageLore",
      html: `<!DOCTYPE html>
       <html>
   <head>
         <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background-color: #0f172a;
      margin: 0;
      padding: 0;
    }
    .email-container {
      max-width: 600px;
      margin: 40px auto;
      background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(139, 92, 246, 0.3);
    }
    .header {
      background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
      padding: 40px 30px;
      text-align: center;
    }
    .logo {
      font-size: 42px;
      margin-bottom: 10px;
    }
    .header h1 {
      color: white;
      margin: 0;
      font-size: 32px;
      font-weight: 800;
    }
    .content {
      padding: 40px 30px;
      color: #e2e8f0;
    }
    .icon-circle {
      width: 80px;
      height: 80px;
      background: rgba(139, 92, 246, 0.2);
      border: 3px solid rgba(139, 92, 246, 0.4);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 40px;
      margin: 0 auto 30px;
    }
    .title-text {
      font-size: 24px;
      color: #c084fc;
      margin-bottom: 20px;
      font-weight: 600;
      text-align: center;
    }
    .description {
      font-size: 16px;
      line-height: 1.6;
      color: #cbd5e1;
      text-align: center;
      margin-bottom: 30px;
    }

    /* --- NEW VOUCHER STYLES START --- */
    .voucher-container {
      /* The outer metallic/card edge looks */
      background: linear-gradient(135deg, #581c87 0%, #9d174d 100%);
      padding: 8px; /* This padding creates the outer border thickness */
      border-radius: 16px;
      box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
      margin: 30px 0;
      position: relative;
      border: 2px solid #c084fc; /* A bright rim to make it pop */
    }

    .voucher-scratch-pad {
      /* The inner "revealed" area */
      background: linear-gradient(to bottom, #f1f5f9 0%, #cbd5e1 100%); /* Silver/paper texture look */
      border-radius: 10px;
      padding: 25px;
      text-align: center;
      /* Inner shadow makes it look recessed/scratched out */
      box-shadow: inset 0 4px 8px rgba(0,0,0,0.15);
      /* A dashed border to simulate perforation or rough edges */
      border: 2px dashed #94a3b8;
    }

    .otp-label {
      /* Changed color to be dark against the light scratch pad */
      color: #64748b;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 10px;
    }

    .otp-code {
      /* Changed font to look like a stamped/printed number */
      font-family: 'Arial Black', 'Impact', 'Arial Bold', sans-serif;
      font-size: 46px;
      font-weight: 900;
      /* Changed color to look like dark ink */
      color: #1e293b;
      /* Reduced letter spacing so it looks more like a stamped code */
      letter-spacing: 6px;
      /* A slight light shadow to make the "ink" look raised on the paper */
      text-shadow: 0 1px 2px rgba(255,255,255, 0.8);
    }
    /* --- NEW VOUCHER STYLES END --- */


    .expiry-note {
      background: rgba(239, 68, 68, 0.15);
      border-left: 4px solid #ef4444;
      border-radius: 8px;
      padding: 15px 20px;
      margin: 25px 0;
      text-align: center;
    }
    .expiry-note p {
      margin: 0;
      color: #fecdd3;
      font-size: 14px;
    }
    .expiry-note strong {
      color: #fca5a5;
      font-weight: 700;
    }
    .security-notice {
      background: rgba(139, 92, 246, 0.1);
      border: 1px solid rgba(139, 92, 246, 0.3);
      border-radius: 12px;
      padding: 20px;
      margin: 25px 0;
    }
    .security-notice p {
      margin: 0;
      color: #e0e7ff;
      font-size: 14px;
      line-height: 1.5;
    }
    .divider {
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.5), transparent);
      margin: 30px 0;
    }
    .footer {
      background: rgba(15, 23, 42, 0.5);
      padding: 30px;
      text-align: center;
      color: #94a3b8;
      font-size: 14px;
      border-top: 1px solid rgba(139, 92, 246, 0.2);
    }
    .footer p {
      margin: 10px 0;
    }
    .footer a {
      color: #a78bfa;
      text-decoration: none;
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header">
      <div class="logo">✨</div>
      <h1>ImageLore</h1>
    </div>

    <div class="content">
      <div class="icon-circle">🔑</div>
      
      <p class="title-text">Password Reset Request</p>
      
      <p class="description">
        Hello <strong style="color: #c084fc;">${user.fullName}</strong>,<br><br>
        We received a request to reset your ImageLore account password. 
        We've scratched off the code for you below:
      </p>

      <div class="voucher-container">
        <div class="voucher-scratch-pad">
          <div class="otp-label">Revealed Verification Code</div>
          <div class="otp-code">${otp}</div>
        </div>
      </div>
      <div class="expiry-note">
        <p>
          ⏱️ This code will expire in <strong>5 minutes</strong>
        </p>
      </div>

      <div class="divider"></div>

      <div class="security-notice">
        <p>
          🛡️ <strong style="color: #c084fc;">Security Notice:</strong><br>
          If you didn't request this password reset, please ignore this email. 
          Your password will remain unchanged and your account is secure.
        </p>
      </div>

      <p style="text-align: center; color: #94a3b8; font-size: 14px; margin-top: 30px;">
        Having trouble? Contact us at 
        <a href="mailto:support@imagelore.com" style="color: #a78bfa; text-decoration: none;">
          support@imagelore.com
        </a>
      </p>
    </div>

    <div class="footer">
      <div class="divider" style="margin: 20px 0;"></div>
      <p style="margin: 10px 0;">
        <strong style="color: #e2e8f0;">ImageLore Team</strong>
      </p>
      <p style="margin: 10px 0; font-size: 12px;">
        © ${new Date().getFullYear()} ImageLore. All rights reserved.
      </p>
      <p style="margin: 10px 0; font-size: 12px; color: #64748b;">
        You're receiving this email because a password reset was requested for your account.
      </p>
    </div>
  </div>
</body>
</html> `,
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
