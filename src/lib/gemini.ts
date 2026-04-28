import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getAIRecommendations(checkinData: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Expert Burnout Prevention Coach. 
      Analyze this user's daily check-in and provide 3 short, actionable recovery tips.
      User Data:
      - Mood: ${checkinData.mood}
      - Energy Level: ${checkinData.energy}/10
      - Sleep: ${checkinData.sleepHours} hours
      - Work: ${checkinData.workHours} hours
      - Calculated Risk: ${checkinData.burnoutRisk}
      
      Keep the tone empathetic, professional, and Nigerian-entrepreneur-friendly (direct, practical).`,
      config: {
        systemInstruction: "You are an AI Burnout Prevention Coach. Your goal is to keep entrepreneurs productive and healthy.",
      }
    });

    return response.text;
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return "Take a deep breath and aim for 8 hours of sleep tonight.";
  }
}

export async function getCoachChatResponse(history: { role: string, content: string }[], message: string) {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: "You are the Burnout Shield AI Coach. Help the user manage stress, optimize their schedule, and prevent burnout. Be empathetic and practical. If they show high risk, prioritize rest. Mention recovery strategies like digital detox, power naps, and task batching.",
      }
    });

    // Convert history to Gemini format
    const contents = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }]
    }));

    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [...contents, { role: 'user', parts: [{ text: message }] }]
    });

    return result.text;
  } catch (error) {
    console.error("Coach Chat Error:", error);
    return "I'm having a little trouble connecting right now. Remember to take a 5-minute break!";
  }
}
