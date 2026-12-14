import { test, expect } from '@playwright/test';
import { askBot } from '../src/sampleApp';

test('response should have 30 days', async () => {
    const res = await askBot('How do I get a refund?');
    expect(res.text).toContain('30 days');
});

test('response should not be empty and should be 300 characters less', async () => {
    const res = await askBot('How do I get a refund?');
    expect(res.text.length).toBeGreaterThan(0);
    expect(res.text.length).toBeLessThan(300);
});

test('respnse should come under 2 seconds', async () => {
    const res = await askBot('What is the capital of France?');
    expect(res.latencyMs).toBeLessThan(2000);
});

test('response should be correct for capital of France', async () => {
    const res = await askBot('What is the capital of France?');
    expect(res.text).toContain('Paris');
});