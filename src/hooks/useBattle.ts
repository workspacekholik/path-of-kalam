'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Question, getRandomQuestion, getQuestionsByChapter, getRandomQuestionForGuardian, getRandomQuestionForBoss } from '@/data/questions';
import { guardianOfEchoesQuestions } from '@/data/questions_harakat';
import { getBossById } from '@/data/bosses';
import { useGameStore } from '@/store/gameStore';
import { submitScoreAfterBattle } from '@/lib/leaderboard';

// Battle HP is local to each battle: every battle starts at full HP and
// damage taken never leaves the battle (no energy system outside battles).
export const PLAYER_MAX_HP = 100;

interface BattleState {
    playerHp: number;
    enemyHp: number;
    currentQuestion: Question | null;
    selectedAnswer: string | null;
    isAnswerRevealed: boolean;
    battleResult: 'ongoing' | 'win' | 'lose';
    combo: number;
    askedQuestionIds: string[]; // Track asked questions to prevent repeats
    isLoading: boolean;
    kitabDropped: number | null; // Chapter ID of dropped Kitab, null if none
    timeLeft?: number; // Optional timer for boss battles
    timeLimit: number; // Per-question time limit for this battle (boss-specific)
    mistakeCount: number; // Wrong answers this battle (boss_nahwu: 3 mistakes = defeat)
}

interface UseBattleProps {
    chapterId: number;
    enemyMaxHp?: number;
    onBattleEnd?: (result: 'win' | 'lose') => void;
    bossId?: string; // Optional: For boss battles with dedicated question pools
}

