'use client';

import { useState, useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import { useSound } from '@/hooks/useSound';
import { useVoiceRecognition } from '@/hooks/useVoiceRecognition';
import { harakatQuestions } from '@/data/questions_harakat';
import { useRouter } from 'next/navigation';

interface Props {
    chapterId: number;
    bossImage?: string;
    onComplete?: (isWin: boolean) => void;
}

export default function VoiceArena({ chapterId, bossImage, onComplete }: Props) {
    const router = useRouter();
    const { gainXP, gainGold } = useGameStore();
    const sound = useSound();

    // Use Web Speech API
    const { isListening, transcript, finalTranscript, startListening, stopListening, isSupported, error } = useVoiceRecognition('ar-SA');

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [feedback, setFeedback] = useState<'idle' | 'correct' | 'incorrect'>('idle');

    // Filter questions
    const questions = harakatQuestions.filter(q => q.chapterId === chapterId);
    const currentQuestion = questions[currentQuestionIndex];

    // Effect: Validate when final transcript changes
    useEffect(() => {
        if (!finalTranscript || isListening) return;
        validateResult(finalTranscript);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [finalTranscript, isListening]);

    const validateResult = (input: string) => {
        if (!currentQuestion) return;

        const cleanInput = normalizeText(input);
        const cleanTarget = normalizeText(currentQuestion.questionAr);

        // Strip harakat for base comparison (Web Speech doesn't output harakat reliably)
        const baseInput = stripHarakat(cleanInput);
        const baseTarget = stripHarakat(cleanTarget);

        // Check if input contains the target words
        if (baseInput.includes(baseTarget) || baseTarget.includes(baseInput)) {
            handleSuccess();
        } else {
            handleFailure();
        }
    };

    const normalizeText = (text: string) => {
        return text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
            .replace(/\s{2,}/g, " ")
            .trim();
    }

    const stripHarakat = (text: string) => {
        return text.replace(/[\u064B-\u065F\u06D6-\u06ED]/g, '')
            .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
            .trim();
    }

    const handleSuccess = () => {
        if (feedback === 'correct') return;
        setFeedback('correct');
        sound.playCorrect();
        setTimeout(() => {
            if (currentQuestionIndex < questions.length - 1) {
                setCurrentQuestionIndex(prev => prev + 1);
                setFeedback('idle');
            } else {
                handleComplete();
            }
        }, 1500);
    };

    const handleFailure = () => {
        if (feedback === 'incorrect') return;
        setFeedback('incorrect');
        setTimeout(() => {
            setFeedback('idle');
        }, 3000);
    };

    const handleComplete = () => {
        gainXP(500);
        gainGold(300);
        if (onComplete) onComplete(true);
        else router.push('/map');
    };

    const toggleRecording = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    }

    if (!currentQuestion) return <div>No questions found.</div>;

    if (!isSupported) {
        return (
            <div className="h-screen bg-black text-white flex flex-col items-center justify-center space-y-4">
                <h2 className="text-2xl font-bold text-red-500">Browser Tidak Mendukung</h2>
                <p className="text-slate-400">Gunakan Chrome/Edge untuk fitur ini.</p>
                <button onClick={() => router.push('/map')} className="px-4 py-2 bg-amber-600 rounded-lg">Kembali</button>
            </div>
        );
    }

    return (
        <div className="h-dvh bg-gradient-to-b from-slate-900 to-black text-white flex flex-col items-center justify-between p-4 pb-safe relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-[url('/patterns/pattern.png')] opacity-10 pointer-events-none"></div>
            {feedback === 'incorrect' && (
                <div className="fixed inset-0 z-[100] bg-red-600/40 animate-pulse pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-bold text-4xl drop-shadow-md">
                        KURANG TEPAT!
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="w-full max-w-xl flex justify-between items-center p-4 z-10">
                <div className="bg-slate-800/80 px-4 py-2 rounded-full border border-slate-600">
                    <span className="text-amber-400 font-bold">Soal {currentQuestionIndex + 1}/{questions.length}</span>
                </div>
                <button onClick={() => router.push('/map')} className="text-sm text-slate-400 hover:text-white">Keluar</button>
            </div>

            {/* Boss Image */}
            {bossImage && (
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0 opacity-50 animate-pulse">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={bossImage} alt="Boss" className="w-96 h-96 object-contain drop-shadow-[0_0_50px_rgba(255,0,0,0.5)]" />
                </div>
            )}

            {/* Main Card */}
            <div className="relative z-10 flex flex-col items-center w-full max-w-2xl space-y-8">
                <div className={`bg-slate-800/80 backdrop-blur-md border p-8 rounded-3xl w-full text-center shadow-2xl relative transition-colors duration-300 ${feedback === 'incorrect' ? 'border-red-500 bg-red-900/20' : 'border-slate-600'}`}>
                    {feedback === 'correct' && (
                        <div className="absolute inset-0 bg-green-500/20 rounded-3xl animate-pulse border-2 border-green-500"></div>
                    )}

                    <div className="mb-6">
                        <h2 className="text-xl md:text-2xl text-amber-300 font-bold tracking-wide leading-relaxed animate-pulse">
                            Bacalah dengan Benar!
                        </h2>
                    </div>

                    <div className="bg-black/60 rounded-2xl p-6 border border-slate-700/50 mb-6 relative overflow-hidden">
                        <div className="absolute inset-0 bg-amber-500/5 rounded-2xl"></div>
                        <p className="relative text-5xl md:text-7xl font-arabic leading-relaxed text-white drop-shadow-xl py-4" dir="rtl">
                            {currentQuestion.questionAr.replace(/[\u064B-\u065F\u06D6-\u06ED]/g, '')}
                        </p>
                    </div>

                    <div className="min-h-[3rem] text-slate-300 text-lg font-medium">
                        {isListening ? (
                            <span className="animate-pulse text-amber-400">🔴 Mendengarkan... (Klik Stop jika selesai)</span>
                        ) : feedback === 'correct' ? (
                            <span className="text-green-400 font-bold text-2xl">Maa Shaa Allah! Benar!</span>
                        ) : feedback === 'incorrect' ? (
                            <span className="text-red-400 font-bold text-2xl">Kurang tepat! Coba lagi.</span>
                        ) : (
                            <span>Klik tombol Mic untuk mulai</span>
                        )}
                    </div>
                </div>

                {/* Mic Button */}
                <button
                    onClick={toggleRecording}
                    className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 shadow-[0_0_30px_rgba(0,0,0,0.5)] ${isListening
                        ? 'bg-red-500 scale-110 shadow-red-500/50 animate-pulse border-4 border-white'
                        : 'bg-amber-600 hover:bg-amber-500 shadow-amber-500/30'
                        }`}
                >
                    <span className="text-4xl drop-shadow-md">
                        {isListening ? '⏹' : '🎙'}
                    </span>
                </button>

                {/* Debug Transcript */}
                <div className="text-slate-500 text-xs max-w-lg text-center min-h-[1rem]">
                    {transcript || finalTranscript || "..."}
                </div>
            </div>
        </div>
    );
}
