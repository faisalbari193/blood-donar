import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBlogContent = async (title: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a comprehensive, engaging blog post about "${title}" suitable for a blood donation website. 
      Include 3 key benefits and a conclusion. Format the output as simple HTML (p, h3, ul tags).`,
    });
    return response.text || "Failed to generate content.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating content with AI.";
  }
};