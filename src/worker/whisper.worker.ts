
import { pipeline, env } from '@xenova/transformers';

// Skip local model checks
env.allowLocalModels = false;
env.useBrowserCache = true;

class TextRecognitionPipeline {
    static task = 'automatic-speech-recognition';
    static model = 'Xenova/whisper-base';
    static instance: any = null;

    static async getInstance(progressCallback: any = null) {
        if (this.instance === null) {
            this.instance = await pipeline(this.task as any, this.model, { progress_callback: progressCallback });
        }
        return this.instance;
    }
}

// Prompt Engineering Context (The "Secret Sauce")
// We try to pass this as context if supported, or just use it to understand intent.
// Note: transformers.js generate() options are limited compared to Python API.
// We primarily stick to language forcing.
const ARABIC_CONTEXT = "ar-SA, alfatihah. بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. اقْرَأْ النَّصَّ بِالتَّشْكِيلِ الكَامِلِ DAN HARAKAT LENGKAP.";

self.addEventListener('message', async (event: any) => {
    const { type, audio } = event.data;
    console.log("Worker received message:", type); // DEBUG

    if (type === 'load') {
        self.postMessage({ status: 'progress', file: 'init', progress: 1 }); // DEBUG: Ack load
        try {
            console.log("Worker initializing pipeline..."); // DEBUG
            await TextRecognitionPipeline.getInstance((data: any) => {
                // Send progress back
                self.postMessage({
                    status: 'progress',
                    ...data
                });
            });
            self.postMessage({ status: 'ready' });
        } catch (err: any) {
            self.postMessage({ status: 'error', data: err.message });
        }
    }

    if (type === 'generate') {
        try {
            const transcriber = await TextRecognitionPipeline.getInstance();

            // Run generation
            // We force Arabic language.
            // return_timestamps: true gives chunks.
            const output = await transcriber(audio, {
                language: 'arabic',
                task: 'transcribe',
                chunk_length_s: 30,
                stride_length_s: 5,
            });

            self.postMessage({
                status: 'complete',
                output: output
            });

        } catch (err: any) {
            self.postMessage({ status: 'error', data: err.message });
        }
    }
});
