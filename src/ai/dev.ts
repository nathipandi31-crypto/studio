import { config } from 'dotenv';
config();

import '@/ai/flows/generate-plain-language-alerts.ts';
import '@/ai/flows/refine-alerts-based-on-feedback.ts';