//worked one (proper)
// client/src/Pages/Imagecreation.jsx
// import React, { useState, useRef, useEffect } from "react";
// import {
// Wand2,
// Upload,
// FileImage,
// FileText,
// Sparkles,
// Download,
// X,
// Loader,
// Copy,
// Check,
// Save,
// Bookmark,
// BookmarkCheck,
// } from "lucide-react";
// import toast from "react-hot-toast";

// const Imagecreation = () => {
// const [activeTab, setActiveTab] = useState("text-to-image");
// const [textPrompt, setTextPrompt] = useState("");
// const [uploadedImage, setUploadedImage] = useState(null);
// const [generatedImage, setGeneratedImage] = useState(null);
// const [generatedImageBlob, setGeneratedImageBlob] = useState(null);
// const [imageDescription, setImageDescription] = useState("");
// const [isGenerating, setIsGenerating] = useState(false);
// const [isDragging, setIsDragging] = useState(false);
// const [isDownloading, setIsDownloading] = useState(false);
// const [isSaving, setIsSaving] = useState(false);
// const [isSaved, setIsSaved] = useState(false);
// const [error, setError] = useState("");
// const [copied, setCopied] = useState(false);
// const [mounted, setMounted] = useState(false);

// const descriptionRef = useRef(null);

// // Fade-in animation on mount
// useEffect(() => {
// setMounted(true);
// }, []);

// const handleTextToImage = async () => {
// if (!textPrompt.trim()) return;

// setIsGenerating(true);
// setIsSaved(false); // Reset saved state for new generation

// try {
// const res = await fetch(
// "http://localhost:5000/api/images/generate-image",
// {
// method: "POST",
// headers: { "Content-Type": "application/json" },
// body: JSON.stringify({ prompt: textPrompt }),
// }
// );

// const data = await res.json();

// if (!res.ok) {
// throw new Error(data.message || "Failed to generate image");
// }

// setGeneratedImage(data.image);

// // Also fetch and store the blob for saving
// const imageRes = await fetch(data.image);
// const blob = await imageRes.blob();
// setGeneratedImageBlob(blob);
// } catch (err) {
// console.error("Error generating image:", err);
// toast.error(err.message || "Failed to generate image");
// } finally {
// setIsGenerating(false);
// }
// };

// // Save image to gallery
// const saveImageToGallery = async () => {
// if (!generatedImageBlob || !textPrompt.trim()) {
// toast.error("No image to save or missing prompt");
// return;
// }

// setIsSaving(true);

// try {
// // Convert blob to File
// const file = new File([generatedImageBlob], "generated-image.png", {
// type: "image/png",
// });

// const formData = new FormData();
// formData.append("image", file);
// formData.append("prompt", textPrompt);

// const token = localStorage.getItem("token");

// const response = await fetch(
// "http://localhost:5000/api/gallery/save-image",
// {
// method: "POST",
// headers: {
// Authorization: `Bearer ${token}`,
// },
// body: formData,
// }
// );

// const data = await response.json();

// if (!response.ok) {
// throw new Error(data.message || "Failed to save image");
// }

// setIsSaved(true);
// toast.success("Image saved to your gallery!");
// } catch (error) {
// console.error("Error saving image:", error);
// toast.error(error.message || "Failed to save image");
// } finally {
// setIsSaving(false);
// }
// };

// // Rest of your existing functions remain the same...
// const formatResponse = (text) => {
// if (!text) return "";

// // First, split by double newlines to get paragraphs
// const paragraphs = text.split(/\n\s*\n/);

// // Format each paragraph with larger font sizes
// const formattedParagraphs = paragraphs.map((paragraph) => {
// if (!paragraph.trim()) return "";

// // Handle headers with larger sizes
// if (paragraph.startsWith("### ")) {
// return `<h3 class="text-2xl font-semibold mb-3 text-purple-300 fade-in-up delay-2">${paragraph.substring(
// 4
// )}</h3>`;
// } else if (paragraph.startsWith("## ")) {
// return `<h2 class="text-3xl font-bold mb-4 text-purple-200 fade-in-up delay-1">${paragraph.substring(
// 3
// )}</h2>`;
// } else if (paragraph.startsWith("# ")) {
// return `<h1 class="text-4xl font-bold mb-5 text-white fade-in-up">${paragraph.substring(
// 2
// )}</h1>`;
// }

// // Process inline formatting with larger font for paragraphs
// let formatted = paragraph
// // Bold text **bold**
// .replace(
// /\*\*(.*?)\*\*/g,
// '<strong class="font-bold text-white text-xl">$1</strong>'
// )
// // Italic text *italic*
// .replace(
// /\*(.*?)\*/g,
// '<em class="italic text-slate-200 text-xl">$1</em>'
// )
// // Convert remaining newlines within paragraph to <br>
// .replace(/\n/g, "<br/>");

// return `<p class="mb-4 leading-relaxed text-slate-300 text-lg last:mb-0 fade-in-up delay-3">${formatted}</p>`;
// });

// return formattedParagraphs.join("");
// };

// const handleImageUpload = async (file) => {
// if (!file || !file.type.startsWith("image/")) return;

// // Reset UI states
// setUploadedImage(null);
// setImageDescription("");
// setError("");
// setCopied(false);

// // Enable loader + analyzing text
// setIsGenerating(true);

// // Show preview immediately
// const previewURL = URL.createObjectURL(file);
// setUploadedImage(previewURL);

// try {
// const formData = new FormData();
// formData.append("image", file);

// const res = await fetch(
// "http://localhost:5000/api/images/describe-image",
// {
// method: "POST",
// body: formData,
// }
// );

