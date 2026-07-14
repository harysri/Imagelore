// server/index.js
const express = require("express");
const cors = require("cors");
const path = require("path");
const imageCreationRoutes = require("./Routes/imagecreation.js");
const mongoose = require("mongoose");
const chatRoutes = require("./Routes/askbot.js");
const authRoutes = require("./Routes/Auth.js");
const imageGalleryRoutes = require("./Routes/imageGallery");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));
dotenv.config();
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/api/images", imageCreationRoutes);
app.use("/api/askbot", chatRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/gallery", imageGalleryRoutes);
// Serve uploaded images statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
