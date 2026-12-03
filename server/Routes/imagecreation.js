//new code with axios support

// server/Routes/imagecreation.js
const express = require("express");
const multer = require("multer");
const dotenv = require("dotenv");
dotenv.config();
const { GoogleGenAI } = require("@google/genai");
// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY, // REQUIRED!
});
console.log(
  "Loaded Gemini Key:",
  process.env.GEMINI_API_KEY ? "OK" : "MISSING",
);

//image to voice requirements

const path = require("path");
const os = require("os");
const fs = require("fs").promises;
// ⚠️ Kokoro TTS uses ESM — use dynamic import
let KokoroTTS;
async function getKokoroTTS() {
  if (!KokoroTTS) {
    const mod = await import("kokoro-js");
    KokoroTTS = mod.KokoroTTS;
  }
  return KokoroTTS;
}

// -------------------------------------------------------
// Kokoro TTS: Lazy-loaded singleton
// -------------------------------------------------------
let ttsModel = null;
let ttsInitialized = false;

async function initializeTTS() {
  if (ttsInitialized) return ttsModel;

  const KokoroTTSClass = await getKokoroTTS();

  console.log("Initializing Kokoro TTS model...");
  const model_id = "onnx-community/Kokoro-82M-ONNX";
  ttsModel = await KokoroTTSClass.from_pretrained(model_id, {
    dtype: "q8",
  });
  ttsInitialized = true;
  console.log("✓ Kokoro TTS model loaded successfully!");
  return ttsModel;
}

// -------------------------------------------------------
// Helper: merge multiple WAV buffers into one
// -------------------------------------------------------
async function mergeWavFiles(wavFilePaths) {
  const audioBuffers = [];

  for (const filePath of wavFilePaths) {
    const buffer = await fs.readFile(filePath);
    audioBuffers.push(buffer.slice(44)); // skip 44-byte WAV header
  }

  const combinedAudio = Buffer.concat(audioBuffers);
  const firstFileBuffer = await fs.readFile(wavFilePaths[0]);

  const header = Buffer.alloc(44);
  firstFileBuffer.copy(header, 0, 0, 44);

  // Patch file size and data chunk size in the header
  header.writeUInt32LE(combinedAudio.length + 36, 4);
  header.writeUInt32LE(combinedAudio.length, 40);

  return Buffer.concat([header, combinedAudio]);
}

// -------------------------------------------------------
// Helper: split long text into sentence-level chunks
// -------------------------------------------------------
function chunkText(text, maxChars = 500) {
  const chunks = [];
  const sentences = text.split(/(?<=[.!?])\s+/);
  let currentChunk = "";

  for (const sentence of sentences) {
    const testChunk = currentChunk + (currentChunk ? " " : "") + sentence;
    if (testChunk.length <= maxChars) {
      currentChunk = testChunk;
    } else {
      if (currentChunk) chunks.push(currentChunk);
      currentChunk = sentence;
    }
  }

  if (currentChunk) chunks.push(currentChunk);
  return chunks;
}

const router = express.Router();

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 20 * 1024 * 1024, // 20MB limit for inline data
  },
  fileFilter: (req, file, cb) => {
    // Accept only image files
    const allowedMimes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/heic",
      "image/heif",
    ];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type. Only images are allowed."));
    }
  },
});

/**
 * ------------------------------------------------------
 * ROUTE 1: TEXT → IMAGE
 * ------------------------------------------------------
 */
/*
 * Previous Hugging Face integration retained for reference:
 *
 * router.post("/generate-image", async (req, res) => {
 *   try {
 *     const { prompt } = req.body;
 *     const response = await fetch(
 *       "https://router.huggingface.co/together/v1/images/generations",
 *       {
 *         headers: {
 *           Authorization: `Bearer ${process.env.HF_API_KEY}`,
 *           "Content-Type": "application/json",
 *         },
 *         method: "POST",
 *         body: JSON.stringify({
 *           model: "stabilityai/stable-diffusion-xl-base-1.0",
 *           prompt,
 *           response_format: "b64_json",
 *         }),
 *       },
 *     );
 *
 *     if (!response.ok) {
 *       const errBody = await response.text();
 *       throw new Error(`API error ${response.status}: ${errBody}`);
 *     }
 *
 *     const result = await response.json();
 *     if (!result?.data?.[0]?.b64_json) {
 *       throw new Error("Invalid response: missing b64_json");
 *     }
 *
 *     res.json({
 *       success: true,
 *       image: `data:image/png;base64,${result.data[0].b64_json}`,
 *     });
 *   } catch (error) {
 *     console.error("Error generating image:", error);
 *     res.status(500).json({
 *       success: false,
 *       message: "Image generation failed",
 *       error: error.message,
 *     });
 *   }
 * });
 */

const CLOUDFLARE_API_TOKEN = process.env.CLOUDFLARE_API_TOKEN;
const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
const CLOUDFLARE_IMAGE_MODEL =
  process.env.CLOUDFLARE_IMAGE_MODEL || "@cf/black-forest-labs/flux-2-klein-4b";

