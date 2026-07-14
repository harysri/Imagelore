//Routes/imageGallery.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const mongoose = require("mongoose");
const PersonModel = require("../models/person");
const authenticateUser = require("../middlewares/authenticate");

// Configure multer for disk storage (save to server filesystem)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = "uploads/generated-images";
    // Create directory if it doesn't exist
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `generated-${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedMimes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type. Only images are allowed."));
    }
  },
});

// Save generated image to user's gallery
router.post(
  "/save-image",
  authenticateUser,
  upload.single("image"),
  async (req, res) => {
    try {
      const { prompt } = req.body;

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No image file provided",
        });
      }

      if (!prompt) {
        return res.status(400).json({
          success: false,
          message: "Prompt is required",
        });
      }

      // Construct the image URL (relative to server)
      const imageUrl = `/uploads/generated-images/${req.file.filename}`;

      // Find user and add the saved image
      const user = await PersonModel.findById(req.user._id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      // Add the saved image to user's gallery
      user.savedImages.push({
        imageUrl: imageUrl,
        prompt: prompt,
        filename: req.file.filename,
        createdAt: new Date(),
      });

      await user.save();

      res.json({
        success: true,
        message: "Image saved to gallery successfully",
        image: {
          url: imageUrl,
          prompt: prompt,
          filename: req.file.filename,
          createdAt: new Date(),
        },
      });
    } catch (error) {
      console.error("Error saving image:", error);
      res.status(500).json({
        success: false,
        message: "Server error saving image",
      });
    }
  },
);

// Get all saved images for authenticated user
router.get("/saved-images", authenticateUser, async (req, res) => {
  try {
    const user = await PersonModel.findById(req.user._id).select(
      "savedImages fullName",
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Sort images by creation date (newest first)
    const sortedImages = user.savedImages.sort(
      (a, b) => b.createdAt - a.createdAt,
    );

    res.json({
      success: true,
      images: sortedImages,
      user: {
        fullName: user.fullName,
        totalImages: user.savedImages.length,
      },
    });
  } catch (error) {
    console.error("Error fetching saved images:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching saved images",
    });
  }
});

// Delete a saved image
router.delete("/saved-images/:imageId", authenticateUser, async (req, res) => {
  try {
    const { imageId } = req.params;

    const user = await PersonModel.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Find the image to delete
    const imageIndex = user.savedImages.findIndex(
      (img) => img._id.toString() === imageId,
    );

    if (imageIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Image not found in gallery",
      });
    }

    // Remove image file from filesystem
    const imageToDelete = user.savedImages[imageIndex];
    const filePath = path.join(__dirname, "..", imageToDelete.imageUrl);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Remove image from user's gallery
    user.savedImages.splice(imageIndex, 1);
    await user.save();

    res.json({
      success: true,
      message: "Image deleted successfully",
      deletedImageId: imageId,
    });
  } catch (error) {
    console.error("Error deleting image:", error);
    res.status(500).json({
      success: false,
      message: "Server error deleting image",
    });
  }
});

module.exports = router;
