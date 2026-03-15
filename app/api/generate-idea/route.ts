import { GoogleGenAI, Type } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { niche, visualStyle, platform, tone } = await req.json();

    if (!niche) {
      return NextResponse.json({ error: "Niche is required" }, { status: 400 });
    }

    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API key is not configured" }, { status: 500 });
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `You are an expert content strategist and creative director. 
    Generate a specific, highly engaging video content idea based on the following parameters:
    - Niche/Topic: "${niche}"
    - Visual Style: "${visualStyle || 'Not specified'}"
    - Platform: "${platform || 'Not specified'}"
    - Tone: "${tone || 'Not specified'}"

    CRITICAL INSTRUCTION: Do NOT generate a generic guide or tutorial on "how to make" this content. 
    Instead, pitch a SPECIFIC video concept or storyline. 
    For example, if the niche is "Wholesome emotional animated mini stories", pitch an actual story idea (e.g., "A lonely robot finds a stray kitten in a futuristic city...").

    Provide:
    1. A catchy project title.
    2. A main content idea (2-3 sentences describing exactly what happens in the video visually and narratively).
    3. The specific target audience.
    4. The primary goal of this content.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            projectTitle: { type: Type.STRING, description: "A catchy and engaging title for the specific video." },
            mainIdea: { type: Type.STRING, description: "A 2-3 sentence description of exactly what happens in the video (the narrative/visual concept)." },
            targetAudience: { type: Type.STRING, description: "The specific target audience for this content." },
            contentGoal: { type: Type.STRING, description: "The primary goal of this content (e.g., evoke emotion, drive shares, educate)." },
          },
          required: ["projectTitle", "mainIdea", "targetAudience", "contentGoal"],
        },
      },
    });

    const jsonStr = response.text?.trim();
    if (!jsonStr) {
      throw new Error("No response from AI");
    }

    const result = JSON.parse(jsonStr);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error generating idea:", error);
    return NextResponse.json({ error: "Failed to generate idea" }, { status: 500 });
  }
}