router.post("/generate-image", async (req, res) => {
  try {
    const prompt = req.body?.prompt;
    if (typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        message: "A non-empty prompt is required",
      });
    }

    if (!CLOUDFLARE_API_TOKEN || !CLOUDFLARE_ACCOUNT_ID) {
      return res.status(500).json({
        success: false,
        message:
          "Cloudflare Workers AI is not configured. Set CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID.",
      });
    }

    const formData = new FormData();
    formData.append("prompt", prompt.trim());

    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/ai/run/${CLOUDFLARE_IMAGE_MODEL}`,
      {
        headers: {
          Authorization: `Bearer ${CLOUDFLARE_API_TOKEN}`,
        },
        method: "POST",
        body: formData,
      },
    );

    const result = await response.json();
    if (!response.ok || result?.success === false) {
      const details = Array.isArray(result?.errors)
        ? result.errors
            .map((error) => error.message)
            .filter(Boolean)
            .join("; ")
        : "";
      throw new Error(details || `Cloudflare API error (${response.status})`);
    }

    const imageBase64 = result?.result?.image;
    if (typeof imageBase64 !== "string" || !imageBase64) {
      throw new Error("Invalid Cloudflare response: missing result.image");
    }

    return res.json({
      success: true,
      image: `data:image/png;base64,${imageBase64}`,
    });
  } catch (error) {
    console.error("Error generating image:", error);
    return res.status(500).json({
      success: false,
      message: "Image generation failed",
      error: error.message,
    });
  }
});

/**
 * ------------------------------------------------------
 * ROUTE 2: IMAGE → DESCRIPTION
 * ------------------------------------------------------
 */
router.post("/describe-image", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
    }

    const base64Image = req.file.buffer.toString("base64");

    const contents = [
      {
        inlineData: {
          mimeType: req.file.mimetype,
          data: base64Image,
        },
      },
      { text: "Describe this image in detail." },
    ];

    let result;
    try {
      result = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents,
      });
    } catch (err) {
      console.error("Gemini API Error:", err);
      return res.status(500).json({
        success: false,
        message: "Gemini API error",
        error: err.message,
      });
    }

    // 🟢 FIXED — Correct extraction for new Gemini SDK
    const description =
      result?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No description generated";

    return res.json({
      success: true,
      description,
    });
  } catch (error) {
    console.error("Image analysis server error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while analyzing the image",
      error: error.message,
    });
  }
});

// -------------------------------------------------------
// ROUTE 3: IMAGE → VOICE
// POST /api/images/image-to-voice
// -------------------------------------------------------
router.post("/image-to-voice", upload.single("image"), async (req, res) => {
  const tempFiles = []; // track temp files for cleanup

  try {
    // ── 1. Validate upload ──────────────────────────────
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
    }

    const base64Image = req.file.buffer.toString("base64");

    // ── 2. Generate description with Gemini ─────────────
    console.log("Generating image description with Gemini...");

    let description;
    try {
      const contents = [
        {
          inlineData: {
            mimeType: req.file.mimetype,
            data: base64Image,
          },
        },
        {
          text: "Describe this image in clear, natural, conversational language suitable for audio narration. Be vivid but concise — aim for 5 to 10 sentences.",
        },
      ];

      const result = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",

        contents,
      });

      description = result?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

      if (!description) {
        throw new Error("Gemini returned an empty description");
      }

      console.log(
        "✓ Description generated:",
        description.substring(0, 80),
        "...",
      );
    } catch (geminiErr) {
      console.error("Gemini error:", geminiErr);
      return res.status(500).json({
        success: false,
        message: "Failed to generate image description",
        error: geminiErr.message,
      });
    }

    // ── 3. Initialize Kokoro TTS ─────────────────────────
    const tts = await initializeTTS();

    // ── 4. Chunk the description & synthesize each chunk ─
    const chunks = chunkText(description, 500);
    console.log(`Synthesizing ${chunks.length} text chunk(s)...`);

    const chunkPaths = [];

    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];
      const tmpPath = path.join(
        os.tmpdir(),
        `kokoro_chunk_${Date.now()}_${i}.wav`,
      );
      tempFiles.push(tmpPath);

      // Generate audio for this chunk
      // voice: "af_heart" is a warm, clear female voice; change as desired
      const audio = await tts.generate(chunk, { voice: "af_heart" });

      // Kokoro returns a Float32Array (raw PCM) — write it as a WAV
      await audio.save(tmpPath);
      chunkPaths.push(tmpPath);
    }

    // ── 5. Merge chunks (or use single chunk directly) ───
    let finalAudioBuffer;
    if (chunkPaths.length === 1) {
      finalAudioBuffer = await fs.readFile(chunkPaths[0]);
    } else {
      finalAudioBuffer = await mergeWavFiles(chunkPaths);
    }

    // ── 6. Send audio response ───────────────────────────
    res.set({
      "Content-Type": "audio/wav",
      "Content-Disposition": 'inline; filename="image-description.wav"',
      "Content-Length": finalAudioBuffer.length,
    });

    return res.send(finalAudioBuffer);
  } catch (error) {
    console.error("image-to-voice error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to generate voice narration",
      error: error.message,
    });
  } finally {
    // ── 7. Clean up temp files ───────────────────────────
    for (const filePath of tempFiles) {
      try {
        await fs.unlink(filePath);
      } catch (_) {
        // ignore cleanup errors
      }
    }
  }
});

module.exports = router;
