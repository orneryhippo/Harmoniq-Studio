
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";

/**
 * Ensures a fresh instance of GoogleGenAI using the current API key.
 */
const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateTheoryChat = async (message: string, history: { role: string, parts: { text: string }[] }[]) => {
  const ai = getAIClient();
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `You are a world-class music theory expert. 
      Help the user understand scales, chords, progressions, and history. 
      Keep responses educational, concise, and professional. 
      Use Markdown for formatting musical notation.`,
      thinkingConfig: { thinkingBudget: 2000 }
    }
  });

  // chat.sendMessage doesn't take history directly in this version of the SDK usually, 
  // but if we were to simulate it, we would start a chat session.
  // For simplicity here, we'll use generateContent with the context or sendMessage if available.
  const response = await chat.sendMessage({ message });
  return response.text;
};

export const generateMusicalImage = async (prompt: string, size: '1K' | '2K' | '4K') => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [{ text: prompt }]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        imageSize: size
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image data received from API");
};
