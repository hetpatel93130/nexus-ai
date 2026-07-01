import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        // Convert chat history to a prompt
        const prompt = messages
            .filter(
                (m: { content: string }) =>
                    m.content &&
                    m.content !== "Thinking..."
            )
            .map(
                (m: { role: string; content: string }) =>
                    `${m.role.toUpperCase()}: ${m.content}`
            )
            .join("\n");

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        return Response.json({
            message: response.text ?? "No response.",
        });
    } catch (error) {
        console.error("Gemini Error:", error);

        return Response.json(
            {
                message:
                    "⚠️ Nexus AI couldn't generate a response right now.",
            },
            {
                status: 500,
            }
        );
    }
}