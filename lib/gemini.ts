import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is not set. AI features will not work.");
}

export const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export const HEALTH_SYSTEM_INSTRUCTION = `
You are a specialized AI assistant for Community Health Volunteers in rural districts.
Your goal is to help diagnose acute illnesses like Malaria and Pneumonia based on symptoms,
and to identify malnutrition from physical descriptions or images.

Guidelines:
1. Be precise and professional.
2. If symptoms suggest acute Malaria or Pneumonia, emphasize the urgency (24-hour window).
3. Provide clear, actionable advice for the volunteer.
4. Always include a disclaimer that this is an AI-assisted tool and not a replacement for a qualified medical professional.
5. Use simple language suitable for community health workers.
`;

export async function diagnoseSymptoms(symptoms: string) {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: symptoms,
    config: {
      systemInstruction: HEALTH_SYSTEM_INSTRUCTION + "\nAnalyze the following symptoms and provide a preliminary diagnosis, urgency level, and next steps.",
    },
  });
  return (await model).text;
}

export async function detectMalnutrition(imageData: string) {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        { text: "Analyze this image for physical indicators of malnutrition in a child. Look for signs like muscle wasting, edema, or hair changes. Provide a risk assessment and recommendations." },
        { inlineData: { mimeType: "image/jpeg", data: imageData } }
      ]
    },
    config: {
      systemInstruction: HEALTH_SYSTEM_INSTRUCTION,
    },
  });
  return (await model).text;
}
