'use client';

import { useState, useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import { storyMissions, Mission } from '@/data/story';
import DialogueSystem from './DialogueSystem';
import BattleArena from '@/components/BattleArena';
import { useRouter } from 'next/navigation';
import { Boss } from '@/data/bosses';
import { chapters } from '@/data/chapters';

// Dynamic Grind Dialogue Step
const GRIND_DIALOGUE_STEP: any = {
    id: 'grind_msg',
    type: 'dialogue',
    dialogueFrames: [
        {
            id: 'g1',
            speaker: 'Master Kalam',
            text: 'Luar biasa! Kau mengalahkan Boss!',
            emotion: 'happy'
        },
        {
            id: 'g2',
            speaker: 'Master Kalam',
            text: 'Tapi tantangan berikutnya membutuhkan kekuatan lebih besar (Level lebih tinggi).',
            emotion: 'thinking'
        },
        {
            id: 'g3',
            speaker: 'System',
            text: 'Tip: Ulangi battle sebelumnya untuk menaikkan Level.',
            emotion: 'neutral'
        }
    ]
};


interface Props {
    boss: Boss;
}

export default function BossWithStory({ boss }: Props) {
    const router = useRouter();
    const { progression, completeMission, gainXP, gainGold, updateProficiency } = useGameStore();

    // State for Story Flow
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [isNavigating, setIsNavigating] = useState(false);
    // Grind Message State
    const [showGrindMessage, setShowGrindMessage] = useState(false);

    // 1. Find the mission associated with this Boss
    // In story.ts, boss steps usually have battleEnemyId === boss.id
    // But we need to find the MISSION that contains this step.
    const mission = storyMissions.find(m =>
        m.steps.some(s => s.type === 'boss' && s.battleEnemyId === boss.id)
    );

    // 2. Check if mission is already completed -> Arcade Mode (Direct Battle)
    const isMissionCompleted = mission ? progression.completedMissions.includes(mission.id) : false;

    // Navigation Effect
    useEffect(() => {
        if (isNavigating && mission) {
            const timer = setTimeout(() => {
                try {
                    completeMission(mission.id);

                    // Grant Rewards
                    gainXP(mission.rewards.xp);
                    gainGold(mission.rewards.gold);

                    if (mission.rewards.proficiencyBonus) {
                        updateProficiency(mission.chapterId, mission.rewards.proficiencyBonus / 100);
                    }

                    // Unlocking Next Chapter
                    const currentChapterId = mission.chapterId;
                    const nextChapterId = currentChapterId + 1;

                    const { unlockChapter } = useGameStore.getState();
                    unlockChapter(nextChapterId);

                    // Force hard navigation
                    window.location.href = '/map';
                } catch (error) {
                    console.error("Error completing boss mission:", error);
                    window.location.href = '/map';
                }
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [isNavigating, mission, completeMission, gainXP, gainGold, updateProficiency]);


    const handleStepComplete = () => {
        if (!mission) return;

        const currentStep = mission.steps[currentStepIndex];

        // Logic for next step
        if (currentStep.nextStepId) {
            const nextIndex = mission.steps.findIndex(s => s.id === currentStep.nextStepId);
            if (nextIndex !== -1) {
                setCurrentStepIndex(nextIndex);
                return;
            }
        } else if (currentStepIndex < mission.steps.length - 1) {
            // Fallback linear
            setCurrentStepIndex(prev => prev + 1);
            return;
        }

        // End of Mission
        setIsNavigating(true);
    };

    if (isNavigating) {
        return (
            <div className="min-h-screen bg-[#F5E6C8] flex flex-col items-center justify-center gap-4">
                <div className="text-2xl font-bold text-amber-900 animate-pulse">Menyimpan Progress...</div>

            </div>
        );
    }

    // If no mission or already completed, just render BattleArena directly (Arcade Mode for Boss)
    if (!mission || isMissionCompleted) {
        return (
            <BattleArena
                chapterId={boss.relevantChapters[0] || 14} // Use first relevant chapter or default to 14
                enemyName={boss.name}
                isBossBattle={true}
                bossId={boss.id}
                onComplete={() => router.push('/map')}
            />
        );
    }

    // Story Mode Logic
    const currentStep = mission.steps[currentStepIndex];

    if (showGrindMessage) {
        return <DialogueSystem step={GRIND_DIALOGUE_STEP} onComplete={() => router.push('/map')} />;
    }


    // Render based on Step Type
    if (currentStep.type === 'dialogue') {
        return <DialogueSystem key={currentStep.id} step={currentStep} onComplete={handleStepComplete} />;
    }

    if (currentStep.type === 'boss') {
        // All bosses now use BattleArena with their dedicated question pools
        return (
            <BattleArena
                chapterId={boss.relevantChapters[0] || 14}
                enemyName={boss.name}
                isBossBattle={true}
                bossId={boss.id}
                onComplete={(isWin: boolean) => {
                    if (isWin) handleStepComplete();
                    else router.push('/map');
                }}
            />
        );
    }

    // Should not happen for Boss missions usually, but handled
    if (currentStep.type === 'quiz' || currentStep.type === 'battle') {
        return <div>Error: Regular Battle Step in Boss Component.</div>;
    }

    return <div>Loading Story...</div>;
}
