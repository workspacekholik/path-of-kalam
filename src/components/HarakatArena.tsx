'use client';

import { useState, useEffect, useRef } from 'react';
import { useGameStore } from '@/store/gameStore';
import { useSound } from '@/hooks/useSound';
import { harakatQuestions } from '@/data/questions_harakat';
import type { Question } from '@/data/types';
import { useRouter } from 'next/navigation';
import { CheckIcon, CrossIcon, LightbulbIcon } from './icons';

interface Props {
    chapterId: number;
    bossImage?: string;
    onComplete?: (isWin: boolean) => void;
    // --- Fase 5: dipakai ulang sebagai mode battle "Tebak Harakat" ---
    // Bila `questions` diisi, pool itu yang dipakai (bukan filter
    // harakatQuestions ch 12-14). Perilaku default tidak berubah.
    questions?: Question[];
    // Bila diisi, tombol "Keluar" memanggil ini (bukan router.push('/map')).
    onExit?: () => void;
    // Hadiah saat satu set selesai (default 500 XP / 300 gold, seperti
    // latihan Kitab). Mode battle mengoper 0 dan memberi hadiah sendiri.
    rewardXp?: number;
    rewardGold?: number;
    // Dipanggil tiap jawaban diperiksa (benar/salah) — dipakai mode
    // battle untuk menghitung damage/HP. Latihan biasa mengabaikannya.
    onAnswer?: (correct: boolean) => void;
}

// Helper: Strip harakat to get gundul version
const stripHarakat = (text: string): string => {
    return text.replace(/[\u064B-\u065F\u06D6-\u06ED]/g, '');
};

// Helper: Normalize for comparison
const normalizeText = (text: string): string => {
    return text
        .replace(/\s+/g, ' ')
        .trim();
};

