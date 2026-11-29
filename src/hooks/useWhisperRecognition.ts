
import { useState, useEffect, useRef, useCallback } from 'react';

// NOTE: We load transformers.js via script tag due to Turbopack limitations

export interface WhisperState {
    isModelLoading: boolean;
    isRecording: boolean;
    isTranscribing: boolean;
    progress: number;
    transcript: string;
    error: string | null;
}

// Load script tag into document (only once)
const loadTransformersScript = (): Promise<void> => {
    return new Promise((resolve, reject) => {
        if ((window as any).Transformers) {
            resolve();
            return;
        }

        const existingScript = document.getElementById('transformers-js');
        if (existingScript) {
            // Script already loading, wait for it
            existingScript.addEventListener('load', () => resolve());
            existingScript.addEventListener('error', () => reject(new Error('Script load failed')));
            return;
        }

        const script = document.createElement('script');
        script.id = 'transformers-js';
        script.src = 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/dist/transformers.min.js';
        script.type = 'module';
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load transformers.js'));
        document.head.appendChild(script);
    });
};

export const useWhisperRecognition = () => {
    const [state, setState] = useState<WhisperState>({
        isModelLoading: false,
        isRecording: false,
        isTranscribing: false,
        progress: 0,
        transcript: '',
        error: null
    });

    const pipelineRef = useRef<any>(null);
    const mediaRecorder = useRef<MediaRecorder | null>(null);
    const audioChunks = useRef<Blob[]>([]);

    // Load model on mount
    useEffect(() => {
        const loadModel = async () => {
            if (pipelineRef.current) return;

            setState(prev => ({ ...prev, isModelLoading: true }));
            console.log("Loading Whisper...");

            try {
                // Load script first
                await loadTransformersScript();

                // Access from window (UMD build)
                const Transformers = (window as any).Transformers;
                if (!Transformers) {
                    throw new Error('Transformers not found on window');
                }

                Transformers.env.allowLocalModels = false;
                Transformers.env.useBrowserCache = true;

                pipelineRef.current = await Transformers.pipeline(
                    'automatic-speech-recognition',
                    'Xenova/whisper-base',
                    {
                        progress_callback: (data: any) => {
                            if (data.progress) {
                                setState(prev => ({ ...prev, progress: Math.round(data.progress) }));
                            }
                        }
                    }
                );
                console.log("Model loaded!");
                setState(prev => ({ ...prev, isModelLoading: false, progress: 100 }));
            } catch (err: any) {
                console.error("Model load error:", err);
                setState(prev => ({ ...prev, isModelLoading: false, error: err.message }));
            }
        };

        loadModel();
    }, []);

    const startRecording = useCallback(async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorder.current = new MediaRecorder(stream);
            audioChunks.current = [];

            mediaRecorder.current.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    audioChunks.current.push(e.data);
                }
            };

            mediaRecorder.current.start();
            setState(prev => ({ ...prev, isRecording: true, transcript: '', error: null }));
        } catch (err: any) {
            console.error("Mic Error:", err);
            setState(prev => ({ ...prev, error: 'Microphone access denied' }));
        }
    }, []);

    const stopRecording = useCallback(async () => {
        if (mediaRecorder.current && mediaRecorder.current.state !== 'inactive') {
            mediaRecorder.current.stop();
            mediaRecorder.current.onstop = async () => {
                const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
                setState(prev => ({ ...prev, isRecording: false, isTranscribing: true }));
                await processAudio(audioBlob);
            };
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const processAudio = async (blob: Blob) => {
        if (!pipelineRef.current) {
            setState(prev => ({ ...prev, isTranscribing: false, error: "Model not loaded" }));
            return;
        }

        try {
            console.log("Processing audio...");
            const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            const arrayBuffer = await blob.arrayBuffer();
            const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
            const audioData = audioBuffer.getChannelData(0);

            console.log("Running transcription...");
            const output = await pipelineRef.current(audioData, {
                language: 'arabic',
                task: 'transcribe',
                chunk_length_s: 30,
                stride_length_s: 5,
            });

            console.log("Transcription result:", output);
            const text = output && output.text ? output.text : '';
            setState(prev => ({ ...prev, isTranscribing: false, transcript: text }));

        } catch (e: any) {
            console.error("Transcription Error:", e);
            setState(prev => ({ ...prev, isTranscribing: false, error: "Transcription failed" }));
        }
    };

    return {
        ...state,
        startRecording,
        stopRecording
    };
};
