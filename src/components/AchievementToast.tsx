'use client';

import { useEffect, useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { Achievement } from '@/data/achievements';
import { useSound } from '@/hooks/useSound';

export default function AchievementToast() {
    const { checkAchievements } = useGameStore();
    const sound = useSound();
    const [queue, setQueue] = useState<Achievement[]>([]);
    const [current, setCurrent] = useState<Achievement | null>(null);

    // Periodically check for new achievements
    useEffect(() => {
        const interval = setInterval(() => {
            const newAchievements = checkAchievements();
            if (newAchievements.length > 0) {
                setQueue(prev => [...prev, ...newAchievements]);
                // TODO: Sound effect
                // sound.playAchievement()
            }
        }, 2000); // Check every 2s

        return () => clearInterval(interval);
    }, [checkAchievements]);

    // Process Queue
    useEffect(() => {
        if (queue.length > 0 && !current) {
            const next = queue[0];
            setCurrent(next);
            setQueue(prev => prev.slice(1));

            // Auto hide after 4 seconds
            setTimeout(() => {
                setCurrent(null);
            }, 4000);
        }
    }, [queue, current]);

    if (!current) return null;

    return (
        <div
            className="fixed right-4 z-[9999] animate-slide-up"
            style={{ top: 'max(1rem, calc(var(--safe-top) + 0.5rem))' }}
        >
            <div className="bg-gray-900/95 border-l-4 border-yellow-500 rounded-lg shadow-2xl p-4 flex items-center gap-4 max-w-xs sm:max-w-sm backdrop-blur-sm">
                <div className="text-4xl animate-bounce">
                    {current.icon}
                </div>
                <div>
                    <p className="text-xs font-bold text-yellow-500 uppercase tracking-widest mb-0.5">Pencapaian Baru!</p>
                    <h3 className="text-base font-bold text-white leading-tight">{current.title}</h3>
                    <p className="text-xs text-gray-300 mt-1 leading-snug">{current.description}</p>
                </div>
            </div>
        </div>
    );
}
