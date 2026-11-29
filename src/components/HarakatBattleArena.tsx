'use client';

import { useState, useEffect, useRef } from 'react';
import { useGameStore } from '@/store/gameStore';
import { useSound } from '@/hooks/useSound';
import { harakatQuestions } from '@/data/questions_harakat';
import { useRouter } from 'next/navigation';
import { SwordIcon } from './icons';

interface Props {
    chapterId: number;
    enemyName: string;
    onComplete?: (isWin: boolean) => void;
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

export default function HarakatBattleArena({ chapterId, enemyName, onComplete }: Props) {
    const router = useRouter();
    const { gainXP, gainGold, setHp, playerStats, completeBattle } = useGameStore();
    const sound = useSound();

    // Battle Stats — start from current player HP (not reset to 100)
    const [playerHP, setPlayerHPState] = useState(playerStats.hp);
    const [bossHP, setBossHP] = useState(100);
    const playerMaxHP = playerStats.maxHp;

    // Track correct answers for XP calculation
    const [correctCount, setCorrectCount] = useState(0);

    // Question State
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userInput, setUserInput] = useState('');
    const [feedback, setFeedback] = useState<'idle' | 'correct' | 'incorrect'>('idle');
    const [showAnswer, setShowAnswer] = useState(false);
    const [shakeScreen, setShakeScreen] = useState(false);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    // Filter questions for this chapter
    const questions = harakatQuestions.filter(q => q.chapterId === chapterId);
    const currentQuestion = questions[currentQuestionIndex];

    // Focus input on load — only on non-touch devices to avoid unwanted keyboard popup on mobile
    useEffect(() => {
        const isTouch = window.matchMedia('(pointer: coarse)').matches;
        if (inputRef.current && feedback === 'idle' && !isTouch) {
            inputRef.current.focus();
        }
    }, [currentQuestionIndex, feedback]);

    const handleSubmit = () => {
        if (!currentQuestion || !userInput.trim() || feedback !== 'idle') return;

        const normalizedInput = normalizeText(userInput);
        const normalizedAnswer = normalizeText(currentQuestion.correctAnswer);

        if (normalizedInput === normalizedAnswer) {
            handleHitBoss();
        } else {
            handlePlayerHit();
        }
    };

    const handleHitBoss = () => {
        setFeedback('correct');
        sound.playCorrect();
        setCorrectCount(prev => prev + 1);

        // Damage Calculation: 25 per hit → 4 correct answers to win
        const damage = 25;
        const newBossHP = Math.max(0, bossHP - damage);
        setBossHP(newBossHP);

        setTimeout(() => {
            if (newBossHP <= 0) {
                handleVictory();
            } else {
                nextTurn();
            }
        }, 1500);
    };

    const handlePlayerHit = () => {
        setFeedback('incorrect');
        setShakeScreen(true);

        // Damage Calculation: 20 per miss → 5 misses to die
        const damage = 20;
        const newPlayerHP = Math.max(0, playerHP - damage);
        setPlayerHPState(newPlayerHP);

        setTimeout(() => setShakeScreen(false), 500);

        if (newPlayerHP <= 0) {
            setTimeout(() => handleDefeat(), 1500);
        } else {
            setShowAnswer(true);
        }
    };

