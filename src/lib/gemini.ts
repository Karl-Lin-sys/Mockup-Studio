import { GoogleGenAI } from "@google/genai";

export async function generateLogo(prompt: string, size: "1K" | "2K" | "4K"): Promise<string> {
  // Create a new instance right before making an API call to ensure it uses the most up-to-date API key
  // @ts-ignore
  const apiKey = process.env.API_KEY || import.meta.env.VITE_API_KEY || "";
  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [{ text: prompt }],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        imageSize: size
      }
    },
  });

  const parts = response.candidates?.[0]?.content?.parts || [];
  for (const part of parts) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image generated. Please try a different prompt.");
}
