'use client';

import { useState, useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import { storyMissions, Mission, GRIND_DIALOGUE_STEP } from '@/data/story';
import { bosses, getBossById } from '@/data/bosses';
import DialogueSystem from './DialogueSystem';
import BattleArena from '@/components/BattleArena';
import HarakatArena from '@/components/HarakatArena';
import HarakatBattleArena from '@/components/HarakatBattleArena';
import ModePicker from '@/components/modes/ModePicker';
import TashrifChainBattle from '@/components/modes/TashrifChainBattle';
import IrabDuelBattle from '@/components/modes/IrabDuelBattle';
import FindErrorBattle from '@/components/modes/FindErrorBattle';
import SentenceBuildBattle from '@/components/modes/SentenceBuildBattle';
import HarakatBattleMode from '@/components/modes/HarakatBattleMode';
import type { BattleMode } from '@/components/modes/modes';
import { useRouter } from 'next/navigation';
import { chapters } from '@/data/chapters';


interface Props {
    chapterId: number;
    enemyName: string;
    bossId?: string; // Optional bossId for dedicated pools
}

export default function BattleWithStory({ chapterId, enemyName, bossId }: Props) {
    const router = useRouter();
    const { progression, completeMission, gainXP, gainGold, updateProficiency, gainKitab } = useGameStore();

    // 1. Find the mission associated with this battle
    // For boss battles, find mission that has a boss step with matching bossId
    // For regular battles, find mission by chapterId
    const mission = bossId
        ? storyMissions.find(m => m.steps.some(step => step.type === 'boss' && step.battleEnemyId === bossId))
        : storyMissions.find(m => m.chapterId === chapterId && !m.steps.some(step => step.type === 'boss'));

    // 2. Check if mission is already completed -> Arcade Mode (Direct Battle)
    // const isMissionCompleted = mission ? progression.completedMissions.includes(mission.id) : false;

    // State for Story Flow
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [viewState, setViewState] = useState<'loading' | 'active' | 'saving' | 'complete'>('loading');
    const [showGrindMessage, setShowGrindMessage] = useState(false);
    // Fase 5: mode battle yang dipilih untuk battle bebas (arcade).
    // Hanya dipakai saat viewState === 'complete' dan BUKAN boss —
    // misi cerita dan boss tidak pernah menyentuh state ini.
    const [selectedMode, setSelectedMode] = useState<BattleMode | null>(null);

    // Initial State Check
    useEffect(() => {
        if (!mission) {
            setViewState('complete');
            return;
        }

        const isCompleted = progression.completedMissions.includes(mission.id);
        // Stay in story view while the grind guidance is showing, even
        // though the mission was just completed (see saving effect).
        if (isCompleted && !showGrindMessage) {
            setViewState('complete');
        } else if (viewState === 'loading') {
            // Only transition to active if we are currently loading.
            setViewState('active');
        }
    }, [mission, progression.completedMissions, viewState, showGrindMessage]);

    // Navigation Effect for Saving
    useEffect(() => {
        if (viewState === 'saving' && mission) {
            // Simulate saving delay
            const timer = setTimeout(() => {
                let showGrind = false;
                try {
                    // 1. Complete Mission
                    completeMission(mission.id);

                    // 2. Grant Rewards
                    gainXP(mission.rewards.xp);
                    gainGold(mission.rewards.gold);

                    if (mission.rewards.proficiencyBonus) {
                        updateProficiency(mission.chapterId, mission.rewards.proficiencyBonus / 100);
                    }

                    // 2b. Grant Item Rewards (Kitab)
                    if (mission.rewards.items) {
                        mission.rewards.items.forEach(itemId => {
                            if (itemId.startsWith('kitab_')) {
                                const kitabChapterNum = parseInt(itemId.replace('kitab_', ''));
                                if (!isNaN(kitabChapterNum)) {
                                    gainKitab(kitabChapterNum);
                                }
                            }
                        });
                    }

                    // 3. Unlock Next Chapter (only for boss missions or if no boss is blocking)
                    // For boss missions: unlock the chapter after requiredChapterId
                    // For regular missions: only unlock if there's no boss for this chapter
                    const { unlockChapter, progression: currentProg } = useGameStore.getState();

                    if (bossId) {
                        // This is a boss mission - unlock the next chapter
                        const boss = getBossById(bossId);
                        if (boss) {
                            // Unlock the chapter after the boss's requiredChapterId
                            unlockChapter(boss.requiredChapterId + 1);
                        }
                    } else {
                        // Regular mission - check if there's a boss blocking progression
                        const blockingBoss = bosses.find(b => b.requiredChapterId === chapterId);
                        if (!blockingBoss) {
                            // No boss blocking - unlock next chapter
                            unlockChapter(chapterId + 1);
                        }
                        // If there IS a boss, don't unlock - boss completion will do it
                    }

                    // 4. If the next chapter should have unlocked but didn't, the
                    // player's level is too low (unlockChapter refuses). Show the
                    // grind guidance instead of silently returning to the map.
                    const nextChapterId = bossId
                        ? (getBossById(bossId)?.requiredChapterId ?? chapterId) + 1
                        : chapterId + 1;
                    const blockingBoss = bossId
                        ? undefined
                        : bosses.find(b => b.requiredChapterId === chapterId);
                    const shouldHaveUnlocked = !!bossId || !blockingBoss;
                    const afterProg = useGameStore.getState().progression;
                    if (shouldHaveUnlocked && !afterProg.unlockedChapters.includes(nextChapterId)) {
                        showGrind = true;
                    }

                } catch (e) {
                    console.error("Error saving progress", e);
                }

                if (showGrind) {
                    // Back to story view so the grind dialogue can render
                    setViewState('active');
                    setShowGrindMessage(true);
                } else {
                    // Navigate to map after story completion
                    router.push('/map');
                }
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [viewState, mission, completeMission, gainXP, gainGold, updateProficiency, gainKitab, bossId, chapterId, router]);

    // Helper to advance step
    const handleStepComplete = () => {
        if (mission && currentStepIndex < mission.steps.length - 1) {
            setCurrentStepIndex(prev => prev + 1);
        } else {
            // Mission Finished -> Save
            setViewState('saving');
        }
    };

    if (viewState === 'loading') {
        return <div className="min-h-dvh bg-slate-900 flex items-center justify-center text-white">Loading Story...</div>;
    }

    if (viewState === 'saving') {
        return (
            <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center text-white space-y-6" style={{ minHeight: '100dvh' }}>
                <div className="relative w-20 h-20">
                    <div className="absolute inset-0 border-4 border-amber-500/30 rounded-full animate-ping"></div>
                    <div className="absolute inset-2 border-4 border-amber-500 rounded-full animate-spin border-t-transparent"></div>
                </div>

                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-bold text-amber-500">Menyimpan Progress...</h2>
                    <p className="text-amber-200/60 italic">Mencatat takdirmu dalam sejarah.</p>
                </div>
            </div>
        );
    }

    // Arcade Mode (battle bebas: misi sudah selesai atau tidak ada misi).
    // Boss tetap lewat jalur Kuis di bawah (tanpa pemilih mode).
    if (viewState === 'complete') {
        // Guardian of Echoes (final boss) is a harakat typing battle:
        // type the fully vocalized text to defeat him.
        if (bossId === 'boss_awamil') {
            return (
                <HarakatBattleArena
                    chapterId={15}
                    enemyName={enemyName}
                    onComplete={() => router.push('/map')}
                />
            );
        }
        // Boss battles (non-final): Quiz only, no mode picker.
        if (bossId) {
            return (
                <BattleArena
                    chapterId={chapterId}
                    enemyName={enemyName}
                    isBossBattle={true}
                    bossId={bossId}
                    onComplete={() => router.push('/map')}
                />
            );
        }
        // Free battle: pick a mode first (only modes available for
        // this chapter are shown — see getAvailableModes).
        if (!selectedMode) {
            return (
                <ModePicker
                    chapterId={chapterId}
                    enemyName={enemyName}
                    onSelect={setSelectedMode}
                    onBack={() => router.push('/map')}
                />
            );
        }
        if (selectedMode === 'tashrif') {
            return (
                <TashrifChainBattle
                    chapterId={chapterId}
                    enemyName={enemyName}
                    onComplete={() => router.push('/map')}
                    onChangeMode={() => setSelectedMode(null)}
                />
            );
        }
        if (selectedMode === 'irab') {
            return (
                <IrabDuelBattle
                    chapterId={chapterId}
                    enemyName={enemyName}
                    onComplete={() => router.push('/map')}
                    onChangeMode={() => setSelectedMode(null)}
                />
            );
        }
        if (selectedMode === 'salah') {
            return (
                <FindErrorBattle
                    chapterId={chapterId}
                    enemyName={enemyName}
                    onComplete={() => router.push('/map')}
                    onChangeMode={() => setSelectedMode(null)}
                />
            );
        }
        if (selectedMode === 'susun') {
            return (
                <SentenceBuildBattle
                    chapterId={chapterId}
                    enemyName={enemyName}
                    onComplete={() => router.push('/map')}
                    onChangeMode={() => setSelectedMode(null)}
                />
            );
        }
        if (selectedMode === 'harakat') {
            return (
                <HarakatBattleMode
                    chapterId={chapterId}
                    enemyName={enemyName}
                    onComplete={() => router.push('/map')}
                    onChangeMode={() => setSelectedMode(null)}
                />
            );
        }
        // Kuis (mode lama) — perilaku arcade tidak berubah.
        return (
            <BattleArena
                chapterId={chapterId}
                enemyName={enemyName}
                isBossBattle={false}
                bossId={bossId}
                onComplete={() => router.push('/map')}
            />
        );
    }

    // Active Story Mode
    if (viewState === 'active' && mission) {
        const currentStep = mission.steps[currentStepIndex];

        // Grind Message State (Overlay)
        if (showGrindMessage) {
            return <DialogueSystem step={GRIND_DIALOGUE_STEP} onComplete={() => router.push('/map')} />;
        }

        if (currentStep.type === 'dialogue') {
            return <DialogueSystem key={currentStep.id} step={currentStep} onComplete={handleStepComplete} />;
        }

        // Harakat steps: type the fully vocalized text (practice mode, no battle damage)
        if (currentStep.type === 'harakat') {
            return (
                <HarakatArena
                    chapterId={chapterId}
                    onComplete={(isWin) => {
                        if (isWin) handleStepComplete();
                        else router.push('/map');
                    }}
                />
            );
        }

        // Quiz/Battle/Boss steps all use BattleArena (Multiple Choice)
        if (currentStep.type === 'quiz' || currentStep.type === 'battle' || currentStep.type === 'boss') {
            const isBoss = currentStep.type === 'boss';
            const targetBossId = isBoss ? currentStep.battleEnemyId : bossId; // Use step boss ID or prop

            // Guardian of Echoes (final boss) is a harakat typing battle
            if (targetBossId === 'boss_awamil') {
                return (
                    <HarakatBattleArena
                        chapterId={15}
                        enemyName={enemyName}
                        onComplete={(isWin) => {
                            if (isWin) handleStepComplete();
                            else router.push('/map');
                        }}
                    />
                );
            }

            return (
                <BattleArena
                    chapterId={chapterId}
                    enemyName={enemyName}
                    isBossBattle={isBoss || !!bossId}
                    bossId={targetBossId}
                    onComplete={(isWin) => {
                        if (isWin) handleStepComplete();
                        else router.push('/map');
                    }}
                />
            );
        }
    }

    return (
        <div className="min-h-dvh bg-slate-900 text-white flex items-center justify-center">
            <div>Loading Battle...</div>
        </div>
    );
}
