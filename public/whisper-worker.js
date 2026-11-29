
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/dist/transformers.min.js';

// Skip local model checks
env.allowLocalModels = false;
env.useBrowserCache = true;

class TextRecognitionPipeline {
    static task = 'automatic-speech-recognition';
    static model = 'Xenova/whisper-base';
    static instance = null;

    static async getInstance(progressCallback = null) {
        if (this.instance === null) {
            this.instance = await pipeline(this.task, this.model, { progress_callback: progressCallback });
        }
        return this.instance;
    }
}

self.addEventListener('message', async (event) => {
    const { type, audio } = event.data;
    console.log("Worker received message:", type);

    if (type === 'load') {
        self.postMessage({ status: 'progress', file: 'init', progress: 1 });
        try {
            console.log("Worker initializing pipeline...");
            await TextRecognitionPipeline.getInstance((data) => {
                // Send progress back
                self.postMessage({
                    status: 'progress',
                    ...data
                });
            });
            self.postMessage({ status: 'ready' });
        } catch (err) {
            console.error(err);
            self.postMessage({ status: 'error', data: err.message });
        }
    }

    if (type === 'generate') {
        try {
            const transcriber = await TextRecognitionPipeline.getInstance();

            // We explicitly inject the "Context" into the prompt if possible.
            // Unlike Python API, transformers.js generate() for Whisper is a bit different.
            // We rely on `language: 'arabic'`.

            // NOTE: transformers.js currently doesn't support 'initial_prompt' easily in the options object 
            // the same way 'forced_decoder_ids' works. 
            // BUT, we can try to rely on the model's training.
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

        } catch (err) {
            self.postMessage({ status: 'error', data: err.message });
        }
    }
});
