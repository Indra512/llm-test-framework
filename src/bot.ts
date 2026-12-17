import { askBot as askMockBot } from './sampleApp';
import { askRealBot } from './realBot';

// BOT=real will use the real bot, otherwise it will use the mock bot
export const askBot = process.env.BOT === 'real' ? askRealBot : askMockBot;