    const nextTurn = () => {
        setFeedback('idle');
        setUserInput('');
        setShowAnswer(false);
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            // Loop questions if boss not dead yet
            setCurrentQuestionIndex(0);
        }
    };

    const handleVictory = () => {
        // Sync HP to global store so damage persists on map
        setHp(playerHP);
        // XP based on correct answers (20 XP each, minimum 100)
        const xpReward = Math.max(100, correctCount * 20);
        gainXP(xpReward);
        gainGold(200);
        // Record the final boss win (chapter 15 = Guardian of Echoes)
        // so the boss gate and map checkmark see it.
        if (chapterId === 15) completeBattle('boss_awamil');
        if (onComplete) onComplete(true);
        else router.push('/map');
    };

    const handleDefeat = () => {
        // Sync HP=0 to global store
        setHp(0);
        if (onComplete) onComplete(false);
        else router.push('/map');
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (feedback === 'incorrect') {
                nextTurn();
            } else {
                handleSubmit();
            }
        }
    };

    if (!currentQuestion) return <div className="text-white p-8">No questions found.</div>;

    const gundulText = stripHarakat(currentQuestion.questionAr);

    return (
        <div className={`h-dvh bg-slate-900 text-white flex flex-col items-center justify-between pb-safe relative overflow-hidden font-sans ${shakeScreen ? 'animate-shake' : ''}`}>

            {/* Top Bar: Boss HP */}
            <div className="w-full max-w-4xl flex items-center justify-between z-10 p-4"
                style={{ paddingTop: 'max(1rem, var(--safe-top))' }}>
                <div className="flex flex-col w-1/2">
                    <span className="text-red-500 font-bold text-lg uppercase mb-1 truncate">{enemyName || 'BOSS'}</span>
                    <div className="w-full bg-slate-700 h-4 rounded-full overflow-hidden border border-slate-600">
                        <div
                            className="bg-gradient-to-r from-red-600 to-red-400 h-full transition-all duration-500"
                            style={{ width: `${bossHP}%` }}
                        ></div>
                    </div>
                </div>
                <div className="text-5xl sm:text-6xl animate-pulse">👹</div>
            </div>

            {/* Middle: Question & Input */}
            <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl space-y-4 z-10 px-4">
                {/* Instruction */}
                <div className="text-center">
                    <h2 className="text-lg sm:text-xl text-amber-300 font-bold">Kalahkan Boss dengan Harakat yang Benar!</h2>
                </div>

                {/* Gundul Text Display */}
                <div className={`bg-slate-800/90 backdrop-blur-md border p-4 sm:p-6 rounded-2xl w-full text-center shadow-2xl transition-colors duration-300 ${
                    feedback === 'correct' ? 'border-green-500 bg-green-900/20' :
                    feedback === 'incorrect' ? 'border-red-500 bg-red-900/20' :
                    'border-slate-600'
                }`}>
                    <p className="text-3xl sm:text-4xl md:text-5xl font-arabic leading-relaxed text-white py-3" dir="rtl">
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
                        placeholder="اكتب مع الحركات الكاملة..."
                        dir="rtl"
                        disabled={feedback !== 'idle'}
                        className={`w-full p-3 sm:p-4 rounded-xl text-xl sm:text-2xl font-arabic text-right bg-slate-700/80 border-2 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all resize-none ${
                            feedback === 'correct' ? 'border-green-500 bg-green-900/30' :
                            feedback === 'incorrect' ? 'border-red-500 bg-red-900/30' :
                            'border-slate-600'
                        }`}
                        rows={2}
                    />
                </div>

                {/* Feedback / Answer */}
                <div className="min-h-[4rem] flex flex-col items-center justify-center w-full">
                    {feedback === 'correct' && (
                        <div className="text-green-400 font-bold text-xl sm:text-2xl animate-bounce">
                            CRITICAL HIT! -25 HP
                        </div>
                    )}
                    {feedback === 'incorrect' && (
                        <div className="text-center w-full">
                            <div className="text-red-400 font-bold text-xl sm:text-2xl mb-2">MISSED! -20 HP 💥</div>
                            {showAnswer && (
                                <div className="bg-amber-900/40 border border-amber-500/50 rounded-xl p-3 mt-1">
                                    <p className="text-amber-300 text-xs mb-1">Jawaban benar:</p>
                                    <div className="text-amber-200 text-xl sm:text-2xl font-arabic" dir="rtl">
                                        {currentQuestion.correctAnswer}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Action Buttons */}
                {feedback === 'incorrect' && (
                    <button onClick={nextTurn} className="px-6 py-3 bg-slate-600 hover:bg-slate-500 active:scale-95 rounded-xl text-white font-bold transition-all">
                        Lanjut ›
                    </button>
                )}
                {feedback === 'idle' && (
                    <button
                        onClick={handleSubmit}
                        disabled={!userInput.trim()}
                        className="px-8 py-3 bg-red-600 hover:bg-red-500 active:scale-95 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-full font-bold text-xl shadow-lg shadow-red-900/50 hover:scale-105 transition-all"
                    >
                        <span className="flex items-center gap-2">SERANG! <SwordIcon className="w-5 h-5" /></span>
                    </button>
                )}
            </div>

            {/* Bottom Bar: Player HP */}
            <div className="w-full max-w-4xl flex items-center justify-between z-10 p-4">
                <div className="text-5xl sm:text-6xl">🛡️</div>
                <div className="flex flex-col w-1/2 text-right">
                    <div className="flex justify-between text-sm font-bold text-blue-400 mb-1">
                        <span className="uppercase">YOU</span>
                        <span>{playerHP}/{playerMaxHP}</span>
                    </div>
                    <div className="w-full bg-slate-700 h-4 rounded-full overflow-hidden border border-slate-600">
                        <div
                            className="bg-gradient-to-l from-blue-500 to-cyan-400 h-full transition-all duration-500"
                            style={{ width: `${(playerHP / playerMaxHP) * 100}%`, marginLeft: 'auto' }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