// if (!res.ok) {
// const errorText = await res.text();
// throw new Error(`Server error (${res.status}): ${errorText}`);
// }

// const data = await res.json();

// if (data.success) {
// const formattedDescription = formatResponse(
// data.description || "No description found."
// );
// setImageDescription(formattedDescription);
// } else {
// setError(data.message || "Failed to analyze image.");
// }
// } catch (err) {
// console.error("Error analyzing image:", err);
// setError("Failed to analyze image.");
// } finally {
// setIsGenerating(false);
// }
// };

// const handleFileInput = (e) => {
// const file = e.target.files[0];
// handleImageUpload(file);
// };

// const handleDragOver = (e) => {
// e.preventDefault();
// setIsDragging(true);
// };

// const handleDragLeave = (e) => {
// e.preventDefault();
// setIsDragging(false);
// };

// const handleDrop = (e) => {
// e.preventDefault();
// setIsDragging(false);
// const file = e.dataTransfer.files[0];
// handleImageUpload(file);
// };

// const resetTextToImage = () => {
// setTextPrompt("");
// setGeneratedImage(null);
// setGeneratedImageBlob(null);
// setIsSaved(false);
// };

// const resetImageToText = () => {
// setUploadedImage(null);
// setImageDescription("");
// setError("");
// setCopied(false);
// };

// const downloadImage = async () => {
// if (!generatedImage) return;

// try {
// setIsDownloading(true);

// // Fetch & convert to Blob (works even for base64)
// const response = await fetch(generatedImage);
// const blob = await response.blob();
// const url = URL.createObjectURL(blob);

// const link = document.createElement("a");
// link.href = url;
// link.download = "imageLore-generated-image.png";
// link.click();

// URL.revokeObjectURL(url);

// toast.success("Image Downloaded!");
// } catch (e) {
// toast.error("Failed to download image");
// } finally {
// setIsDownloading(false);
// }
// };

// const copyToClipboard = async () => {
// try {
// // Extract text from HTML content (remove tags for plain text)
// const tempDiv = document.createElement("div");
// tempDiv.innerHTML = imageDescription;
// const plainText = tempDiv.textContent || tempDiv.innerText || "";

// await navigator.clipboard.writeText(plainText);
// setCopied(true);
// toast.success("Description copied to clipboard!");

// // Reset copied state after 2 seconds
// setTimeout(() => {
// setCopied(false);
// }, 2000);
// } catch (err) {
// console.error("Failed to copy:", err);
// toast.error("Failed to copy description");
// }
// };

// const exportDescription = () => {
// try {
// const plainText = descriptionRef.current?.textContent || "";
// const blob = new Blob([plainText], { type: "text/plain" });
// const url = URL.createObjectURL(blob);
// const link = document.createElement("a");
// link.href = url;
// link.download = "image-description.txt";
// link.click();
// URL.revokeObjectURL(url);
// toast.success("Description exported!");
// } catch (err) {
// console.error("Failed to export:", err);
// toast.error("Failed to export description");
// }
// };

// return (
// <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12 px-6">
// {/* CSS Animations - Keep existing animations */}
// {/* CSS Animations */}
//
// <div className="shell max-w-6xl">
// {/* Header */}
// <div
// className={`text-center mb-12 transition-all duration-700 ${
// mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
// }`}
// >
// <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center ">
// <Sparkles className="w-12 h-12 text-purple-400 mr-3 animate-float" />
// Create & Analyze
// </h1>
// <p className="text-slate-300 text-lg fade-in-up delay-1">
// Generate stunning images from text or extract detailed descriptions
// from your images
// </p>
// </div>

// {/* Tab Selector */}
// <div
// className={`flex justify-center mb-8 transition-all duration-700 delay-2 ${
// mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
// }`}
// >
// <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-2 inline-flex border border-purple-500/20 fade-in-scale">
// <button
// onClick={() => setActiveTab("text-to-image")}
// className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
// activeTab === "text-to-image"
// ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg transform scale-105"
// : "text-slate-300 hover:text-white hover:bg-white/5"
// }`}
// >
// <Wand2 className="w-5 h-5 mr-2 text-lg" />
// Text to Image
// </button>
// <button
// onClick={() => setActiveTab("image-to-text")}
// className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
// activeTab === "image-to-text"
// ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg transform scale-105"
// : "text-slate-300 hover:text-white hover:bg-white/5"
// }`}
// >
// <FileText className="w-5 h-5 mr-2 text-lg" />
// Image to Description
// </button>
// </div>
// </div>

// {/* Content Area */}
// <div
// className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 shadow-2xl transition-all duration-700 delay-3 ${
// mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
// }`}
// >
// {activeTab === "text-to-image" ? (
// <div className="space-y-6 fade-in-up">
// {/* Text to Image content */}
// <div>
// <label className="block text-white font-medium text-2xl mb-3 ">
// Describe Your Vision
// </label>
// <textarea
// value={textPrompt}
// onChange={(e) => setTextPrompt(e.target.value)}
// placeholder="E.g., A futuristic city at sunset with flying cars and neon lights..."
// className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all min-h-32 resize-none text-xl fade-in-up delay-1"
// rows="4"
// />
// </div>

