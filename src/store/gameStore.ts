import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Item, items } from '@/data/items';
import { storyMissions } from '@/data/story';
import { chapters } from '@/data/chapters';
import { bosses } from '@/data/bosses';
import { achievements, checkAchievementCondition, Achievement } from '@/data/achievements';

// Gender Type
export type Gender = 'male' | 'female';
// Player Stats Interface
interface PlayerStats {
    hp: number;
    maxHp: number;
    xp: number;
    gold: number; // NEW
    level: number;
    fahm: number; // Understanding - Critical Hit chance
    hafz: number; // Memorization - Mana
}

// Tracked Stats for Achievements
interface PlayerTrackingStats {
    totalQuestionsAnswered: number;
    totalQuestionsCorrect: number;
    totalBattlesWon: number;
    currentLoginStreak: number;
    lastLoginDate: string | null;
    currentCorrectStreak: number; // For Hafizh
}

// Progression Interface
interface Progression {
    currentChapter: number;
    unlockedChapters: number[];
    completedBattles: string[];
    inventory: { itemId: string; count: number }[]; // NEW
    bossCooldowns: { [bossId: string]: number | { startTime: number; duration: number } }; // Cooldown data
    unlockedAchievements: string[]; // Achievement IDs
    completedMissions: string[]; // Story Mission IDs
    missionProficiency: Record<number, number>; // Chapter ID -> Proficiency decimal (0.0 - 1.0)
    unlockedKitab: number[]; // Chapter IDs for unlocked Kitab materials
    lastHpRegenTime: number; // Timestamp for HP regeneration
    lastChallengedChapter: number; // Last chapter/boss entered for map scroll
}

// Active Battle State Interface
export interface ActiveBattleState {
    id: string; // chapterId or bossId
    type: 'chapter' | 'boss';
    currentQuestionId: string | null;
    currentQuestionIndex: number; // For boss battles
    askedQuestionIds: string[];
    playerHp: number;
    enemyHp: number;
    combo: number;
    // Answer state
    isAnswerRevealed: boolean;
    selectedAnswer: string | null;
    // Boss specific
    mistakeCount?: number;
    timeLeft?: number;
    questionQueue?: string[]; // Array of Question IDs
}

// Game State Interface
interface GameState {
    // Player Data
    playerName: string;
    playerGender: Gender;
    playerStats: PlayerStats;
    stats: PlayerTrackingStats; // New tracking stats
    progression: Progression;
    activeBattle: ActiveBattleState | null;

    // Actions
    setPlayerName: (name: string) => void;
    setPlayerGender: (gender: Gender) => void;
    gainXP: (amount: number) => void;
    gainGold: (amount: number) => void; // NEW
    takeDamage: (amount: number) => void;
    setHp: (hp: number) => void; // Direct HP set for battle sync
    heal: (amount: number) => void;
    restoreHp: () => void; // NEW - Restore HP to max
    buyItem: (itemId: string) => boolean; // NEW
    useItem: (itemId: string) => boolean; // NEW
    unlockChapter: (chapterId: number) => void;
    unlockAllChapters: () => void; // Test Mode
    setLastChallengedChapter: (chapterId: number) => void; // For map scroll
    completeBattle: (battleId: string) => void;
    startBossCooldown: (bossId: string, durationMs: number) => void; // Start cooldown with specific duration
    getBossCooldownRemaining: (bossId: string) => number; // Get remaining ms

    // Battle Persistence Actions
    setActiveBattle: (state: ActiveBattleState) => void;
    updateActiveBattle: (state: Partial<ActiveBattleState>) => void;
    clearActiveBattle: () => void;

    resetGame: () => void;

    // Achievement Actions
    checkAchievements: () => import('@/data/achievements').Achievement[];
    unlockAchievement: (id: string) => void;
    updateStats: (updates: Partial<PlayerTrackingStats>) => void;

