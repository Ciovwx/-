
import { GoogleGenAI, Type } from "@google/genai";
import { GridSettings, GridType } from "../types";

export const generateAIStyle = async (prompt: string): Promise<Partial<GridSettings>> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Based on the light-mode theme request "${prompt}", generate an aesthetic background grid design. 
    Requirements:
    1. Use light background colors (whites, light grays, pale pastels).
    2. Use subtle line colors with low opacity for a clean look.
    3. Return only the JSON settings matching the GridSettings structure.
    4. Use Hex colors.
    Available GridTypes: SQUARE, DOTS, ISOMETRIC, CROSSES, HEXAGON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          gridType: { type: Type.STRING },
          spacing: { type: Type.NUMBER },
          lineWidth: { type: Type.NUMBER },
          lineColor: { type: Type.STRING },
          opacity: { type: Type.NUMBER },
          backgroundColor: { type: Type.STRING },
          showSubgrid: { type: Type.BOOLEAN },
          subgridSpacing: { type: Type.NUMBER },
          subgridColor: { type: Type.STRING },
          gradientBackground: { type: Type.BOOLEAN },
          gradientColor2: { type: Type.STRING },
          gradientAngle: { type: Type.NUMBER }
        },
        required: ["gridType", "spacing", "lineColor", "backgroundColor", "opacity"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data;
  } catch (e) {
    console.error("AI 响应解析失败", e);
    return {};
  }
};