// <div className="flex justify-between items-center fade-in-up delay-2">
// <button
// onClick={resetTextToImage}
// className="text-slate-400 hover:text-white transition-all duration-300 flex items-center hover:scale-110"
// >
// <X className="w-4 h-4 mr-1" />
// Clear
// </button>
// <button
// onClick={handleTextToImage}
// disabled={!textPrompt.trim() || isGenerating}
// className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center fade-in-up"
// >
// {isGenerating ? (
// <>
// <Loader className="w-5 h-5 mr-2 animate-spin" />
// Generating...
// </>
// ) : (
// <>
// <Sparkles className="w-5 h-5 mr-2" />
// Generate Image
// </>
// )}
// </button>
// </div>

// {/* Generated Image Display */}
// {generatedImage && (
// <div className="mt-8 bg-slate-700/30 rounded-xl p-6 border border-purple-500/20 fade-in-scale">
// <div className="flex justify-between items-center mb-4 slide-in-left">
// <h3 className="text-white font-bold text-xl flex items-center">
// <FileImage className="w-6 h-6 mr-2 text-purple-400" />
// Generated Image
// </h3>
// <div className="flex space-x-2">
// <button
// onClick={saveImageToGallery}
// disabled={isSaving || isSaved}
// className={`flex items-center px-4 py-2 rounded-lg transition-all duration-300 shadow-lg hover:scale-105 ${
// isSaved
// ? "bg-green-600/20 text-green-400 border border-green-500/30 cursor-default"
// : "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
// } ${isSaving ? "opacity-50 cursor-not-allowed" : ""}`}
// >
// {isSaving ? (
// <>
// <Loader className="w-4 h-4 mr-2 animate-spin" />
// Saving...
// </>
// ) : isSaved ? (
// <>
// <BookmarkCheck className="w-4 h-4 mr-2" />
// Saved
// </>
// ) : (
// <>
// <Bookmark className="w-4 h-4 mr-2" />
// Save to Gallery
// </>
// )}
// </button>
// <button
// onClick={downloadImage}
// disabled={isDownloading}
// className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-all duration-300 flex items-center shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
// >
// {isDownloading ? (
// <>
// <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
// Downloading...
// </>
// ) : (
// <>
// <Download className="w-4 h-4 mr-2" />
// Download
// </>
// )}
// </button>
// </div>
// </div>

// <div className="relative fade-in-up">
// <img
// src={generatedImage}
// alt="Generated"
// className="w-full rounded-lg shadow-2xl transition-all duration-500 hover:scale-[1.02]"
// />
// <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
// <p className="text-slate-200 text-sm italic">
// "{textPrompt}"
// </p>
// </div>
// </div>

// {isSaved && (
// <div className="mt-4 p-3 bg-green-900/20 border border-green-500/30 rounded-lg fade-in-up">
// <p className="text-green-400 text-sm flex items-center">
// <BookmarkCheck className="w-4 h-4 mr-2" />
// Image saved to your gallery! View it in your profile.
// </p>
// </div>
// )}
// </div>
// )}
// </div>
// ) : (
// <div className="space-y-6 fade-in-up">
// {!uploadedImage ? (
// <div className="fade-in-up">
// <label className="block text-white font-medium text-xl mb-3 ">
// Upload Your Image
// </label>
// <div
// onDragOver={handleDragOver}
// onDragLeave={handleDragLeave}
// onDrop={handleDrop}
// className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 fade-in-scale ${
// isDragging
// ? "border-purple-400 bg-purple-600/20 scale-105"
// : "border-slate-600 hover:border-purple-500 bg-slate-700/30"
// }`}
// >
// <Upload className="w-16 h-16 text-slate-400 mx-auto mb-4 animate-float" />
// <p className="text-slate-300 text-lg mb-2 fade-in-up delay-1">
// Drag and drop your image here
// </p>
// <p className="text-slate-500 text-sm mb-4 fade-in-up delay-2">
// or
// </p>
// <label className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold px-6 py-3 rounded-lg cursor-pointer inline-block transition-all duration-300 transform hover:scale-105 shadow-lg fade-in-up delay-3">
// Browse Files
// <input
// type="file"
// accept="image/*"
// onChange={handleFileInput}
// className="hidden"
// />
// </label>
// <p className="text-slate-500 text-xs mt-4 fade-in-up delay-4">
// Supports: JPG, PNG, GIF (Max 10MB)
// </p>
// </div>
// </div>
// ) : (
// <div className="space-y-6">
// <div className="bg-slate-700/30 rounded-xl p-6 border border-purple-500/20 fade-in-scale">
// <div className="flex justify-between items-center mb-4 slide-in-left">
// <h3 className="text-white font-bold text-xl flex items-center">
// <FileImage className="w-6 h-6 mr-2 text-purple-400 animate-float" />
// Uploaded Image
// </h3>
// <button
// onClick={resetImageToText}
// className="text-slate-400 hover:text-white transition-all duration-300 flex items-center hover:scale-110"
// >
// <X className="w-5 h-5 mr-1" />
// Remove
// </button>
// </div>
// <div className="flex justify-center fade-in-up">
// <img
// key={uploadedImage}
// src={uploadedImage}
// alt="Uploaded"
// className="max-w-full max-h-96 object-contain rounded-lg shadow-2xl bg-slate-800/50 transition-all duration-500 hover:scale-[1.02]"
// />
// </div>
// </div>

