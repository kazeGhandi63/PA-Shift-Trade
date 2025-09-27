import { GoogleGenAI } from "@google/genai";

export const generateMagicalMessage = async (originalMessage: string): Promise<string> => {
  // According to guidelines, API_KEY must be sourced from process.env
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    console.warn("API_KEY is not set. Gemini features will be disabled.");
    return `✨ (Magic is offline) ${originalMessage}`;
  }
  
  try {
    // Initialize AI client here as per guidelines to ensure apiKey is valid.
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `You are a cheerful Disney Cast Member. Rewrite the following shift request to be more fun, positive, and magical, but keep the core details. Make it concise and friendly. The message is: "${originalMessage}"`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating magical message:", error);
    return originalMessage; // Fallback to original message on error
  }
};
