'use client';

import { useState, useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import { storyMissions, Mission, StoryStep } from '@/data/story';
import DialogueSystem from './DialogueSystem';
import { useRouter } from 'next/navigation';
import BattleArena from '@/components/BattleArena';
import { getBossById } from '@/data/bosses';

export default function StoryModeClient() {
    const router = useRouter();
    const { progression, completeMission, updateProficiency, gainXP, gainGold } = useGameStore();
    const [activeMission, setActiveMission] = useState<Mission | null>(null);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);

    // Auto-start tutorial if not done
    useEffect(() => {
        if (!progression.completedMissions.includes('tut_01')) {
            const tutorial = storyMissions.find(m => m.id === 'tut_01');
            if (tutorial) {
                startMission(tutorial);
            }
        }
    }, []);

    const startMission = (mission: Mission) => {
        setActiveMission(mission);
        setCurrentStepIndex(0);
    };

    const handleStepComplete = () => {
        if (!activeMission) return;

        const currentStep = activeMission.steps[currentStepIndex];

        // Logic for next step
        if (currentStep.nextStepId) {
            const nextIndex = activeMission.steps.findIndex(s => s.id === currentStep.nextStepId);
            if (nextIndex !== -1) {
                setCurrentStepIndex(nextIndex);
                return;
            }
        } else if (currentStepIndex < activeMission.steps.length - 1) {
            // Fallback linear
            setCurrentStepIndex(prev => prev + 1);
            return;
        }

        // End of Mission
        completeMission(activeMission.id);

        // Grant Rewards
        gainXP(activeMission.rewards.xp);
        gainGold(activeMission.rewards.gold);
        if (activeMission.rewards.proficiencyBonus) {
            updateProficiency(activeMission.chapterId, activeMission.rewards.proficiencyBonus / 100);
        }

        setActiveMission(null);
    };

    // Render Logic
    if (activeMission) {
        const step = activeMission.steps[currentStepIndex];

        if (step.type === 'dialogue') {
            return <DialogueSystem step={step} onComplete={handleStepComplete} />;
        }

        if (step.type === 'quiz') {
            return (
                <BattleArena
                    chapterId={activeMission.chapterId}
                    enemyName={`Latihan Bab ${activeMission.chapterId}`}
                    onComplete={(isWin) => {
                        if (isWin) {
                            handleStepComplete();
                        } else {
                            // If lost, maybe restart mission or just stay here?
                            // For now, let's just stay (reload battle) or go back to map?
                            // Better: stay in component which handles retry internally via "Try Again/Back to Map".
                            // If "Back to Map" triggered (isWin=false), we quit mission.
                            setActiveMission(null);
                        }
                    }}
                />
            );
        }

        if (step.type === 'boss') {
            const boss = getBossById(step.battleEnemyId || '');
            if (!boss) return <div>Error: Boss Not Found</div>;

            return (
                <BattleArena
                    chapterId={boss.relevantChapters[0] || activeMission.chapterId}
                    enemyName={boss.name}
                    isBossBattle={true}
                    bossId={boss.id}
                    onComplete={(isWin) => {
                        if (isWin) {
                            handleStepComplete();
                        } else {
                            setActiveMission(null);
                        }
                    }}
                />
            );
        }
    }

    // Mission Select View (Linear Map)
    return (
        <div className="min-h-screen bg-amber-50 p-6 flex flex-col items-center">
            <h1 className="text-3xl font-bold text-amber-900 mb-8 mt-4">Peta Perjalanan</h1>

            <div className="space-y-6 w-full max-w-md">
                {storyMissions.map((mission, index) => {
                    const isCompleted = progression.completedMissions.includes(mission.id);
                    const isLocked = !!(mission.prerequisiteMissionId && !progression.completedMissions.includes(mission.prerequisiteMissionId));

                    return (
                        <div key={mission.id} className="relative">
                            {/* Connector Line */}
                            {index < storyMissions.length - 1 && (
                                <div className="absolute left-6 top-10 w-1 h-20 bg-amber-200 -z-10"></div>
                            )}

                            <button
                                onClick={() => !isLocked && startMission(mission)}
                                disabled={isLocked}
                                className={`w-full flex items-center p-4 rounded-xl border-2 transition-all
                                    ${isCompleted ? 'bg-green-100 border-green-500' :
                                        isLocked ? 'bg-gray-200 border-gray-300 opacity-70' :
                                            'bg-white border-amber-500 shadow-lg hover:scale-105'}
                                `}
                            >
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 mr-4 font-bold text-lg
                                    ${isCompleted ? 'bg-green-500 border-green-600 text-white' :
                                        isLocked ? 'bg-gray-400 border-gray-500 text-gray-200' :
                                            'bg-amber-400 border-amber-500 text-amber-900'}
                                `}>
                                    {isCompleted ? '✓' : index + 1}
                                </div>
                                <div className="text-left">
                                    <h3 className={`font-bold ${isLocked ? 'text-gray-500' : 'text-amber-900'}`}>
                                        {mission.title}
                                    </h3>
                                    <p className="text-xs text-gray-500 line-clamp-1">{mission.description}</p>
                                </div>
                            </button>
                        </div>
                    );
                })}
            </div>

            <button onClick={() => router.push('/')} className="mt-12 text-amber-700 underline">
                Kembali ke Menu Utama
            </button>
        </div>
    );
}