    // Story Actions
    completeMission: (missionId: string) => void;
    updateProficiency: (chapterId: number, amount: number) => void;

    // Kitab & HP Regen Actions
    regenHp: () => void; // Time-based HP regeneration
    gainKitab: (chapterId: number) => void; // Unlock a Kitab
    hasKitab: (chapterId: number) => boolean; // Check if Kitab is unlocked
}

// Initial State
const initialPlayerStats: PlayerStats = {
    hp: 100,
    maxHp: 100,
    xp: 0,
    gold: 100, // Initial gold
    level: 1,
    fahm: 10,
    hafz: 10,
};

const initialProgression: Progression = {
    currentChapter: 1,
    unlockedChapters: [0], // Start with Tutorial unlocked
    completedBattles: [],
    inventory: [],
    bossCooldowns: {},
    unlockedAchievements: [],
    completedMissions: [],
    missionProficiency: {},
    unlockedKitab: [0], // Kitab Gerbang Hikmah (ch 0) terbuka sejak awal — bukan hadiah
    lastHpRegenTime: Date.now(), // Initialize HP regen timer
    lastChallengedChapter: 0, // Start at tutorial
};

const initialTrackingStats: PlayerTrackingStats = {
    totalQuestionsAnswered: 0,
    totalQuestionsCorrect: 0,
    totalBattlesWon: 0,
    currentLoginStreak: 0,
    lastLoginDate: null,
    currentCorrectStreak: 0,
};
// Progressive XP curve: each level requires (level × 50) XP
// Level 1→2: 50 XP, Level 2→3: 100 XP, Level 3→4: 150 XP, etc.
// Total XP for level L = 25 × (L-1) × L (triangular number formula)

// Get XP needed for next level from current level
export const getXpForNextLevel = (level: number): number => {
    return level * 50;
};

// Get total cumulative XP needed to reach a level
export const getTotalXpForLevel = (level: number): number => {
    if (level <= 1) return 0;
    return 25 * (level - 1) * level;
};

// Calculate level from total XP (iterative approach)
const calculateLevel = (xp: number): number => {
    let level = 1;
    let totalXpNeeded = 0;

    // Keep incrementing level while we have enough XP
    while (true) {
        const xpForNextLevel = level * 50; // XP needed to reach next level
        if (xp < totalXpNeeded + xpForNextLevel) {
            break;
        }
        totalXpNeeded += xpForNextLevel;
        level++;
    }

    return level;
};

