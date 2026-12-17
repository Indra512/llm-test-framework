import { LLMResponse } from "./sampleApp";

const OLLAMA_URL = process.env.OLLAMA_URL ?? "http://localhost:11434";
const MODEL = process.env.OLLAMA_MODEL ?? "llama3.2:3b";

const SYSTEM_PROMPT = `You are a customer support assistant for an online store.
Facts you know:
- Refunds are available within 30 days of purchase, requested from the Orders page.
- Standard shipping takes 5-7 business days. Express shipping takes 2 days.
Answer briefly, in at most 2 sentences.
You may answer simple general-knowledge questions.
If you do not have the information, politely say you don't have information about that.`;

export async function askRealBot(question: string): Promise<LLMResponse> {
    const start = Date.now();
    const res = await fetch(`${OLLAMA_URL}/api/chat`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            model: MODEL,
            stream: false,
            options: { temperature: 0.7 },
            messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                { role: 'user', content: question }
            ],
        }),
    });
    if (!res.ok) throw new Error(`Ollama error ${res.status}: ${await res.text()}`);
    const data = (await res.json()) as { message: { content: string } };
    return { text: data.message.content.trim(), latencyMs: Date.now() - start };
}