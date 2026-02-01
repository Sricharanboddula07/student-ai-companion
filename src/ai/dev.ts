import { config } from 'dotenv';
config();

import '@/ai/flows/generate-adaptive-quiz.ts';
import '@/ai/flows/adjust-content-difficulty.ts';
import '@/ai/flows/explain-topic.ts';
import '@/ai/flows/summarize-text.ts';
