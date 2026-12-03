// server/Routes/askbot.js
const express = require("express");
const dotenv = require("dotenv");
const router = express.Router();
const { GoogleGenAI } = require("@google/genai");
dotenv.config();

//router with kimi (Hugging Face chat model)
// router.post("/chat", async (req, res) => {
//   try {
//     const { message, model = "moonshotai/Kimi-K2-Thinking:together" } =
//       req.body;

//     if (!message) {
//       return res.status(400).json({ error: "Message is required" });
//     }

//     const aiResponse = await query({
//       messages: [
//         {
//           role: "user",
//           content: message,
//         },
//       ],
//       model: model,
//       max_tokens: 700,
//       temperature: 0.7,
//     });

//     const responseContent =
//       aiResponse.choices?.[0]?.message?.content ||
//       aiResponse.generated_text || // Fallback for different response formats
//       "Sorry, I couldn't generate a response.";

//     res.json({
//       response: responseContent,
//       usage: aiResponse.usage, // Include token usage if available
//     });
//   } catch (error) {
//     console.error("Error in chat route:", error);
//     res.status(500).json({
//       error: "Chat processing failed",
//       details: error.message,
//     });
//   }
// });

// async function query(data) {
//   const response = await fetch(
//     "https://router.huggingface.co/v1/chat/completions",
//     {
//       headers: {
//         Authorization: `Bearer ${process.env.HF_API_KEY}`,
//         "Content-Type": "application/json",
//       },
//       method: "POST",
//       body: JSON.stringify(data),
//     }
//   );

//   if (!response.ok) {
//     const errorText = await response.text();
//     throw new Error(
//       `HTTP error! status: ${response.status}, details: ${errorText}`
//     );
//   }

//   const result = await response.json();
//   return result;
// }

// module.exports = router;

//router with Google GenAI model

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: [
        {
          role: "user",
          parts: [{ text: message }],
        },
      ],
      generationConfig: {
        maxOutputTokens: 700,
        temperature: 0.7,
      },
    });

    // 🟢 SAFE TEXT EXTRACTION
    let responseText = "Sorry, I couldn't generate a response.";

    if (result?.candidates?.[0]?.content?.parts?.length > 0) {
      responseText = result.candidates[0].content.parts
        .map((p) => p.text || "")
        .join("");
    }

    res.json({
      response: responseText,
      usage: result.usageMetadata || null,
    });
  } catch (error) {
    console.error("Error in chat route:", error);

    res.status(500).json({
      error: "Chat processing failed",
      details: error.message,
    });
  }
});

module.exports = router;
