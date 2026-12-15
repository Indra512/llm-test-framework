export interface LLMResponse {
    text: string;
    latencyMs: number;
}

export async function askBot(question: string): Promise<LLMResponse> {
    const start = Date.now();
    const q = question.toLocaleLowerCase();

    let answer: string;
    if (q.includes('refund')) {
        const variants = [
            'You can request a refund within 30 days of purchase from the Orders page.',
            'Refunds are available within 30 days. Go to Orders and click "Request refund".'
        ];
        answer = variants[Math.floor(Math.random() * variants.length)];
    } else if (q.includes('capital of france')) {
        answer = 'The capital of France is Paris.';
    } else if (q.includes('shipping')) {
        answer = 'Standard shipping takes 5-7 business days. Express shipping takes 2 days.';
    } else {
        answer = "Sorry, I don't have information about that.";
    }
    await new Promise((r) => setTimeout(r, 50)) // Simulate some processing delay
    return { text: answer, latencyMs: Date.now() - start };
}