// Zustand Store with Persistence
export const useGameStore = create<GameState>()(
    persist(
        (set, get) => ({
            playerName: '',
            playerGender: 'male' as Gender,
            playerStats: initialPlayerStats,
            progression: initialProgression,
            stats: initialTrackingStats,
            activeBattle: null,

            setPlayerName: (name) => set({ playerName: name }),

            setPlayerGender: (gender) => set({ playerGender: gender }),

            gainXP: (amount) => {
                const currentXP = get().playerStats.xp + amount;
                const newLevel = calculateLevel(currentXP);
                const currentLevel = get().playerStats.level;

                set((state) => ({
                    playerStats: {
                        ...state.playerStats,
                        xp: currentXP,
                        level: newLevel,
                        // Level up bonus: +5 maxHp only (HP does NOT restore)
                        maxHp: newLevel > currentLevel ? state.playerStats.maxHp + 5 : state.playerStats.maxHp,
                        // Keep current HP unchanged on level up
                        hp: state.playerStats.hp,
                    },
                }));
            },

            gainGold: (amount) => {
                set((state) => ({
                    playerStats: {
                        ...state.playerStats,
                        gold: (state.playerStats.gold || 0) + amount, // Safeguard
                    },
                }));
            },

            takeDamage: (amount) => {
                set((state) => ({
                    playerStats: {
                        ...state.playerStats,
                        hp: Math.max(0, state.playerStats.hp - amount),
                    },
                }));
            },

            setHp: (hp) => {
                set((state) => ({
                    playerStats: {
                        ...state.playerStats,
                        hp: Math.min(Math.max(0, hp), state.playerStats.maxHp),
                    },
                }));
            },

            heal: (amount) => {
                set((state) => ({
                    playerStats: {
                        ...state.playerStats,
                        hp: Math.min(state.playerStats.maxHp, state.playerStats.hp + amount),
                    },
                }));
            },

            restoreHp: () => {
                set((state) => ({
                    playerStats: {
                        ...state.playerStats,
                        hp: state.playerStats.maxHp, // Restore to full
                    },
                }));
            },

            buyItem: (itemId) => {
                const state = get();
                const item = items.find(i => i.id === itemId);
                if (!item) return false;
                if ((state.playerStats.gold || 0) < item.price) return false;

                // Deduct gold
                set((s) => ({
                    playerStats: { ...s.playerStats, gold: (s.playerStats.gold || 0) - item.price }
                }));

                // Add to inventory
                const inventory = [...(get().progression.inventory || [])]; // HANDLED LEGACY NULL
                const existingItemIndex = inventory.findIndex(i => i.itemId === itemId);

                if (existingItemIndex >= 0) {
                    inventory[existingItemIndex].count++;
                } else {
                    inventory.push({ itemId, count: 1 });
                }

                set((s) => ({
                    progression: { ...s.progression, inventory }
                }));

                return true;
            },

            useItem: (itemId) => {
                const state = get();
                const item = items.find(i => i.id === itemId);
                if (!item) return false;

                const inventory = [...(state.progression.inventory || [])]; // HANDLED LEGACY NULL
                const itemIndex = inventory.findIndex(i => i.itemId === itemId);

                if (itemIndex === -1 || inventory[itemIndex].count <= 0) return false;

                // Apply Effect
                if (item.effectType === 'heal') {
                    set((s) => ({
                        playerStats: {
                            ...s.playerStats,
                            hp: Math.min(s.playerStats.maxHp, s.playerStats.hp + item.effectValue),
                        },
                    }));
                }
                // TODO: Handle buff effects

                // Reduce count
                inventory[itemIndex].count--;
                if (inventory[itemIndex].count === 0) {
                    inventory.splice(itemIndex, 1);
                }

                set((s) => ({
                    progression: { ...s.progression, inventory }
                }));

                return true;
            },

            unlockChapter: (chapterId) => {
                const chapter = chapters.find(c => c.id === chapterId);
                const playerLevel = get().playerStats.level;

                // Check level requirement
                if (chapter && playerLevel < chapter.requiredLevel) {
                    // Player doesn't meet level requirement - don't unlock
                    console.log(`Cannot unlock Chapter ${chapterId}: requires level ${chapter.requiredLevel}, player is level ${playerLevel}`);
                    return;
                }

                // Boss gate: the next chapter only opens after the boss
                // guarding the previous chapter is defeated — either by a
                // recorded boss win or by completing its story mission.
                // (Chapters with no guarding boss open on mission completion.)
                if (chapterId > 0) {
                    const guardBoss = bosses.find(b => b.requiredChapterId === chapterId - 1);
                    if (guardBoss) {
                        const prog = get().progression;
                        const bossMission = storyMissions.find(m =>
                            m.steps.some(s => s.type === 'boss' && s.battleEnemyId === guardBoss.id));
                        const defeated = prog.completedBattles.includes(guardBoss.id)
                            || (bossMission ? prog.completedMissions.includes(bossMission.id) : false);
                        if (!defeated) {
                            console.log(`Cannot unlock Chapter ${chapterId}: boss ${guardBoss.id} not defeated yet`);
                            return;
                        }
                    }
                }

                set((state) => ({
                    progression: {
                        ...state.progression,
                        unlockedChapters: state.progression.unlockedChapters.includes(chapterId)
                            ? state.progression.unlockedChapters
                            : [...state.progression.unlockedChapters, chapterId],
                    },
                }));
            },

            unlockAllChapters: () => {
                // Unlock all chapters (0-15) and complete all missions to unlock bosses
                set((state) => ({
                    progression: {
                        ...state.progression,
                        unlockedChapters: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
                        completedMissions: storyMissions.map(m => m.id),
                    },
                }));
            },

            setLastChallengedChapter: (chapterId) => {
                set((state) => ({
                    progression: {
                        ...state.progression,
                        lastChallengedChapter: chapterId,
                    },
                }));
            },

            completeBattle: (battleId) => {
                set((state) => ({
                    progression: {
                        ...state.progression,
                        completedBattles: state.progression.completedBattles.includes(battleId)
                            ? state.progression.completedBattles
                            : [...state.progression.completedBattles, battleId],
                    },
                }));
            },

            setActiveBattle: (activeBattle) => set({ activeBattle }),

            updateActiveBattle: (updates) => set((state) => ({
                activeBattle: state.activeBattle ? { ...state.activeBattle, ...updates } : null
            })),

            clearActiveBattle: () => set({ activeBattle: null }),

            startBossCooldown: (bossId, durationMs) => {
                set((state) => ({
                    progression: {
                        ...state.progression,
                        bossCooldowns: {
                            ...(state.progression.bossCooldowns || {}),
                            [bossId]: {
                                startTime: Date.now(),
                                duration: durationMs,
                            },
                        },
                    },
                }));
            },

            getBossCooldownRemaining: (bossId) => {
                const cooldowns = get().progression.bossCooldowns || {};
                const cooldownData = cooldowns[bossId];
                if (!cooldownData) return 0;

                // Support both old format (number) and new format (object)
                let startTime: number;
                let duration: number;

                if (typeof cooldownData === 'number') {
                    // Old format - treat as 5 hour cooldown
                    startTime = cooldownData;
                    duration = 5 * 60 * 60 * 1000;
                } else {
                    startTime = cooldownData.startTime;
                    duration = cooldownData.duration;
                }

                const elapsed = Date.now() - startTime;
                const remaining = duration - elapsed;
                return remaining > 0 ? remaining : 0;
            },

            resetGame: () => {
                set({
                    playerName: '',
                    playerGender: 'male' as Gender,
                    playerStats: initialPlayerStats,
                    progression: initialProgression,
                    stats: initialTrackingStats,
                    activeBattle: null,
                });
            },

            updateStats: (updates) => set((state) => ({
                stats: { ...state.stats, ...updates }
            })),

            unlockAchievement: (id) => set((state) => ({
                progression: {
                    ...state.progression,
                    unlockedAchievements: state.progression.unlockedAchievements.includes(id)
                        ? state.progression.unlockedAchievements
                        : [...state.progression.unlockedAchievements, id]
                }
            })),

            checkAchievements: () => {
                const state = get();
                const unlocked: Achievement[] = [];

                achievements.forEach((achievement) => {
                    if (!state.progression.unlockedAchievements.includes(achievement.id)) {
                        if (checkAchievementCondition(achievement.id, state)) {
                            // Unlock it
                            set((s) => ({
                                progression: {
                                    ...s.progression,
                                    unlockedAchievements: [...s.progression.unlockedAchievements, achievement.id]
                                }
                            }));
                            unlocked.push(achievement);
                        }
                    }
                });

                return unlocked;
            },

            completeMission: (missionId) => {
                set((state) => ({
                    progression: {
                        ...state.progression,
                        completedMissions: state.progression.completedMissions.includes(missionId)
                            ? state.progression.completedMissions
                            : [...state.progression.completedMissions, missionId]
                    }
                }));
            },

            updateProficiency: (chapterId, amount) => {
                set((state) => {
                    const current = state.progression.missionProficiency[chapterId] || 0;
                    // Cap at 1.0 (100%)
                    const newProficiency = Math.min(1.0, current + amount);

                    return {
                        progression: {
                            ...state.progression,
                            missionProficiency: {
                                ...state.progression.missionProficiency,
                                [chapterId]: newProficiency
                            }
                        }
                    };
                });
            },

            // HP Regeneration: 10 HP per 2 minutes (120000ms)
            regenHp: () => {
                const state = get();
                const lastRegen = state.progression.lastHpRegenTime || Date.now();
                const now = Date.now();
                const timeDiff = now - lastRegen;
                const regenCycles = Math.floor(timeDiff / 120000); // 2 minutes per cycle

                if (regenCycles > 0) {
                    const hpToRegen = regenCycles * 10;
                    set((s) => ({
                        playerStats: {
                            ...s.playerStats,
                            hp: Math.min(s.playerStats.maxHp, s.playerStats.hp + hpToRegen),
                        },
                        progression: {
                            ...s.progression,
                            lastHpRegenTime: now,
                        }
                    }));
                }
            },

            // Unlock a Kitab for reading
            gainKitab: (chapterId) => {
                set((state) => ({
                    progression: {
                        ...state.progression,
                        unlockedKitab: state.progression.unlockedKitab.includes(chapterId)
                            ? state.progression.unlockedKitab
                            : [...state.progression.unlockedKitab, chapterId]
                    }
                }));
            },

            // Check if player has a specific Kitab
            // Chapter 0 (Kitab Gerbang Hikmah) is always open — it is the
            // starting book, not a reward, so old saves get it too.
            hasKitab: (chapterId) => {
                return chapterId === 0 || get().progression.unlockedKitab.includes(chapterId);
            },
        }),
        {
            name: 'path-of-kalam-save', // LocalStorage key
            version: 4, // v4: Kitab Gerbang Hikmah (ch 0) terbuka sejak awal
            migrate: (persistedState: any, version: number) => {
                // Migration to version 4 (Kitab ch 0 terbuka sejak awal)
                if (version < 4) {
                    if (persistedState.progression) {
                        const kitabs = persistedState.progression.unlockedKitab || [];
                        if (!kitabs.includes(0)) kitabs.push(0);
                        persistedState.progression.unlockedKitab = kitabs;
                    }
                }

                // Migration to version 3 (Kitab system & HP regen)
                if (version < 3) {
                    if (persistedState.progression) {
                        persistedState.progression.unlockedKitab = persistedState.progression.unlockedKitab || [];
                        persistedState.progression.lastHpRegenTime = persistedState.progression.lastHpRegenTime || Date.now();
                    }
                }

                if (version < 2) {
                    // Migration to version 2
                    if (persistedState.progression) {
                        persistedState.progression.completedMissions = persistedState.progression.completedMissions || [];
                        persistedState.progression.missionProficiency = persistedState.progression.missionProficiency || {};
                    }
                }

                if (version === 0) {
                    // Migration from version 0 to 1
                    // Ensure unlockedAchievements exists
                    if (persistedState.progression) {
                        persistedState.progression.unlockedAchievements = persistedState.progression.unlockedAchievements || [];
                        persistedState.progression.inventory = persistedState.progression.inventory || [];
                        persistedState.progression.bossCooldowns = persistedState.progression.bossCooldowns || {};
                    }

                    // Ensure stats object exists
                    persistedState.stats = persistedState.stats || {
                        totalQuestionsAnswered: 0,
                        totalQuestionsCorrect: 0,
                        totalBattlesWon: 0,
                        currentLoginStreak: 0,
                        lastLoginDate: null,
                        currentCorrectStreak: 0,
                    };

                    // Ensure gold exists
                    if (persistedState.playerStats) {
                        persistedState.playerStats.gold = persistedState.playerStats.gold ?? 100;
                    }
                }
                return persistedState;
            },
        }
    )
);