// {isGenerating ? (
// <div className="bg-slate-700/30 rounded-xl p-8 border border-purple-500/20 text-center fade-in-scale">
// <Loader className="w-12 h-12 text-purple-400 mx-auto mb-4 animate-spin" />
// <p className="text-slate-300 text-lg fade-in-up delay-1">
// Analyzing your image...
// </p>
// </div>
// ) : error ? (
// <div className="bg-slate-700/30 rounded-xl p-6 border border-red-500/20 fade-in-scale">
// <h3 className="text-white font-bold text-xl mb-4 flex items-center slide-in-left">
// <FileText className="w-6 h-6 mr-2 text-red-400" />
// Error
// </h3>
// <p className="text-red-300 leading-relaxed fade-in-up">
// {error}
// </p>
// </div>
// ) : imageDescription ? (
// <div className="bg-slate-700/30 rounded-xl p-6 border border-purple-500/20 fade-in-scale">
// <div className="flex justify-between items-center mb-4 slide-in-left">
// <h3 className="text-white font-bold text-xl flex items-center">
// <FileText className="w-6 h-6 mr-2 text-purple-400 " />
// Image Analysis
// </h3>
// <div className="flex space-x-2 slide-in-right">
// <button
// onClick={copyToClipboard}
// className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium px-4 py-2 rounded-lg transition-all duration-300 flex items-center shadow-lg hover:scale-105"
// >
// {copied ? (
// <>
// <Check className="w-4 h-4 mr-2" />
// Copied!
// </>
// ) : (
// <>
// <Copy className="w-4 h-4 mr-2" />
// Copy
// </>
// )}
// </button>
// <button
// onClick={exportDescription}
// className="bg-slate-700 hover:bg-slate-600 text-white font-medium px-4 py-2 rounded-lg transition-all duration-300 flex items-center hover:scale-105"
// >
// <Download className="w-4 h-4 mr-2" />
// Export
// </button>
// </div>
// </div>

// <div
// ref={descriptionRef}
// className="bg-slate-800/50 rounded-lg p-5 max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-slate-700 text-large fade-in-up"
// >
// <div
// className="prose prose-invert max-w-none"
// dangerouslySetInnerHTML={{ __html: imageDescription }}
// />
// </div>
// </div>
// ) : null}
// </div>
// )}
// </div>
// )}
// </div>

// {/* Tips Section */}
// <div
// className={`mt-8 grid md:grid-cols-2 gap-6 transition-all duration-700 delay-4 ${
// mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
// }`}
// >
// <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/10 fade-in-up">
// <h3 className="text-white font-bold text-lg mb-3 flex items-center">
// <Sparkles className="w-5 h-5 mr-2 text-purple-400 " />
// Pro Tips for Text-to-Image
// </h3>
// <ul className="text-slate-400 text-sm space-y-2">
// <li className="fade-in-up delay-1">
// • Be specific with details like colors, style, and mood
// </li>
// <li className="fade-in-up delay-2">
// • Mention lighting conditions and time of day
// </li>
// <li className="fade-in-up delay-3">
// • Include artistic styles (e.g., "oil painting", "3D render")
// </li>
// <li className="fade-in-up delay-4">
// • Describe the composition and perspective
// </li>
// </ul>
// </div>
// <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/10 fade-in-up">
// <h3 className="text-white font-bold text-lg mb-3 flex items-center">
// <FileImage className="w-5 h-5 mr-2 text-purple-400 " />
// Best Practices for Image Analysis
// </h3>
// <ul className="text-slate-400 text-sm space-y-2">
// <li className="fade-in-up delay-1">
// • Upload high-quality, well-lit images
// </li>
// <li className="fade-in-up delay-2">
// • Ensure the main subject is clearly visible
// </li>
// <li className="fade-in-up delay-3">
// • Works best with images under 10MB
// </li>
// <li className="fade-in-up delay-4">
// • Supports various formats: JPG, PNG, GIF
// </li>{" "}
// </ul>
// </div>
// </div>
// </div>
// </div>
// );
// };

// export default Imagecreation;

//additional feature with image to voice

// client/src/Pages/Imagecreation.jsx

import React, { useState, useRef, useEffect } from "react";

import {
  Wand2,
  Upload,
  FileImage,
  FileText,
  Sparkles,
  Download,
  X,
  Loader,
  Copy,
  Check,
  Save,
  Bookmark,
  BookmarkCheck,
  Volume2,
  Mic, // Added for Voice icon
  Play,
  Pause,
} from "lucide-react";

import toast from "react-hot-toast";

// --- NEW: Voice Waveform Animation Component ---
const VoiceWaveform = () => {
  return (
    <div className="flex items-center justify-center gap-1 h-12">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="w-1.5 bg-orange rounded-full animate-pulse"
          style={{
            height: "100%",
            animationDuration: "0.8s",
            animationDelay: `${i * 0.1}s`,
            transform: "scaleY(0.5)",
            animationIterationCount: "infinite",
            // Custom animation to make bars go up and down like an equalizer
            animationName: "waveform",
          }}
        />
      ))}
    </div>
  );
};

