'use client';

import { useGameStore } from '@/store/gameStore';
import { achievements } from '@/data/achievements';
import { useRouter } from 'next/navigation';

export default function AchievementsPage() {
    const router = useRouter();
    const { progression } = useGameStore();

    // Group by category
    const categories = {
        ilmu: achievements.filter(a => a.category === 'ilmu'),
        jihad: achievements.filter(a => a.category === 'jihad'),
        istiqomah: achievements.filter(a => a.category === 'istiqomah'),
        ghanimah: achievements.filter(a => a.category === 'ghanimah'),
    };

    const unlockedAchievements = progression?.unlockedAchievements || [];
    const isUnlocked = (id: string) => unlockedAchievements.includes(id);

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white font-sans pb-20">
            {/* Header */}
            <div
                className="sticky top-0 z-10 bg-gray-900/95 backdrop-blur-md border-b border-gray-700 p-4 shadow-lg"
                style={{ paddingTop: 'max(1rem, var(--safe-top))' }}
            >
                <div className="max-w-md mx-auto flex items-center gap-4">
                    <button onClick={() => router.back()} className="text-2xl hover:scale-110 transition-transform">
                        ⬅️
                    </button>
                    <h1 className="text-xl font-bold text-yellow-500 flex-1 text-center mr-8">
                        Lencana Pencapaian
                    </h1>
                </div>
            </div>

            <div className="max-w-md mx-auto p-4 space-y-8">
                {/* Stats Summary */}
                <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-yellow-500/5 opacity-20 bg-[url('/patterns/pattern.png')]"></div>
                    <div className="relative z-10">
                        <div className="text-4xl mb-2">🏆</div>
                        <h2 className="text-2xl font-bold text-white mb-1">
                            {unlockedAchievements.length} / {achievements.length}
                        </h2>
                        <p className="text-gray-400 text-sm">Lencana Terkumpul</p>

                        <div className="w-full bg-gray-700 h-3 rounded-full mt-4 overflow-hidden">
                            <div
                                className="bg-yellow-500 h-full transition-all duration-1000 ease-out"
                                style={{ width: `${(unlockedAchievements.length / achievements.length) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Categories */}
                {Object.entries(categories).map(([key, list]) => (
                    <div key={key}>
                        <h3 className="text-lg font-bold text-gray-400 mb-4 capitalize flex items-center gap-2 border-b border-gray-700 pb-2">
                            {key === 'ilmu' && '📚'}
                            {key === 'jihad' && '⚔️'}
                            {key === 'istiqomah' && '🕌'}
                            {key === 'ghanimah' && '💰'}
                            {key}
                        </h3>

                        <div className="grid grid-cols-1 gap-3">
                            {list.map((achievement) => {
                                const unlocked = isUnlocked(achievement.id);
                                return (
                                    <div
                                        key={achievement.id}
                                        className={`relative p-4 rounded-xl border-2 flex items-center gap-4 transition-all ${unlocked
                                            ? 'bg-gray-800 border-yellow-600/50 shadow-lg shadow-yellow-900/20'
                                            : 'bg-gray-900 border-gray-800 grayscale opacity-60'
                                            }`}
                                    >
                                        <div className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl shrink-0 ${unlocked ? 'bg-yellow-500/20 border border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.3)]' : 'bg-gray-800'
                                            }`}>
                                            {achievement.icon}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-0.5">
                                                <h4 className={`font-bold text-lg truncate ${unlocked ? 'text-yellow-400' : 'text-gray-500'}`}>
                                                    {achievement.title}
                                                </h4>
                                                {unlocked && <span className="text-xs bg-yellow-900/50 text-yellow-200 px-2 py-0.5 rounded border border-yellow-700/50">Didapat</span>}
                                            </div>
                                            <p className="text-xs text-gray-400 leading-snug">
                                                {achievement.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
