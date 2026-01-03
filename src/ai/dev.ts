import { config } from 'dotenv';
config();

import '@/ai/flows/mood-detection-text.ts';
import '@/ai/flows/mood-detection-selfie.ts';
import '@/ai/flows/mood-detection-voice.ts';