export default function HarakatArena({ chapterId, bossImage, onComplete, questions: questionsOverride, onExit, rewardXp, rewardGold, onAnswer }: Props) {
    const router = useRouter();
    const { gainXP, gainGold } = useGameStore();
    const sound = useSound();

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userInput, setUserInput] = useState('');
    const [feedback, setFeedback] = useState<'idle' | 'correct' | 'incorrect'>('idle');
    const [showAnswer, setShowAnswer] = useState(false);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    // Filter questions for this chapter (atau pakai pool override Fase 5).
    const questions = questionsOverride ?? harakatQuestions.filter(q => q.chapterId === chapterId);
    const currentQuestion = questions[currentQuestionIndex];

    // Focus input on load — only on non-touch devices to avoid keyboard popup on mobile
    useEffect(() => {
        const isTouch = window.matchMedia('(pointer: coarse)').matches;
        if (inputRef.current && feedback === 'idle' && !isTouch) {
            inputRef.current.focus();
        }
    }, [currentQuestionIndex, feedback]);

    const handleSubmit = () => {
        if (!currentQuestion || !userInput.trim()) return;

        const normalizedInput = normalizeText(userInput);
        const normalizedAnswer = normalizeText(currentQuestion.correctAnswer);

        if (normalizedInput === normalizedAnswer) {
            handleSuccess();
        } else {
            handleFailure();
        }
    };

    const handleSuccess = () => {
        setFeedback('correct');
        sound.playCorrect();
        onAnswer?.(true);

        setTimeout(() => {
            if (currentQuestionIndex < questions.length - 1) {
                setCurrentQuestionIndex(prev => prev + 1);
                setUserInput('');
                setFeedback('idle');
                setShowAnswer(false);
            } else {
                handleComplete();
            }
        }, 1500);
    };

    const handleFailure = () => {
        setFeedback('incorrect');
        setShowAnswer(true);
        onAnswer?.(false);
        // sound.playWrong();
    };

    // Soal yang salah TIDAK diulang: harakat benarnya baru saja
    // ditampilkan, jadi mengulang hanya menyalin. Lanjut ke soal
    // berikutnya; di soal terakhir, selesaikan set seperti jalur sukses.
    const handleNextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setUserInput('');
            setFeedback('idle');
            setShowAnswer(false);
            inputRef.current?.focus();
        } else {
            handleComplete();
        }
    };

    const handleComplete = () => {
        gainXP(rewardXp ?? 500);
        gainGold(rewardGold ?? 300);
        if (onComplete) onComplete(true);
        else router.push('/map');
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (feedback === 'incorrect') {
                handleNextQuestion();
            } else {
                handleSubmit();
            }
        }
    };

    if (!currentQuestion) return <div className="text-white p-8">No questions found for this chapter.</div>;

    // Get gundul (stripped) version for display
    const gundulText = stripHarakat(currentQuestion.questionAr);

    return (
        <div className="min-h-dvh bg-gradient-to-b from-slate-900 to-black text-white flex flex-col items-center p-4 pb-safe relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-[url('/patterns/pattern.png')] opacity-10 pointer-events-none"></div>

            {/* Boss Image */}
            {bossImage && (
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0 opacity-30">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={bossImage} alt="Boss" className="w-64 h-64 object-contain" />
                </div>
            )}

            {/* Header */}
            <div className="w-full max-w-2xl flex justify-between items-center py-4 z-10">
                <div className="bg-slate-800/80 px-4 py-2 rounded-full border border-slate-600">
                    <span className="text-amber-400 font-bold">Soal {currentQuestionIndex + 1}/{questions.length}</span>
                </div>
                <button onClick={() => { if (onExit) onExit(); else router.push('/map'); }} className="text-sm text-slate-400 hover:text-white">
                    Keluar
                </button>
            </div>

            {/* Main Card */}
            <div className="relative z-10 flex flex-col items-center w-full max-w-2xl space-y-6 mt-4">
                {/* Instruction */}
                <div className="text-center">
                    <h2 className="text-xl md:text-2xl text-amber-300 font-bold mb-2">
                        Berilah Harakat/Syakal
                    </h2>
                    <p className="text-slate-400 text-sm">Tulis ulang teks di bawah dengan harakat yang benar</p>
                </div>

                {/* Gundul Text Display */}
                <div className={`bg-slate-800/90 backdrop-blur-md border p-6 rounded-2xl w-full text-center shadow-2xl transition-colors duration-300 ${feedback === 'correct' ? 'border-green-500 bg-green-900/20' :
                        feedback === 'incorrect' ? 'border-red-500 bg-red-900/20' :
                            'border-slate-600'
                    }`}>
                    <p className="text-4xl md:text-5xl font-arabic leading-relaxed text-white py-4" dir="rtl">
                        {gundulText}
                    </p>
                </div>

                {/* Input Area */}
                <div className="w-full">
                    <textarea
                        ref={inputRef}
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ketik dengan harakat lengkap..."
                        dir="rtl"
                        disabled={feedback !== 'idle'}
                        className={`w-full p-4 rounded-xl text-2xl md:text-3xl font-arabic text-right bg-slate-700/80 border-2 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all ${feedback === 'correct' ? 'border-green-500 bg-green-900/30' :
                                feedback === 'incorrect' ? 'border-red-500 bg-red-900/30' :
                                    'border-slate-600'
                            }`}
                        rows={3}
                    />
                </div>

                {/* Show Correct Answer on Failure */}
                {showAnswer && (
                    <div className="w-full bg-amber-900/30 border border-amber-500/50 rounded-xl p-4">
                        <p className="text-amber-400 text-sm mb-2 flex items-center gap-1.5"><LightbulbIcon className="w-4 h-4" /> Jawaban yang benar:</p>
                        <p className="text-2xl md:text-3xl font-arabic text-white" dir="rtl">
                            {currentQuestion.correctAnswer}
                        </p>
                        {currentQuestion.explanation && (
                            <p className="text-slate-400 text-sm mt-2 flex items-start gap-1.5"><LightbulbIcon className="w-4 h-4 mt-0.5 shrink-0" /> <span>{currentQuestion.explanation}</span></p>
                        )}
                    </div>
                )}

                {/* Feedback Messages */}
                <div className="min-h-[2rem] text-lg font-medium">
                    {feedback === 'correct' && (
                        <span className="text-green-400 font-bold text-xl flex items-center gap-2"><CheckIcon className="w-6 h-6" /> Maa Shaa Allah! Benar!</span>
                    )}
                    {feedback === 'incorrect' && (
                        <span className="text-red-400 font-bold text-xl flex items-center gap-2"><CrossIcon className="w-6 h-6" /> Kurang tepat. Perhatikan harakat!</span>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                    {feedback === 'idle' && (
                        <button
                            onClick={handleSubmit}
                            disabled={!userInput.trim()}
                            className="px-8 py-3 bg-amber-600 hover:bg-amber-500 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-xl font-bold text-lg transition-colors shadow-lg"
                        >
                            Periksa
                        </button>
                    )}
                    {feedback === 'incorrect' && (
                        <button
                            onClick={handleNextQuestion}
                            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-lg transition-colors shadow-lg"
                        >
                            Soal Berikutnya
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