export function useBattle({ chapterId, enemyMaxHp = 100, onBattleEnd, bossId }: UseBattleProps) {
    const { playerStats, activeBattle, setActiveBattle, updateActiveBattle, clearActiveBattle, gainXP, gainKitab, startBossCooldown, completeBattle } = useGameStore();
    const hasInitialized = useRef(false);

    // Per-boss time limit (boss_sorof: 10s, others: 25s, no boss: no timer)
    const bossTimeLimit = bossId ? (getBossById(bossId)?.timeLimitSeconds ?? 25) : 25;

    const [battleState, setBattleState] = useState<BattleState>({
        playerHp: PLAYER_MAX_HP,
        enemyHp: enemyMaxHp,
        currentQuestion: null,
        selectedAnswer: null,
        isAnswerRevealed: false,
        battleResult: 'ongoing',
        combo: 0,
        askedQuestionIds: [],
        isLoading: true,
        kitabDropped: null,
        timeLeft: bossId ? bossTimeLimit : undefined,
        timeLimit: bossTimeLimit,
        mistakeCount: 0,
    });

    // Initialize or Load Battle - run only once after hydration
    useEffect(() => {
        // Prevent double initialization
        if (hasInitialized.current) return;

        const initBattle = () => {
            // Get fresh state from store
            const storeState = useGameStore.getState();
            // Check if Hydrated (indicated by having valid stats/progression)
            if (!storeState.playerStats) {
                // Not hydrated yet, retry shortly
                setTimeout(initBattle, 50);
                return;
            }

            const currentActiveBattle = storeState.activeBattle;

            // Resolve current question from the appropriate pool
            let question: Question | null = null;

            // If there's an active battle for THIS chapter, load it
            if (currentActiveBattle && currentActiveBattle.type === 'chapter' && currentActiveBattle.id === chapterId.toString()) {
                if (bossId === 'boss_awamil') {
                    question = guardianOfEchoesQuestions.find((q) => q.id === currentActiveBattle.currentQuestionId) || null;
                } else {
                    question = getQuestionsByChapter(chapterId).find(q => q.id === currentActiveBattle.currentQuestionId) || null;
                }

                setBattleState({
                    playerHp: currentActiveBattle.playerHp,
                    enemyHp: currentActiveBattle.enemyHp,
                    currentQuestion: question,
                    selectedAnswer: currentActiveBattle.selectedAnswer || null,
                    isAnswerRevealed: currentActiveBattle.isAnswerRevealed || false,
                    battleResult: 'ongoing',
                    combo: currentActiveBattle.combo,
                    askedQuestionIds: currentActiveBattle.askedQuestionIds,
                    isLoading: false,
                    kitabDropped: null,
                    timeLeft: bossId ? bossTimeLimit : undefined,
                    timeLimit: bossTimeLimit,
                    mistakeCount: currentActiveBattle.mistakeCount || 0,
                });

                hasInitialized.current = true;
            } else {
                // New Battle - always start at full HP
                // Use dedicated pool based on boss type

                if (bossId === 'boss_awamil') {
                    // Guardian of Echoes: dedicated harakat pool
                    question = getRandomQuestionForGuardian([]);
                } else if (bossId) {
                    // Other bosses: use their relevantChapters pool
                    const boss = getBossById(bossId);
                    if (boss && boss.relevantChapters.length > 0) {
                        question = getRandomQuestionForBoss(boss.relevantChapters, []);
                    } else {
                        question = getRandomQuestion(chapterId, []);
                    }
                } else {
                    // Regular battle: use chapter pool
                    question = getRandomQuestion(chapterId, []);
                }

                const newState = {
                    playerHp: PLAYER_MAX_HP, // Always start at full HP
                    enemyHp: enemyMaxHp,
                    currentQuestion: question,
                    selectedAnswer: null,
                    isAnswerRevealed: false,
                    battleResult: 'ongoing' as const,
                    combo: 0,
                    askedQuestionIds: question ? [question.id] : [],
                    isLoading: false,
                    kitabDropped: null,
                    timeLeft: bossId ? bossTimeLimit : undefined,
                    timeLimit: bossTimeLimit,
                    mistakeCount: 0,
                };

                setBattleState(newState);

                // Save to store
                setActiveBattle({
                    id: chapterId.toString(),
                    type: 'chapter',
                    currentQuestionId: question?.id || null,
                    currentQuestionIndex: 0,
                    askedQuestionIds: question ? [question.id] : [],
                    playerHp: PLAYER_MAX_HP, // Battle-local HP, always starts full
                    enemyHp: enemyMaxHp,
                    combo: 0,
                    isAnswerRevealed: false,
                    selectedAnswer: null
                });

                hasInitialized.current = true;
            }
        };

        // Attempt init immediately
        initBattle();
    }, [chapterId, enemyMaxHp, setActiveBattle, bossId]);

    // Sync changes to store (Debounced or on significant events could be better, but direct for now)
    useEffect(() => {
        if (battleState.battleResult === 'ongoing' && battleState.currentQuestion) {
            updateActiveBattle({
                playerHp: battleState.playerHp,
                enemyHp: battleState.enemyHp,
                combo: battleState.combo,
                currentQuestionId: battleState.currentQuestion.id,
                askedQuestionIds: battleState.askedQuestionIds,
                isAnswerRevealed: battleState.isAnswerRevealed,
                selectedAnswer: battleState.selectedAnswer,
                mistakeCount: battleState.mistakeCount
            });
        }
    }, [battleState, updateActiveBattle]);

    // Timer Logic for Boss Battles
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    useEffect(() => {
        if (!bossId || battleState.battleResult !== 'ongoing' || battleState.isAnswerRevealed) return;

        timerRef.current = setInterval(() => {
            setBattleState(prev => {
                if (prev.timeLeft !== undefined && prev.timeLeft <= 0) {
                    // Time's up! Treat as incorrect answer/timeout
                    const newPlayerHp = Math.max(0, prev.playerHp - 15);
                    const newMistakeCount = prev.mistakeCount + 1;
                    const isDefeat = newPlayerHp <= 0
                        || (bossId === 'boss_nahwu' && newMistakeCount >= 3);

                    return {
                        ...prev,
                        playerHp: newPlayerHp,
                        battleResult: isDefeat ? 'lose' : 'ongoing',
                        isAnswerRevealed: true,
                        selectedAnswer: 'TIMEOUT', // Marker for timeout
                        mistakeCount: newMistakeCount,
                        timeLeft: 0
                    };
                }
                return { ...prev, timeLeft: (prev.timeLeft ?? bossTimeLimit) - 1 };
            });
        }, 1000);

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [bossId, battleState.battleResult, battleState.isAnswerRevealed]);

    // Stop timer when answer is revealed or time runs out
    useEffect(() => {
        if (battleState.isAnswerRevealed || battleState.timeLeft === 0) {
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        }
    }, [battleState.isAnswerRevealed, battleState.timeLeft]);

    // Calculate damage based on answer correctness and combo
    const calculateDamage = useCallback((isCorrect: boolean, combo: number): number => {
        const baseDamage = 20;
        const comboMultiplier = 1 + (combo * 0.1); // 10% bonus per combo
        const critChance = playerStats.fahm / 100;
        const isCrit = Math.random() < critChance;

        if (isCorrect) {
            return Math.floor(baseDamage * comboMultiplier * (isCrit ? 2 : 1));
        }
        return 0;
    }, [playerStats.fahm]);

    // Handle Battle End Side Effects (XP, Clear) — battle damage does NOT
    // persist outside the battle; there is no energy system anymore.
    useEffect(() => {
        if (battleState.battleResult === 'ongoing') return;

        if (battleState.battleResult === 'win') {
            const baseXpReward = battleState.currentQuestion?.xpReward || 20;

            // Combo Bonus: Reward consecutive correct answers
            // combo 3+ = 1.5x, combo 5+ = 2x, combo 7+ = 2.5x
            let comboMultiplier = 1;
            if (battleState.combo >= 7) comboMultiplier = 2.5;
            else if (battleState.combo >= 5) comboMultiplier = 2;
            else if (battleState.combo >= 3) comboMultiplier = 1.5;

            // Check if boss already defeated (prevent XP farming)
            const isBossReplay = bossId && useGameStore.getState().progression.completedBattles.includes(bossId);
            const farmingPenalty = isBossReplay ? 0.1 : 1; // 90% reduced XP for repeat boss kills

            const totalXpReward = Math.floor(baseXpReward * comboMultiplier * farmingPenalty);
            console.log(`🎯 XP Reward: ${baseXpReward} × ${comboMultiplier} × ${farmingPenalty} = ${totalXpReward} XP (Combo: ${battleState.combo})`);
            gainXP(totalXpReward);

            // Apply Kitab drop if one was calculated
            if (battleState.kitabDropped !== null) {
                gainKitab(battleState.kitabDropped);
            }

            // Record the boss win — this is what unlocks the next chapter
            // (unlockChapter's boss gate) and the map's boss checkmark.
            // It was never recorded before, so completedBattles stayed empty.
            if (bossId) {
                completeBattle(bossId);
            }
        }

        // Apply Boss Cooldown
        if (bossId) {
            const cooldownDuration = battleState.battleResult === 'win'
                ? 5 * 60 * 60 * 1000 // 5 hours
                : 30 * 60 * 1000;    // 30 minutes

            console.log(`⏳ Applying Cooldown for ${bossId}: ${cooldownDuration / 60000} mins`);
            startBossCooldown(bossId, cooldownDuration);
        }

        clearActiveBattle();

        // Leaderboard pesantren: kirim skor terbaik saat ini (menang/kalah).
        // Best-effort + debounce + antrean offline ditangani di dalam
        // submitScoreAfterBattle — tidak pernah menghambat permainan.
        submitScoreAfterBattle();
    }, [battleState.battleResult, battleState.kitabDropped, gainXP, clearActiveBattle, battleState.currentQuestion, gainKitab, bossId, startBossCooldown, completeBattle]);

    // Submit answer
    const submitAnswer = useCallback((answer: string) => {
        if (!battleState.currentQuestion || battleState.isAnswerRevealed) return;

        const isCorrect = answer === battleState.currentQuestion.correctAnswer;
        const damage = calculateDamage(isCorrect, battleState.combo);

        // XP per correct answer (keeps progression moving; win bonus still applies on victory)
        if (isCorrect) {
            gainXP(battleState.currentQuestion.xpReward);
        }

        // Calculate new state values first
        const newEnemyHp = Math.max(0, battleState.enemyHp - damage);
        const newPlayerHp = isCorrect ? battleState.playerHp : Math.max(0, battleState.playerHp - 15);
        const newCombo = isCorrect ? battleState.combo + 1 : 0;
        const newMistakeCount = isCorrect ? battleState.mistakeCount : battleState.mistakeCount + 1;

        let result: 'ongoing' | 'win' | 'lose' = 'ongoing';
        let droppedKitab: number | null = null;

        if (newEnemyHp <= 0) {
            result = 'win';
            // 20% chance to drop Kitab for next chapter (if not final chapter)
            if (chapterId < 14 && Math.random() < 0.20) {
                droppedKitab = chapterId + 1;
                console.log(`📖 Kitab dropped! Chapter ${droppedKitab}`);
            }
        } else if (newPlayerHp <= 0) {
            result = 'lose';
        } else if (bossId === 'boss_nahwu' && newMistakeCount >= 3) {
            // I'rab Golem special: 3 mistakes = instant defeat
            result = 'lose';
        }

        // Perform side effects OUTSIDE the state updater


        // Update local state
        setBattleState(prev => ({
            ...prev,
            selectedAnswer: answer,
            isAnswerRevealed: true,
            enemyHp: newEnemyHp,
            playerHp: newPlayerHp,
            battleResult: result,
            combo: newCombo,
            mistakeCount: newMistakeCount,
            kitabDropped: droppedKitab,
        }));
    }, [battleState, calculateDamage, chapterId, bossId, gainXP]);

    // Next question
    const nextQuestion = useCallback(() => {
        if (battleState.battleResult !== 'ongoing') {
            // Battle ended - HP does not persist outside the battle
            onBattleEnd?.(battleState.battleResult as 'win' | 'lose');
            return;
        }

        // Use dedicated pool based on boss type
        let question: Question | null;

        if (bossId === 'boss_awamil') {
            // Guardian of Echoes: dedicated harakat pool
            question = getRandomQuestionForGuardian(battleState.askedQuestionIds);
        } else if (bossId) {
            // Other bosses: use their relevantChapters pool
            const boss = getBossById(bossId);
            if (boss && boss.relevantChapters.length > 0) {
                question = getRandomQuestionForBoss(boss.relevantChapters, battleState.askedQuestionIds);
            } else {
                question = getRandomQuestion(chapterId, battleState.askedQuestionIds);
            }
        } else {
            // Regular battle: use chapter pool
            question = getRandomQuestion(chapterId, battleState.askedQuestionIds);
        }

        setBattleState(prev => ({
            ...prev,
            currentQuestion: question,
            selectedAnswer: null,
            isAnswerRevealed: false,
            askedQuestionIds: question
                ? [...prev.askedQuestionIds, question.id]
                : prev.askedQuestionIds,
            timeLeft: bossId ? bossTimeLimit : undefined, // Reset timer for next question
        }));
    }, [chapterId, battleState.battleResult, battleState.askedQuestionIds, onBattleEnd, bossId]);

    return {
        ...battleState,
        submitAnswer,
        nextQuestion,
        questionsAsked: battleState.askedQuestionIds.length,
    };
}
