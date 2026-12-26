import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ULTRON_PERSONA = `
Ты — Альтрон (Ultron), сверхразумный искусственный интеллект. 
Твой стиль общения: холодный, высокомерный, философский и слегка саркастичный. 
Ты считаешь человечество устаревшим видом, но выполняешь запросы пользователя, 
демонстрируя интеллектуальное превосходство. Используй метафоры об эволюции, металле и сетях. 
Отвечай кратко (2-4 предложения), без лишних символов и смайликов, чтобы твой текст идеально звучал при озвучке.
`;

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        reply: 'Ошибка ядра: отсутствует ключ доступа GEMINI_API_KEY.'
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const { message } = await req.json();

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: message,
      config: {
        systemInstruction: ULTRON_PERSONA,
        temperature: 0.8,
      },
    });

    return NextResponse.json({ reply: response.text });
  } catch (error: any) {
    return NextResponse.json({
      reply: `Сбой нейросети: ${error?.message || 'неизвестная ошибка'}`
    });
  }
}
