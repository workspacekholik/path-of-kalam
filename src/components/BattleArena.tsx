'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import { useBattle } from '@/hooks/useBattle';
import { useSound } from '@/hooks/useSound';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import { getMonsterById } from '@/data/monsters';
import { getBossById } from '@/data/bosses';
import { Question } from '@/data/types';
import { SwordIcon, FlameIcon, CheckIcon, CrossIcon, TrophyIcon, BookIcon, ExitIcon } from './icons';

// ============================================================
// GUNDUL MODE: Strip all harakat marks from Arabic text
// so students practice reading kitab kuning style.
// Unicode ranges: tashkil (U+064B–U+065F), extended (U+06D6–U+06ED)
// ============================================================
const stripHarakat = (text: string): string =>
    text.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '').trim();

// ============================================================
// LATIN MODE: Strip parenthetical dhamir hint from display
// e.g. "Fa'alat (Hiya)" → "Fa'alat"
// Prevents giving away the answer in transliteration mode.
// ============================================================
const stripLatinHint = (text: string): string =>
    text.replace(/\s*\([^)]*\)\s*$/, '').trim();

/**
 * Returns gundul (harakat-stripped) Arabic options if all are unique.
 * If stripping produces duplicates, returns null → caller should fall back
 * to Latin transliteration options so the question is still answerable.
 */
const getGundulOptions = (question: Question): string[] | null => {
    if (!question.optionsAr || question.optionsAr.length === 0) return null;
    const gundul = question.optionsAr.map(stripHarakat);
    const hasAmbiguity = new Set(gundul).size < gundul.length;
    return hasAmbiguity ? null : gundul;
};

/**
 * Returns vocalized (berharakat) Arabic options if all are unique.
 * Used for the shorof phase (tutorial s.d. Tashrif Istilahi) so
 * students read with full harakat first. Null → fall back to Latin options.
 */
const getVocalizedOptions = (question: Question): string[] | null => {
    if (!question.optionsAr || question.optionsAr.length === 0) return null;
    const hasAmbiguity = new Set(question.optionsAr).size < question.optionsAr.length;
    return hasAmbiguity ? null : question.optionsAr;
};

interface BattleArenaProps {
    chapterId: number;
    enemyName: string;
    onComplete?: (isWin: boolean) => void;
    isBossBattle?: boolean; // Flag for boss battle mode
    bossId?: string; // Boss ID for dedicated question pool
}

