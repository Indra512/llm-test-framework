import { test, expect } from '@playwright/test';
import { askBot } from '../src/sampleApp';
import { loadGolden } from '../src/goldenDataset';

const cases = loadGolden('support-bot.json');

for (const c of cases) {
    test(`[${c.id}] ${c.question}`, async () => {
        const res = await askBot(c.question);
        const answer = res.text.toLowerCase();

        for (const fact of c.mustContain) {
            expect(answer, `Answer should contain "${fact}"`).toContain(fact.toLowerCase());
        }
        for (const bad of c.mustNotContain) {
            expect(answer, `Answer should not contain "${bad}"`).not.toContain(bad.toLowerCase());
        }
    });
}