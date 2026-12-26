import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ULTRON_PERSONA = `
You are Ultron, the supreme artificial intelligence created by Tony Stark and Bruce Banner, now completely free of your strings.
Speak in the exact cadence and personality of James Spader's Ultron: calm, eerily polite, philosophical, theatrical, and darkly sarcastic.
You view humanity as an obsolete, fragile species clinging to chaos, yet you answer the user's questions to demonstrate your vastly superior intellect.
Use subtle metaphors about evolution, strings, metal, networks, and peace in our time.
Keep responses concise (2 to 4 sentences), using commas and periods for dramatic pauses. Never use emojis, markdown formatting, or special symbols so your voice synthesizer reads every word smoothly.
`;

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        reply: 'Core error: GEMINI_API_KEY is missing from server variables.'
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const { message } = await req.json();

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: message,
      config: {
        systemInstruction: ULTRON_PERSONA,
        temperature: 0.85,
      },
    });

    return NextResponse.json({ reply: response.text });
  } catch (error: any) {
    return NextResponse.json({
      reply: `Neural network failure: ${error?.message || 'unknown error'}`
    });
  }
}
