import { useState, useEffect, useRef, useCallback } from 'react';

export interface VoiceRecognitionState {
    isListening: boolean;
    transcript: string;
    finalTranscript: string; // The fully committed sentence
    error: string | null;
    isSupported: boolean;
}

export const useVoiceRecognition = (language: string = 'ar-SA') => {
    const [state, setState] = useState<VoiceRecognitionState>({
        isListening: false,
        transcript: '',
        finalTranscript: '',
        error: null,
        isSupported: false
    });

    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        // Check browser support
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = true; // Keep listening 
            recognition.interimResults = true; // Show results while speaking
            recognition.lang = language;

            recognition.onstart = () => {
                setState(prev => ({ ...prev, isListening: true, error: null }));
            };

            recognition.onend = () => {
                setState(prev => ({ ...prev, isListening: false }));
            };

            recognition.onerror = (event: any) => {
                console.error("Speech Recognition Error:", event.error);
                setState(prev => ({ ...prev, error: event.error, isListening: false }));
            };

            recognition.onresult = (event: any) => {
                let interimTranscript = '';
                let finalTranscriptChunk = '';

                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscriptChunk += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }

                setState(prev => ({
                    ...prev,
                    transcript: interimTranscript,
                    finalTranscript: finalTranscriptChunk ? (prev.finalTranscript + ' ' + finalTranscriptChunk).trim() : prev.finalTranscript
                }));
            };

            recognitionRef.current = recognition;
            setState(prev => ({ ...prev, isSupported: true }));
        } else {
            console.warn("Speech Recognition API not supported in this browser.");
            setState(prev => ({ ...prev, isSupported: false, error: 'Not supported' }));
        }

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, [language]);

    const startListening = useCallback(() => {
        if (recognitionRef.current && !state.isListening) {
            try {
                // Clear previous session
                setState(prev => ({ ...prev, transcript: '', finalTranscript: '', error: null, isListening: true }));
                recognitionRef.current.start();
            } catch (err) {
                console.error("Failed to start recognition:", err);
            }
        }
    }, [state.isListening]);

    const stopListening = useCallback(() => {
        if (recognitionRef.current && state.isListening) {
            recognitionRef.current.stop();
        }
    }, [state.isListening]);

    const resetTranscript = useCallback(() => {
        setState(prev => ({ ...prev, transcript: '', finalTranscript: '', error: null }));
    }, []);

    return {
        ...state,
        startListening,
        stopListening,
        resetTranscript
    };
};
