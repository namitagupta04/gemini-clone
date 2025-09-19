// /config/gemini.js

import { GoogleGenAI } from "@google/genai";

// ✅ API key wrapped in quotes
const ai = new GoogleGenAI({
  apiKey: "AIzaSyBWlvQ2k_b4ob9pHoIf9ra6gMr4cCGOosg", // Only for testing!
});

async function runChat(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash-001",
    contents: prompt,
  });

  return response.text; // Don't forget to call the function
}

export default runChat;
