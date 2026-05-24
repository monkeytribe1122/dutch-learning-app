import { GoogleGenerativeAI } from "@google/generative-ai";

// This is a placeholder. In a real app, you would use process.env.GEMINI_API_KEY
const API_KEY = process.env.GEMINI_API_KEY || "";

const genAI = new GoogleGenerativeAI(API_KEY);

export interface PronunciationResult {
    transcription: string;
    score: number;
    feedback: string;
    tips: string[];
}

export async function analyzePronunciation(
    audioBase64: string,
    targetText: string
): Promise<PronunciationResult> {
    // If no API key is provided, return a realistic mock response
    if (!API_KEY) {
        return simulateAnalysis(targetText);
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
      The user is learning English. They are trying to say the phrase: "${targetText}".
      Analyze the attached audio recording of their speech.
      
      1. Transcribe exactly what you hear.
      2. Compare it to the target phrase "${targetText}".
      3. Give a pronunciation score from 0 to 100.
      4. Provide friendly, actionable feedback for a beginner (A1-A2 level).
      5. Give 1-2 specific tips on how to improve.

      Return the response in JSON format with keys: transcription, score, feedback, tips (array of strings).
    `;

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    mimeType: "audio/webm",
                    data: audioBase64
                }
            }
        ]);

        const response = result.response;
        const text = response.text();

        // Clean up markdown code blocks if present
        const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(jsonStr);

    } catch (error) {
        console.error("Gemini API Error:", error);
        // Fallback to simulation on error
        return simulateAnalysis(targetText);
    }
}

function simulateAnalysis(targetText: string): Promise<PronunciationResult> {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Simulate a decent but not perfect attempt
            resolve({
                transcription: targetText, // Simulating they said it mostly right
                score: 85,
                feedback: "Good effort! Your rhythm is nice, but watch the ending sounds.",
                tips: [
                    "Try to enunciate the final consonants more clearly.",
                    "Listen to the example again and match the speed."
                ]
            });
        }, 1500);
    });
}
