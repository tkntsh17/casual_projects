import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

// Force dynamic rendering — prevents build-time static analysis errors
export const dynamic = "force-dynamic";

const STYLE_INSTRUCTIONS: Record<string, string> = {
    Concise:
        "Make it shorter and more direct. Remove redundancy. Every word must earn its place.",
    Creative:
        "Add imaginative, vivid language. Encourage the AI to think outside the box and explore novel angles.",
    Technical:
        "Use precise, domain-specific terminology. Add structured requirements and measurable success criteria.",
    Professional:
        "Use formal, polished business language. Ensure the tone is authoritative and results-oriented.",
    "Beginner Friendly":
        "Use simple, clear language. Explain any complex concepts. Make the prompt welcoming and easy to understand.",
};

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { prompt, style } = body as { prompt: string; style: string };

        if (!prompt || prompt.trim().length === 0) {
            return NextResponse.json({ error: "Prompt cannot be empty." }, { status: 400 });
        }

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json(
                { error: "OpenAI API key is not configured. Please set OPENAI_API_KEY." },
                { status: 500 }
            );
        }

        // Instantiate client inside handler to avoid build-time credential errors
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

        const styleNote = STYLE_INSTRUCTIONS[style] ?? "";

        const systemMessage = `You are an expert prompt engineer with deep knowledge of how to craft optimal prompts for large language models like GPT-4, Claude, and Gemini.

Your task is to rewrite the user's prompt to be clearer, more structured, and significantly more effective for AI models.

Rules:
1. Preserve the user's original intent completely — never change what they're asking for.
2. Improve clarity, specificity, and logical structure.
3. Add relevant context, constraints, or output format guidance where helpful.
4. Remove ambiguity and vagueness.
5. Use formatting (bullet points, numbered lists, sections) when it improves readability.
6. Style instruction: ${styleNote || "Balanced — professional but approachable."}

Return ONLY the improved prompt. No preamble, no explanation, no quotation marks around it.`;

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: systemMessage },
                { role: "user", content: prompt.trim() },
            ],
            temperature: 0.7,
            max_tokens: 1024,
        });

        const improved = completion.choices[0]?.message?.content?.trim() ?? "";

        if (!improved) {
            return NextResponse.json({ error: "No response from AI. Please try again." }, { status: 500 });
        }

        return NextResponse.json({ improved });
    } catch (err: unknown) {
        console.error("[/api/improve] Error:", err);

        if (err instanceof OpenAI.APIError) {
            if (err.status === 401) {
                return NextResponse.json({ error: "Invalid API key. Please check your OPENAI_API_KEY." }, { status: 401 });
            }
            if (err.status === 429) {
                return NextResponse.json({ error: "Rate limit reached. Please wait a moment and try again." }, { status: 429 });
            }
            return NextResponse.json({ error: `OpenAI error: ${err.message}` }, { status: err.status ?? 500 });
        }

        return NextResponse.json({ error: "An unexpected error occurred. Please try again." }, { status: 500 });
    }
}