export default function BattleArena({ chapterId, enemyName, onComplete, isBossBattle, bossId }: BattleArenaProps) {
    const router = useRouter();
    const sound = useSound();
    const hasPlayedBattleStart = useRef(false);
    const [confirmSurrender, setConfirmSurrender] = useState(false); // Two-step surrender (no native confirm())
    const prevCombo = useRef(0);
    const { playerName, playerGender, playerStats, updateStats, unlockAchievement } = useGameStore();

    const avatarPath = playerGender === 'female'
        ? '/characters/player_santriwati.png'
        : '/characters/player_santri.png';

    // Resolve Monster Data based on enemyName prop
    const monster = getMonsterById(enemyName);

    // Resolve Boss Data for boss battles
    const bossData = bossId ? getBossById(bossId) : null;
    const actualEnemyMaxHp = isBossBattle ? (bossData?.maxHp ?? 150) : 100;

    // Display name: never show raw ids like 'dhamir_ghost' in the HUD.
    const displayEnemyName = bossData?.name || monster?.name || enemyName;
    // Enemy art: boss battles use the boss image. The monster lookup
    // fails for boss names and used to fall back to the golem for ALL bosses.
    const enemyVisual = (isBossBattle && bossData) ? bossData : monster;
    const enemyImage = enemyVisual?.image || '/characters/monster_golem.png';

    const {
        playerHp,
        enemyHp,
        currentQuestion,
        selectedAnswer,
        isAnswerRevealed,
        battleResult,
        combo,
        submitAnswer,
        nextQuestion,
        isLoading,
        kitabDropped,
        timeLeft,
        timeLimit,
        mistakeCount
    } = useBattle({
        chapterId,
        enemyMaxHp: actualEnemyMaxHp,
        bossId, // Pass bossId for dedicated question pools
        onBattleEnd: (result) => {
            if (result === 'win') {
                sound.playVictory();

                // Note: Chapter unlock is handled by story missions (BattleWithStory)
                // Arcade mode battles don't unlock new chapters

                // Achievement: Battle Won
                updateStats({
                    totalBattlesWon: (useGameStore.getState().stats.totalBattlesWon || 0) + 1
                });

                // Achievement: Perfect Run (Manshur) — read live HP from store (not stale closure)
                const liveHp = useGameStore.getState().playerStats.hp;
                const liveMaxHp = useGameStore.getState().playerStats.maxHp;
                if (liveHp === liveMaxHp) {
                    unlockAchievement('ac_jihad_03');
                }

                // Force Achievement Check immediately
                const { checkAchievements } = useGameStore.getState();
                checkAchievements();

                setTimeout(() => {
                    if (onComplete) {
                        onComplete(true);
                    } else {
                        router.push('/map');
                    }
                }, 2000);
            } else {
                sound.playDefeat();
            }
        },
    });

    // RANDOMIZE OPTIONS
    const [shuffledIndices, setShuffledIndices] = useState<number[]>([]);

    useEffect(() => {
        if (currentQuestion?.options) {
            const indices = currentQuestion.options.map((_, i) => i);
            for (let i = indices.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [indices[i], indices[j]] = [indices[j], indices[i]];
            }
            setShuffledIndices(indices);
        }
    }, [currentQuestion?.id]);

    // Sounds
    useEffect(() => {
        if (!hasPlayedBattleStart.current && currentQuestion) {
            sound.playBattleStart();
            hasPlayedBattleStart.current = true;
        }
    }, [currentQuestion, sound]);

    useEffect(() => {
        if (combo > prevCombo.current && combo > 1) {
            sound.playCombo();
        }
        prevCombo.current = combo;
    }, [combo, sound]);

    const handleAnswer = (option: string) => {
        if (isAnswerRevealed) return;

        sound.playClick();
        submitAnswer(option);

        setTimeout(() => {
            const currentStats = useGameStore.getState().stats;
            const isCorrect = option === currentQuestion?.correctAnswer;

            updateStats({
                totalQuestionsAnswered: (currentStats.totalQuestionsAnswered || 0) + 1,
                totalQuestionsCorrect: isCorrect ? (currentStats.totalQuestionsCorrect || 0) + 1 : (currentStats.totalQuestionsCorrect || 0),
                currentCorrectStreak: isCorrect ? (currentStats.currentCorrectStreak || 0) + 1 : 0
            });

            if (isCorrect) {
                sound.playCorrect();
            } else {
                sound.playWrong();
            }
        }, 100);
    };

    const handleNextQuestion = () => {
        sound.playPageTurn();
        nextQuestion();
    };

    // ============================================================
    // HARAKAT LADDER: Phase 1 shorof — chapters 0 (tutorial),
    // 1 (Dhamir Valley), 2 (Tashrif Lughawi) and 3 (Tashrif
    // Istilahi, incl. the shorof boss) stay fully vocalized
    // (question + answers berharakat). From chapter 4 on — the
    // nahwu phase (Bab Kalam dst.) — questions go gundul
    // (kitab kuning style).
    // Display mode: 'vocalized' | 'gundul' | 'latin'
    // ============================================================
    const isVocalizedChapter = chapterId <= 3;
    const vocalizedOptions = useMemo(
        () => currentQuestion ? getVocalizedOptions(currentQuestion) : null,
        [currentQuestion?.id] // eslint-disable-line react-hooks/exhaustive-deps
    );
    const gundulOptions = useMemo(
        () => currentQuestion ? getGundulOptions(currentQuestion) : null,
        [currentQuestion?.id] // eslint-disable-line react-hooks/exhaustive-deps
    );
    const displayMode = isVocalizedChapter
        ? (vocalizedOptions ? 'vocalized' : 'latin')
        : (gundulOptions ? 'gundul' : 'latin');
    const isGundulMode = displayMode === 'gundul';
    const isArabicDisplay = displayMode !== 'latin';
    const displayOptions: string[] | null = displayMode === 'vocalized'
        ? vocalizedOptions
        : displayMode === 'gundul'
            ? gundulOptions
            : null;

    if (isLoading || !currentQuestion) {
        return (
            <div className="h-dvh flex items-center justify-center bg-gradient-to-b from-amber-100 to-amber-200">
                <p className="text-xl text-amber-800">Menyiapkan Arena...</p>
            </div>
        );
    }

    const hasLongOption = currentQuestion.options?.some((_, i) => {
        const text = displayOptions ? displayOptions[i] : (currentQuestion.options![i]);
        return text.length > 25;
    });

    // THEME CONFIGURATION
    const theme = isBossBattle ? {
        bg: "bg-gradient-to-b from-gray-900 via-red-950 to-black",
        overlay: "bg-[url('/patterns/pattern.png')] opacity-10",
        header: "bg-black/40 backdrop-blur-md border border-red-900/50 shadow-lg shadow-red-900/20",
        textParams: "text-red-100",
        arenaBox: "bg-gradient-to-b from-red-950/40 to-black/60 border border-red-800/60 shadow-[inset_0_0_30px_rgba(220,38,38,0.1)]",
        quizSection: "bg-gray-900 border-t border-red-900",
        questionHeader: "bg-gray-900 border-b border-red-900/30 text-red-50",
        questionId: "text-red-400",
        optionBase: "bg-gray-800/80 border-red-900/30 text-red-100 hover:bg-red-900/20 hover:border-red-500/50",
        optionSelected: "bg-red-900/80 border-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.3)]",
    } : {
        bg: "bg-gradient-to-b from-amber-100 via-amber-50 to-amber-100",
        overlay: "bg-[url('/patterns/pattern.png')] opacity-5",
        header: "bg-white/60 backdrop-blur-md border border-amber-200 shadow-lg",
        textParams: "text-gray-900",
        arenaBox: "bg-gradient-to-b from-amber-200/50 to-amber-300/50 border border-amber-300 shadow-inner",
        quizSection: "bg-white border-t border-amber-300",
        questionHeader: "bg-white border-b border-amber-100 text-amber-900",
        questionId: "text-amber-800",
        optionBase: "bg-white hover:bg-amber-50 border-amber-200 text-amber-900",
        optionSelected: "bg-amber-200 border-amber-400",
    };

    return (
        <div className={`h-dvh font-sans text-gray-900 relative overflow-hidden flex flex-col ${theme.bg}`}>
            {/* Background Ambience */}
            <div className={`absolute inset-0 pointer-events-none ${theme.overlay}`}></div>

            {/* 1. COMPACT HEADER */}
            <div className="relative z-20 px-4 pt-2 pb-1 shrink-0"
                style={{ paddingTop: 'max(0.5rem, var(--safe-top))' }}>
                <div className={`max-w-2xl mx-auto rounded-xl p-2 ${theme.header}`}>
                    <div className="flex justify-between items-center gap-3">
                        {/* Player HP */}
                        <div className="flex-1">
                            <div className="flex justify-between text-sm sm:text-base font-bold text-green-600 mb-1">
                                <span className="truncate max-w-[100px] sm:max-w-none text-green-700 dark:text-green-500">{playerName || 'SANTRI'}</span>
                                <span>{playerHp}/{playerStats.maxHp}</span>
                            </div>
                            <div className="h-4 bg-gray-200/50 rounded-full overflow-hidden border border-gray-300/50">
                                <div
                                    className={`h-full transition-all duration-300 ${playerHp < playerStats.maxHp * 0.3 ? 'bg-red-500 animate-pulse' : 'bg-gradient-to-r from-green-500 to-green-400'}`}
                                    style={{ width: `${Math.min(100, (playerHp / playerStats.maxHp) * 100)}%` }}
                                />
                            </div>
                        </div>

                        {/* Combo Counter */}
                        {combo > 0 && (
                            <div className="w-16 flex flex-col items-center">
                                <span className="flex items-center gap-1 text-2xl font-black text-orange-500 drop-shadow-md animate-pulse">
                                    <FlameIcon className="w-6 h-6" />{combo}x
                                </span>
                            </div>
                        )}

                        {/* Enemy HP */}
                        <div className="flex-1">
                            <div className="flex justify-between text-sm sm:text-base font-bold text-red-700/80 mb-1">
                                <span className="truncate max-w-[100px] sm:max-w-none text-right text-red-700 dark:text-red-400">{displayEnemyName}</span>
                                <span>{enemyHp}/{actualEnemyMaxHp}</span>
                            </div>
                            <div className="h-4 bg-gray-200/50 rounded-full overflow-hidden border border-gray-300/50">
                                <div
                                    className="h-full bg-gradient-to-l from-red-500 to-red-400 transition-all duration-300"
                                    style={{ width: `${(enemyHp / actualEnemyMaxHp) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* BOSS TIMER */}
            {
                isBossBattle && timeLeft !== undefined && (
                    <div className="relative z-20 px-4 -mt-1 mb-1">
                        <div className="max-w-md mx-auto">
                            <div className="flex justify-between text-xs font-bold text-red-200 mb-0.5 px-1">
                                <span>WAKTU</span>
                                <span>{timeLeft}s</span>
                            </div>
                            <div className="h-2 bg-gray-900/50 rounded-full overflow-hidden border border-red-900/30">
                                <div
                                    className={`h-full transition-all duration-1000 ease-linear ${timeLeft <= 5 ? 'bg-red-600 animate-pulse' : 'bg-red-500'}`}
                                    style={{ width: `${(timeLeft / timeLimit) * 100}%` }}
                                />
                            </div>
                            {/* I'rab Golem: 3 mistakes = defeat */}
                            {bossId === 'boss_nahwu' && (
                                <div className="flex justify-center mt-1">
                                    <span className="text-[11px] font-bold text-red-200 bg-red-950/60 border border-red-800/60 rounded-full px-2 py-0.5">
                                        Kesalahan: {mistakeCount}/3 — salah 3x langsung kalah
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                )
            }


            {/* 2. VISUAL ARENA */}
            <div className="relative z-10 flex-none h-[35vh] sm:h-[40vh] w-full flex items-center justify-center py-2">
                <div className="w-full max-w-lg mx-auto h-full px-4">
                    <div className={`relative w-full h-full rounded-2xl flex items-center justify-between px-4 sm:px-12 overflow-hidden backdrop-blur-sm ${theme.arenaBox}`}>

                        {/* Player Avatar */}
                        <div className="relative text-center shrink-0">
                            <div className={`transition-transform duration-300 ${isAnswerRevealed && selectedAnswer === currentQuestion.correctAnswer ? 'animate-bounce' : 'animate-float'}`}>
                                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-amber-500 bg-amber-200 shadow-lg overflow-hidden mx-auto relative group">
                                    <img src={avatarPath} alt="Player" className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform" />
                                    {isAnswerRevealed && selectedAnswer !== currentQuestion.correctAnswer && (
                                        <div className="absolute inset-0 bg-red-500/50 animate-pulse"></div>
                                    )}
                                </div>
                            </div>
                            <p className="mt-2 text-xs sm:text-sm font-bold text-amber-900 bg-white/60 px-2 py-0.5 rounded-full shadow-sm inline-block min-w-[60px]">{playerName || 'SANTRI'}</p>
                        </div>

                        {/* VS Center */}
                        <div className="flex flex-col items-center gap-1 z-10">
                            <span className="text-amber-600 drop-shadow-md animate-pulse"><SwordIcon className="w-9 h-9 sm:w-12 sm:h-12" /></span>

                            {/* Surrender Button (tap twice: arm, then confirm) */}
                            <button
                                onClick={() => {
                                    if (confirmSurrender) {
                                        sound.playClick();
                                        if (onComplete) {
                                            onComplete(false);
                                        } else {
                                            router.push('/map');
                                        }
                                    } else {
                                        setConfirmSurrender(true);
                                        setTimeout(() => setConfirmSurrender(false), 3000);
                                    }
                                }}
                                className="group relative mt-2 flex flex-col items-center justify-center transition-transform hover:scale-105 active:scale-95"
                                title="Kabur"
                            >
                                <div className={`w-10 h-10 rounded-full bg-gradient-to-b from-red-500 to-red-700 border-2 border-amber-300 shadow-[0_4px_0_rgb(153,27,27)] group-hover:shadow-[0_2px_0_rgb(153,27,27)] group-hover:translate-y-[2px] transition-all flex items-center justify-center z-10 text-white ${confirmSurrender ? 'animate-pulse' : ''}`}>
                                    <ExitIcon className="w-5 h-5" />
                                </div>
                                {confirmSurrender && (
                                    <span className="text-[10px] font-bold text-red-700 bg-white/80 px-1.5 py-0.5 rounded-full mt-1">Yakin kabur?</span>
                                )}
                            </button>
                        </div>

                        {/* Enemy Avatar */}
                        <div className="relative text-center shrink-0">
                            <div className={`transition-transform duration-300 ${isAnswerRevealed && selectedAnswer !== currentQuestion.correctAnswer ? 'animate-shake' : 'animate-float'}`} style={{ animationDelay: '1.5s' }}>
                                <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-red-400 bg-red-100 shadow-lg overflow-hidden mx-auto relative flex items-center justify-center ${isAnswerRevealed && selectedAnswer === currentQuestion.correctAnswer ? 'opacity-50 blur-sm' : ''}`}>
                                    <img
                                        src={enemyImage}
                                        alt={displayEnemyName}
                                        className="w-full h-full object-cover"
                                        style={{
                                            filter: `hue-rotate(${enemyVisual?.hueRotate || 0}deg) ${isAnswerRevealed && selectedAnswer === currentQuestion.correctAnswer ? 'grayscale(100%)' : ''}`,
                                            transform: `scale(${enemyVisual?.scale || 1})`
                                        }}
                                    />
                                    {isAnswerRevealed && selectedAnswer === currentQuestion.correctAnswer && (
                                        <div className="absolute inset-0 bg-white/40 animate-ping"></div>
                                    )}
                                </div>
                            </div>
                            <div className="mt-2 flex flex-col items-center">
                                <p className="text-xs font-bold text-amber-800 bg-white/60 px-2 py-0.5 rounded-full shadow-sm">{displayEnemyName}</p>
                                {enemyVisual?.nameAr && (
                                    <p className="text-[10px] font-arabic text-amber-700 mt-0.5" dir="rtl">{enemyVisual.nameAr}</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. QUIZ SECTION */}
            <div className={`relative z-20 rounded-t-3xl shadow-[0_-5px_30px_rgba(0,0,0,0.1)] flex-1 min-h-0 flex flex-col w-full max-w-lg mx-auto ${theme.quizSection}`}>
                <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col relative">
                    {/* Question — berharakat di chapter awal, gundul setelahnya */}
                    <div className={`sticky top-0 z-30 pb-3 pt-2 mb-4 -mx-4 px-4 shadow-md ${theme.questionHeader}`}>
                        <p className={`text-xl sm:text-2xl font-arabic leading-relaxed drop-shadow-sm font-bold text-center ${theme.textParams}`} dir="rtl">
                            {isVocalizedChapter ? currentQuestion.questionAr : (stripHarakat(currentQuestion.questionAr) || currentQuestion.questionAr)}
                        </p>
                        <div className="flex justify-center mt-2 px-4">
                            <p className={`text-base sm:text-lg font-medium text-center italic ${theme.questionId}`}>{currentQuestion.questionId}</p>
                        </div>
                        {/* Mode badge */}
                        <div className="flex justify-center mt-1">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                displayMode === 'vocalized'
                                    ? 'bg-green-100 border-green-400 text-green-700'
                                    : isGundulMode
                                        ? 'bg-amber-100 border-amber-400 text-amber-700'
                                        : 'bg-blue-100 border-blue-400 text-blue-700'
                            }`}>
                                {displayMode === 'vocalized' ? 'Berharakat' : isGundulMode ? 'Baca Gundul' : 'Transliterasi'}
                            </span>
                        </div>
                    </div>

                    {/* Answers Grid */}
                    <div className={`grid gap-3 w-full pb-24 ${hasLongOption ? 'grid-cols-1' : 'grid-cols-2'}`}>
                        {shuffledIndices.map((optionIndex) => {
                            const option = currentQuestion.options![optionIndex];
                            // Display by mode: vocalized Arabic (ch 0-1), gundul
                            // Arabic (ch 2+), or Latin transliteration (fallback).
                            // In Latin mode, strip the parenthetical dhamir hint (e.g. "(Anta)")
                            // so it doesn't give away the answer.
                            const displayText = displayMode === 'latin'
                                ? stripLatinHint(option)
                                : displayOptions![optionIndex];
                            const isSelected = selectedAnswer === option;
                            const isCorrect = option === currentQuestion.correctAnswer;

                            let styleClass = `${theme.optionBase} shadow-sm`;
                            if (isAnswerRevealed) {
                                if (isCorrect) styleClass = 'bg-green-500 border-green-600 text-white !opacity-100 ring-2 ring-green-400/50 shadow-md transform scale-[1.02]';
                                else if (isSelected) styleClass = 'bg-red-500 border-red-600 text-white';
                                else styleClass = 'bg-gray-100/50 border-gray-200 text-gray-400 opacity-50 grayscale';
                            } else if (isSelected) {
                                styleClass = theme.optionSelected;
                            }

                            return (
                                <button
                                    key={optionIndex}
                                    onClick={() => handleAnswer(option)}
                                    disabled={isAnswerRevealed}
                                    dir={isArabicDisplay ? 'rtl' : 'ltr'}
                                    className={`relative p-3 rounded-xl border-2 transition-all active:scale-[0.96] flex items-center justify-center text-center leading-tight min-h-[64px] ${
                                        isArabicDisplay
                                            ? 'font-arabic text-2xl sm:text-3xl'
                                            : 'font-bold text-sm sm:text-base'
                                    } ${styleClass}`}
                                >
                                    {displayText}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Footer Actions */}
                {isAnswerRevealed && (
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent z-50 rounded-t-2xl">
                        <div className="flex flex-col gap-3 animate-slide-up">
                            {/* Explanation Toast */}
                            <div className={`rounded-xl px-4 py-3 text-sm flex items-start gap-3 border shadow-sm ${selectedAnswer === currentQuestion.correctAnswer ? 'bg-green-50 border-green-200 text-green-900' : 'bg-red-50 border-red-200 text-red-900'
                                }`}>
                                <span className="mt-0.5 shrink-0">
                                    {selectedAnswer === currentQuestion.correctAnswer
                                        ? <CheckIcon className="w-5 h-5 text-green-600" />
                                        : <BookIcon className="w-5 h-5 text-red-600" />}
                                </span>
                                <div className="flex-1">
                                    <p className="font-medium leading-snug">{currentQuestion.explanation}</p>
                                    {/* Show correct answer when student answered wrong */}
                                    {selectedAnswer !== currentQuestion.correctAnswer && (
                                        <p className={`mt-1 font-bold ${
                                            isArabicDisplay ? 'font-arabic text-lg text-right' : 'text-sm'
                                        }`} dir={isArabicDisplay ? 'rtl' : 'ltr'}>
                                            <span className="inline-flex items-center gap-1"><CheckIcon className="w-4 h-4 inline" /> {isArabicDisplay && currentQuestion.optionsAr
                                                ? (displayMode === 'vocalized'
                                                    ? (currentQuestion.optionsAr[
                                                        currentQuestion.options!.indexOf(currentQuestion.correctAnswer)
                                                    ] || currentQuestion.correctAnswer)
                                                    : stripHarakat(
                                                        currentQuestion.optionsAr[
                                                            currentQuestion.options!.indexOf(currentQuestion.correctAnswer)
                                                        ] || currentQuestion.correctAnswer
                                                    ))
                                                : stripLatinHint(currentQuestion.correctAnswer)
                                            }</span>
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Next Button */}
                            <button
                                onClick={handleNextQuestion}
                                className={`w-full font-black text-lg py-3.5 rounded-2xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${battleResult === 'ongoing' ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-200' :
                                    battleResult === 'win' ? 'bg-green-600 text-white animate-bounce shadow-green-200' : 'bg-red-600 text-white shadow-red-200'
                                    }`}
                            >
                                {battleResult === 'ongoing' ? 'Lanjut' : battleResult === 'win' ? 'Ambil Hadiah!' : 'Coba Lagi'}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* End Game Overlay */}
            {
                battleResult !== 'ongoing' && (
                    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4 animate-fade-in backdrop-blur-sm">
                        <div className={`w-full max-w-sm rounded-3xl p-6 text-center border-4 shadow-2xl ${battleResult === 'win' ? 'border-green-400 bg-gradient-to-br from-green-50 to-green-100' : 'border-red-400 bg-gradient-to-br from-red-50 to-red-100'
                            }`}>
                            <div className={`mx-auto mb-4 w-20 h-20 rounded-full flex items-center justify-center border-4 animate-bounce ${battleResult === 'win' ? 'bg-green-500 border-green-300 text-white' : 'bg-red-500 border-red-300 text-white'}`}>
                                {battleResult === 'win' ? <TrophyIcon className="w-10 h-10" /> : <CrossIcon className="w-10 h-10" />}
                            </div>
                            <h2 className={`text-4xl font-black mb-1 ${battleResult === 'win' ? 'text-green-700' : 'text-red-700'}`}>
                                {battleResult === 'win' ? 'Kemenangan!' : 'Kekalahan...'}
                            </h2>
                            <p className="text-gray-600 mb-2">
                                {battleResult === 'win'
                                    ? `+${currentQuestion?.xpReward || 100} XP!`
                                    : 'Jangan menyerah, pelajari lagi!'}
                            </p>
                            {battleResult === 'win' && kitabDropped !== null && (
                                <div className="bg-gradient-to-r from-amber-400 to-yellow-500 text-amber-900 px-4 py-3 rounded-xl mb-4 border-2 border-amber-600 shadow-lg animate-pulse">
                                    <div className="flex justify-center mb-1"><BookIcon className="w-7 h-7" /></div>
                                    <p className="font-bold">Kitab Chapter {kitabDropped} Didapatkan!</p>
                                    <p className="text-xs opacity-80">Buka di Library untuk mempelajari materinya</p>
                                </div>
                            )}
                            <button
                                onClick={() => {
                                    sound.playClick();
                                    if (onComplete) {
                                        onComplete(battleResult === 'win');
                                    } else {
                                        router.push('/map');
                                    }
                                }}
                                className={`w-full font-bold py-3 mt-4 rounded-xl shadow-lg hover:scale-105 transition-transform ${battleResult === 'win' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                                    }`}
                            >
                                Kembali ke Peta
                            </button>
                        </div>
                    </div>
                )
            }
        </div >
    );
}