const Imagecreation = () => {
  // --- Existing State ---
  const [activeTab, setActiveTab] = useState("text-to-image");
  const [textPrompt, setTextPrompt] = useState("");
  const [uploadedImage, setUploadedImage] = useState(null);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [generatedImageBlob, setGeneratedImageBlob] = useState(null);
  const [imageDescription, setImageDescription] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  // --- NEW: Image to Voice State ---
  const [voiceAudioUrl, setVoiceAudioUrl] = useState(null);
  const [voiceLoading, setVoiceLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const descriptionRef = useRef(null);

  // Fade-in animation on mount
  useEffect(() => {
    setMounted(true);
  }, []);

  // --- Existing Functions (Text to Image, Save, etc.) ---
  const handleTextToImage = async () => {
    if (!textPrompt.trim()) return;
    setIsGenerating(true);
    setIsSaved(false);
    try {
      const res = await fetch(
        "http://localhost:5000/api/images/generate-image",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: textPrompt }),
        },
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to generate image");
      setGeneratedImage(data.image);
      const imageRes = await fetch(data.image);
      const blob = await imageRes.blob();
      setGeneratedImageBlob(blob);
    } catch (err) {
      console.error("Error generating image:", err);
      toast.error(err.message || "Failed to generate image");
    } finally {
      setIsGenerating(false);
    }
  };

  const saveImageToGallery = async () => {
    if (!generatedImageBlob || !textPrompt.trim()) {
      toast.error("No image to save or missing prompt");
      return;
    }
    setIsSaving(true);
    try {
      const file = new File([generatedImageBlob], "generated-image.png", {
        type: "image/png",
      });
      const formData = new FormData();
      formData.append("image", file);
      formData.append("prompt", textPrompt);
      const token = localStorage.getItem("token");
      const response = await fetch(
        "http://localhost:5000/api/gallery/save-image",
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        },
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to save image");
      setIsSaved(true);
      toast.success("Image saved to your gallery!");
    } catch (error) {
      console.error("Error saving image:", error);
      toast.error(error.message || "Failed to save image");
    } finally {
      setIsSaving(false);
    }
  };

  const formatResponse = (text) => {
    if (!text) return "";
    const paragraphs = text.split(/\n\s*\n/);
    const formattedParagraphs = paragraphs.map((paragraph) => {
      if (!paragraph.trim()) return "";
      if (paragraph.startsWith("### ")) {
        return `<h3 class="text-2xl font-semibold mb-3 text-orange-deep animate-fade-in ">${paragraph.substring(4)}</h3>`;
      } else if (paragraph.startsWith("## ")) {
        return `<h2 class="text-3xl font-bold mb-4 text-orange-deep animate-fade-in ">${paragraph.substring(3)}</h2>`;
      } else if (paragraph.startsWith("# ")) {
        return `<h1 class="text-4xl font-bold mb-5 text-ink animate-fade-in">${paragraph.substring(2)}</h1>`;
      }
      let formatted = paragraph
        .replace(
          /\*\*(.*?)\*\*/g,
          '<strong class="font-bold text-ink text-xl">$1</strong>',
        )
        .replace(/\*(.*?)\*/g, '<em class="italic text-ink-70 text-xl">$1</em>')
        .replace(/\n/g, "<br/>");
      return `<p class="mb-4 leading-relaxed text-ink-70 text-lg last:mb-0 animate-fade-in ">${formatted}</p>`;
    });
    return formattedParagraphs.join("");
  };

  // Modified to handle specific tab resets if needed, but kept generic for simplicity
  const handleImageUploadGeneric = async (file, type) => {
    if (!file || !file.type.startsWith("image/")) return;

    // Reset relevant states based on tab
    if (type === "describe") {
      setUploadedImage(null);
      setImageDescription("");
    } else if (type === "voice") {
      setUploadedImage(null);
      setVoiceAudioUrl(null);
    }

    setError("");
    setCopied(false);

    // Specific loading states
    if (type === "voice") {
      setVoiceLoading(true);
    } else {
      setIsGenerating(true);
    }

    const previewURL = URL.createObjectURL(file);
    setUploadedImage(previewURL);

    try {
      const formData = new FormData();
      formData.append("image", file);

      if (type === "describe") {
        // Existing Image to Text Logic
        const res = await fetch(
          "http://localhost:5000/api/images/describe-image",
          {
            method: "POST",
            body: formData,
          },
        );
        if (!res.ok) throw new Error(`Server error (${res.status})`);
        const data = await res.json();
        if (data.success) {
          setImageDescription(
            formatResponse(data.description || "No description found."),
          );
        } else {
          setError(data.message || "Failed to analyze image.");
        }
      } else if (type === "voice") {
        // Backend returns raw WAV audio (not JSON), so we read it as a blob
        const res = await fetch(
          "http://localhost:5000/api/images/image-to-voice",
          {
            method: "POST",
            body: formData,
          },
        );

        if (!res.ok) {
          // Try to parse error JSON if the server sent one
          const errData = await res.json().catch(() => ({}));
          throw new Error(
            errData.message || "Failed to generate voice description",
          );
        }

        // Convert the raw audio response to an object URL the <audio> element can play
        const audioBlob = await res.blob(); // audio/wav blob
        const audioObjectUrl = URL.createObjectURL(audioBlob);

        setVoiceAudioUrl(audioObjectUrl);
        toast.success("Voice description generated!");
      }
    } catch (err) {
      console.error("Error processing image:", err);
      setError(err.message || "Failed to process image.");
      toast.error(err.message);
    } finally {
      setIsGenerating(false);
      setVoiceLoading(false);
    }
  };

  const handleFileInput = (e, type) => {
    const file = e.target.files[0];
    handleImageUploadGeneric(file, type);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e, type) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleImageUploadGeneric(file, type);
  };

  const resetTextToImage = () => {
    setTextPrompt("");
    setGeneratedImage(null);
    setGeneratedImageBlob(null);
    setIsSaved(false);
  };

  const resetUploadSection = () => {
    setUploadedImage(null);
    setImageDescription("");
    setVoiceAudioUrl(null);
    setError("");
    setCopied(false);
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const downloadImage = async () => {
    if (!generatedImage) return;
    try {
      setIsDownloading(true);
      const response = await fetch(generatedImage);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "imageLore-generated-image.png";
      link.click();
      URL.revokeObjectURL(url);
      toast.success("Image Downloaded!");
    } catch {
      toast.error("Failed to download image");
    } finally {
      setIsDownloading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = imageDescription;
      const plainText = tempDiv.textContent || tempDiv.innerText || "";
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      toast.success("Description copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy description");
    }
  };

  const exportDescription = () => {
    try {
      const plainText = descriptionRef.current?.textContent || "";
      const blob = new Blob([plainText], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "image-description.txt";
      link.click();
      URL.revokeObjectURL(url);
      toast.success("Description exported!");
    } catch {
      toast.error("Failed to export description");
    }
  };

  // --- NEW: Voice Player Handlers ---
  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  return (
    <div className="page py-12">
      {/* CSS Animations */}

      <div className="shell max-w-6xl">
        {/* Header */}
        <div
          className={`mb-10 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="eyebrow">Studio</span>
          <h1 className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] font-semibold leading-[1] tracking-[-0.04em]">
            Make a picture, or read one.
          </h1>
          <p className="mt-4 max-w-xl text-ink-70">
            Render from a prompt, describe an upload, or hear it read back.
          </p>
        </div>

        {/* Tab Selector - UPDATED with 3 tabs */}
        <div
          className={`mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="bg-paper rounded-full p-1.5 border border-ink-12 flex flex-wrap gap-1 w-fit">
            <button
              onClick={() => {
                setActiveTab("text-to-image");
                resetUploadSection();
              }}
              className={`flex items-center px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 ${activeTab === "text-to-image" ? "bg-ink text-white" : "text-ink-70 hover:text-ink hover:bg-ink-06"}`}
            >
              <Wand2 className="w-5 h-5 mr-2" />
              Text to Image
            </button>
            <button
              onClick={() => {
                setActiveTab("image-to-text");
                resetUploadSection();
              }}
              className={`flex items-center px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 ${activeTab === "image-to-text" ? "bg-ink text-white" : "text-ink-70 hover:text-ink hover:bg-ink-06"}`}
            >
              <FileText className="w-5 h-5 mr-2" />
              Image to Text
            </button>
            {/* NEW TAB */}
            <button
              onClick={() => {
                setActiveTab("image-to-voice");
                resetUploadSection();
              }}
              className={`flex items-center px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 ${activeTab === "image-to-voice" ? "bg-ink text-white" : "text-ink-70 hover:text-ink hover:bg-ink-06"}`}
            >
              <Mic className="w-5 h-5 mr-2" />
              Image to Voice
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div
          className={`bg-white rounded-panel p-7 md:p-8 border border-ink-12 shadow-card transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* --- TEXT TO IMAGE TAB --- */}
          {activeTab === "text-to-image" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-ink font-medium text-lg mb-2.5">
                  Describe Your Vision
                </label>
                <textarea
                  value={textPrompt}
                  onChange={(e) => setTextPrompt(e.target.value)}
                  placeholder="E.g., A futuristic city at sunset with flying cars and neon lights..."
                  className="w-full bg-paper border border-ink-12 rounded-soft px-4 py-3 text-ink placeholder-ink-50 focus:outline-none focus:ring-2 focus:ring-orange-deep focus:border-transparent transition-all min-h-[88px] resize-none text-base leading-relaxed"
                  rows="3"
                />
              </div>
              <div className="flex justify-between items-center animate-fade-in ">
                <button
                  onClick={resetTextToImage}
                  className="text-ink-70 hover:text-ink transition-all duration-300 flex items-center hover:scale-110"
                >
                  <X className="w-4 h-4 mr-1" /> Clear
                </button>
                <button
                  onClick={handleTextToImage}
                  disabled={!textPrompt.trim() || isGenerating}
                  className="btn btn-primary !py-3 disabled:opacity-50 flex items-center "
                >
                  {isGenerating ? (
                    <>
                      <Loader className="w-5 h-5 mr-2 animate-spin" />{" "}
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" /> Generate Image
                    </>
                  )}
                </button>
              </div>
              {generatedImage && (
                <div className="mt-8 bg-paper rounded-soft p-6 border border-ink-12 fade-in-scale">
                  <div className="mb-4 flex flex-col gap-3 animate-fade-in sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-ink-70 font-bold text-xl flex items-center">
                      <FileImage className="w-6 h-6 mr-2 text-orange-deep" />{" "}
                      Generated Image
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={saveImageToGallery}
                        disabled={isSaving || isSaved}
                        className={`flex items-center px-4 py-2 rounded-soft transition-all duration-300 shadow-soft hover:scale-105 ${isSaved ? "bg-brand-live/10 text-brand-live border border-brand-live/30 cursor-default" : "bg-ink text-white"} ${isSaving ? "opacity-50 cursor-not-allowed" : ""}`}
                      >
                        {isSaving ? (
                          <>
                            <Loader className="w-4 h-4 mr-2 animate-spin" />{" "}
                            Saving...
                          </>
                        ) : isSaved ? (
                          <>
                            <BookmarkCheck className="w-4 h-4 mr-2" /> Saved
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-4 h-4 mr-2" /> Save to
                            Gallery
                          </>
                        )}
                      </button>
                      <button
                        onClick={downloadImage}
                        disabled={isDownloading}
                        className="bg-ink-06 hover:bg-ink-12 text-ink px-4 py-2 rounded-full text-sm transition-colors duration-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isDownloading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-ink-12 border-t-transparent rounded-full animate-spin mr-2"></div>{" "}
                            Downloading...
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4 mr-2" /> Download
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="relative mx-auto w-fit max-w-full animate-fade-in">
                    <img
                      src={generatedImage}
                      alt="Generated"
                      className="block max-h-[420px] w-auto max-w-full rounded-soft shadow-card"
                    />
                    <div className="absolute bottom-4 left-4 right-4 bg-ink/10 rounded-soft p-3">
                      <p className="text-ink-70 text-sm italic">
                        "{textPrompt}"
                      </p>
                    </div>
                  </div>
                  {isSaved && (
                    <div className="mt-4 p-3 bg-brand-live/10 border border-brand-live/30 rounded-soft animate-fade-in">
                      <p className="text-brand-live text-sm flex items-center">
                        <BookmarkCheck className="w-4 h-4 mr-2" /> Image saved
                        to your gallery! View it in your profile.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* --- IMAGE TO TEXT TAB --- */}
          {activeTab === "image-to-text" && (
            <div className="space-y-6 animate-fade-in">
              {!uploadedImage ? (
                <div className="animate-fade-in">
                  <label className="block text-ink font-medium text-lg mb-2.5">
                    Upload Your Image
                  </label>
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, "describe")}
                    className={`border-2 border-dashed rounded-soft p-8 text-center transition-all duration-300 animate-fade-in ${isDragging ? "border-ink bg-orange/10 scale-105" : "border-ink-12 hover:border-ink bg-paper"}`}
                  >
                    <Upload className="w-10 h-10 text-ink-60 mx-auto mb-3" />
                    <p className="text-ink-70 text-base mb-1.5 animate-fade-in">
                      Drag and drop your image here
                    </p>
                    <p className="text-ink-70 text-sm mb-3 animate-fade-in">
                      or
                    </p>
                    <label className="btn btn-quiet cursor-pointer animate-fade-in">
                      Browse Files
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileInput(e, "describe")}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-paper rounded-soft p-6 border border-ink-12 fade-in-scale">
                    <div className="mb-4 flex flex-col gap-2 animate-fade-in sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="text-ink-70 font-bold text-xl flex items-center">
                        <FileImage className="w-6 h-6 mr-2 text-orange-deep " />{" "}
                        Uploaded Image
                      </h3>
                      <button
                        onClick={resetUploadSection}
                        className="w-fit text-ink-70 hover:text-ink transition-all duration-300 flex items-center hover:scale-110"
                      >
                        <X className="w-5 h-5 mr-1" /> Remove
                      </button>
                    </div>
                    <div className="flex justify-center animate-fade-in">
                      <img
                        src={uploadedImage}
                        alt="Uploaded"
                        className="max-h-72 max-w-full object-contain rounded-soft shadow-card bg-paper transition-all duration-500 hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                  {isGenerating ? (
                    <div className="bg-paper rounded-soft p-8 border border-ink-12 text-center fade-in-scale">
                      <Loader className="w-12 h-12 text-orange-deep mx-auto mb-4 animate-spin" />
                      <p className="text-ink-70 text-lg animate-fade-in ">
                        Analyzing your image...
                      </p>
                    </div>
                  ) : error ? (
                    <div className="bg-paper rounded-soft p-6 border border-brand-danger/20 fade-in-scale">
                      <h3 className="text-ink-70 font-bold text-xl mb-4 flex items-center animate-fade-in">
                        <FileText className="w-6 h-6 mr-2 text-brand-danger" />{" "}
                        Error
                      </h3>
                      <p className="text-brand-danger leading-relaxed animate-fade-in">
                        {error}
                      </p>
                    </div>
                  ) : imageDescription ? (
                    <div className="bg-paper rounded-soft p-6 border border-ink-12 fade-in-scale">
                      <div className="mb-4 flex flex-col gap-3 animate-fade-in sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="text-ink-70 font-bold text-xl flex items-center">
                          <FileText className="w-6 h-6 mr-2 text-orange-deep" />{" "}
                          Image Analysis
                        </h3>
                        <div className="flex flex-wrap gap-2 slide-in-right">
                          <button
                            onClick={copyToClipboard}
                            className="btn btn-ink !py-2 !px-4 !text-sm flex items-center"
                          >
                            {copied ? (
                              <>
                                <Check className="w-4 h-4 mr-2" /> Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4 mr-2" /> Copy
                              </>
                            )}
                          </button>
                          <button
                            onClick={exportDescription}
                            className="bg-ink-08 hover:bg-ink-08 text-ink font-medium px-4 py-2 rounded-soft transition-all duration-300 flex items-center hover:scale-105"
                          >
                            <Download className="w-4 h-4 mr-2" /> Export
                          </button>
                        </div>
                      </div>
                      <div
                        ref={descriptionRef}
                        className="bg-paper rounded-soft p-5 max-h-[400px] overflow-y-auto text-large "
                      >
                        <div
                          className="prose max-w-none"
                          dangerouslySetInnerHTML={{ __html: imageDescription }}
                        />
                      </div>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          )}

          {/* --- NEW: IMAGE TO VOICE TAB --- */}
          {activeTab === "image-to-voice" && (
            <div className="space-y-6 animate-fade-in">
              {!uploadedImage ? (
                <div className="animate-fade-in">
                  <label className="block text-ink font-medium text-lg mb-2.5">
                    Upload Image for Voice Narration
                  </label>
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, "voice")}
                    className={`border-2 border-dashed rounded-soft p-8 text-center transition-all duration-300 animate-fade-in ${isDragging ? "border-ink bg-orange/10 scale-105" : "border-ink-12 hover:border-ink bg-paper"}`}
                  >
                    <Volume2 className="w-10 h-10 text-ink-60 mx-auto mb-3" />
                    <p className="text-ink-70 text-base mb-1.5 animate-fade-in">
                      Drop an image to hear its description
                    </p>
                    <p className="text-ink-70 text-sm mb-3 animate-fade-in">
                      or
                    </p>
                    <label className="btn btn-quiet cursor-pointer animate-fade-in">
                      Select Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileInput(e, "voice")}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Image Preview */}
                  <div className="bg-paper rounded-soft p-6 border border-ink-12 fade-in-scale">
                    <div className="mb-4 flex flex-col gap-2 animate-fade-in sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="text-ink-70 font-bold text-xl flex items-center">
                        <FileImage className="w-6 h-6 mr-2 text-orange-deep " />{" "}
                        Source Image
                      </h3>
                      <button
                        onClick={resetUploadSection}
                        className="w-fit text-ink-70 hover:text-ink transition-all duration-300 flex items-center hover:scale-110"
                      >
                        <X className="w-5 h-5 mr-1" /> Remove
                      </button>
                    </div>
                    <div className="flex justify-center animate-fade-in">
                      <img
                        src={uploadedImage}
                        alt="Uploaded"
                        className="max-h-56 max-w-full object-contain rounded-soft shadow-card bg-paper"
                      />
                    </div>
                  </div>

                  {/* Voice Loading State - UPDATED WITH ANIMATION */}
                  {voiceLoading && (
                    <div className="bg-paper rounded-soft p-8 border border-ink-12 text-center fade-in-scale">
                      <div className="flex flex-col items-center justify-center space-y-4">
                        <VoiceWaveform />
                        <p className="text-orange-deep text-lg font-medium animate-pulse">
                          Synthesizing voice...
                        </p>
                        <p className="text-ink-70 text-sm">
                          Analyzing image and generating audio
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Error State */}
                  {error && (
                    <div className="bg-paper rounded-soft p-6 border border-brand-danger/20 fade-in-scale">
                      <h3 className="text-ink-70 font-bold text-xl mb-4 flex items-center animate-fade-in">
                        <Mic className="w-6 h-6 mr-2 text-brand-danger" /> Error
                      </h3>
                      <p className="text-brand-danger leading-relaxed animate-fade-in">
                        {error}
                      </p>
                    </div>
                  )}

                  {/* Audio Player Result */}
                  {voiceAudioUrl && !voiceLoading && (
                    <div className="bg-paper rounded-soft p-6 border border-ink-12 fade-in-scale">
                      <div className="mb-4 flex flex-col gap-3 animate-fade-in sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="text-ink-70 font-bold text-xl flex items-center">
                          <Volume2 className="w-6 h-6 mr-2 text-orange-deep" />{" "}
                          Voice Description
                        </h3>
                        <a
                          href={voiceAudioUrl}
                          download="image-description.mp3"
                          className="w-fit bg-ink-08 hover:bg-ink-08 text-ink px-3 py-1 rounded-soft text-sm flex items-center transition-colors"
                        >
                          <Download className="w-4 h-4 mr-1" /> Download MP3
                        </a>
                      </div>

                      <div className="bg-paper rounded-soft p-4 flex items-center gap-4 animate-fade-in">
                        <button
                          onClick={togglePlay}
                          className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-deep hover:bg-orange text-ink transition-colors shadow-soft hover:scale-105 active:scale-95"
                        >
                          {isPlaying ? (
                            <Pause className="w-5 h-5" />
                          ) : (
                            <Play className="w-5 h-5 ml-1" />
                          )}
                        </button>

                        <div className="flex-1">
                          <audio
                            ref={audioRef}
                            src={voiceAudioUrl}
                            onEnded={handleAudioEnded}
                            className="w-full h-10 opacity-80 hover:opacity-100 transition-opacity"
                            controls
                          />
                        </div>
                      </div>
                      <p className="text-ink-70 text-sm mt-3 text-center">
                        Listen to the AI-generated description of your image.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Tips Section - Updated for 3 features */}
        <div
          className={`mt-8 grid md:grid-cols-3 gap-6 transition-all duration-700 delay-4 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="bg-paper rounded-soft p-6 border border-ink-12 animate-fade-in">
            <h3 className="text-ink-70 font-bold text-lg mb-3 flex items-center">
              <Sparkles className="w-5 h-5 mr-2 text-orange-deep" />{" "}
              Text-to-Image Tips
            </h3>
            <ul className="text-ink-70 text-sm space-y-2">
              <li className="animate-fade-in ">
                • Be specific with details like colors, style, and mood
              </li>
              <li className="animate-fade-in ">
                • Mention lighting conditions and time of day
              </li>
            </ul>
          </div>
          <div className="bg-paper rounded-soft p-6 border border-ink-12 animate-fade-in">
            <h3 className="text-ink-70 font-bold text-lg mb-3 flex items-center">
              <FileImage className="w-5 h-5 mr-2 text-orange-deep" /> Image
              Analysis
            </h3>
            <ul className="text-ink-70 text-sm space-y-2">
              <li className="animate-fade-in ">
                • Upload high-quality, well-lit images
              </li>
              <li className="animate-fade-in ">
                • Ensure the main subject is clearly visible
              </li>
            </ul>
          </div>
          <div className="bg-paper rounded-soft p-6 border border-ink-12 animate-fade-in">
            <h3 className="text-ink-70 font-bold text-lg mb-3 flex items-center">
              <Mic className="w-5 h-5 mr-2 text-orange-deep" /> Image-to-Voice
            </h3>
            <ul className="text-ink-70 text-sm space-y-2">
              <li className="animate-fade-in ">
                • Great for accessibility and quick summaries
              </li>
              <li className="animate-fade-in ">
                • Works best with descriptive scenes
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Imagecreation;
