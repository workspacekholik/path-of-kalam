
export interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: string;
    category: 'ilmu' | 'jihad' | 'istiqomah' | 'ghanimah';
}

export const achievements: Achievement[] = [
    // ILMU (KNOWLEDGE)
    {
        id: 'ac_ilmu_01',
        title: 'Mubtadi',
        description: 'Selesaikan Chapter 1 (Dhamir)',
        icon: '🌱',
        category: 'ilmu'
    },
    {
        id: 'ac_ilmu_02',
        title: 'Tha\'lib',
        description: 'Selesaikan Chapter 6 (Jumlah Ismiyah)',
        icon: '📝',
        category: 'ilmu'
    },
    {
        id: 'ac_ilmu_03',
        title: 'Alim',
        description: 'Selesaikan semua Chapter (1-12)',
        icon: '🎓',
        category: 'ilmu'
    },
    {
        id: 'ac_ilmu_05',
        title: 'Hafizh',
        description: 'Jawab 20 soal berturut-turut tanpa salah',
        icon: '🧠',
        category: 'ilmu'
    },

    // JIHAD (BATTLE)
    {
        id: 'ac_jihad_01',
        title: 'Mujahid',
        description: 'Menangkan 10 pertarungan',
        icon: '⚔️',
        category: 'jihad'
    },
    {
        id: 'ac_jihad_02',
        title: 'Fatih',
        description: 'Kalahkan 1 Boss apa saja',
        icon: '🏰',
        category: 'jihad'
    },
    {
        id: 'ac_jihad_03',
        title: 'Manshur',
        description: 'Menang Battle (biasa) tanpa terkena damage',
        icon: '🛡️',
        category: 'jihad'
    },
    {
        id: 'ac_jihad_04',
        title: 'Sayf Allah',
        description: 'Kalahkan semua Boss (12 Chapter)',
        icon: '🗡️',
        category: 'jihad'
    },
    {
        id: 'ac_jihad_05',
        title: 'Al-Qawiy',
        description: 'Kalahkan Boss tanpa terkena damage',
        icon: '💪',
        category: 'jihad'
    },

    // ISTIQOMAH (CONSISTENCY)
    {
        id: 'ac_istiq_01',
        title: 'Mujahid Dakwah',
        description: 'Jawab total 100 soal dengan benar',
        icon: '🕌',
        category: 'istiqomah'
    },
    {
        id: 'ac_istiq_02',
        title: 'Istiqomah Sughra',
        description: 'Login 3 hari berturut-turut',
        icon: '📅',
        category: 'istiqomah'
    },
    {
        id: 'ac_istiq_03',
        title: 'Istiqomah Kubra',
        description: 'Login 7 hari berturut-turut',
        icon: '📆',
        category: 'istiqomah'
    },

    // GHANIMAH (WEALTH)
    {
        id: 'ac_ghan_01',
        title: 'Tajir',
        description: 'Kumpulkan 1,000 Gold',
        icon: '💰',
        category: 'ghanimah'
    },
    {
        id: 'ac_ghan_02',
        title: 'Sulthan',
        description: 'Kumpulkan 10,000 Gold',
        icon: '👑',
        category: 'ghanimah'
    },
];

// Helper to check conditions
export const checkAchievementCondition = (id: string, state: any): boolean => {
    switch (id) {
        // ILMU
        case 'ac_ilmu_01':
            // Chapter 1 completed if Chapter 2 is unlocked OR Level >= 2 (Chapter 2 requirement)
            return (state.progression.unlockedChapters || []).includes(2) || state.playerStats.level >= 2;

        case 'ac_ilmu_02':
            // Chapter 6 completed if Chapter 7 is unlocked OR Level >= 7 (approx)
            // Checking map logic, usually Ch X requires Level X or close to it.
            // Let's assume strict chapter unlock for now, but usually it's better to be permissive.
            return (state.progression.unlockedChapters || []).includes(7) || state.playerStats.level >= 7;

        case 'ac_ilmu_03':
            // All 12 chapters
            return (state.progression.unlockedChapters || []).length >= 12 || state.playerStats.level >= 12;

        case 'ac_ilmu_05': return (state.stats?.currentCorrectStreak || 0) >= 20;

        // JIHAD
        case 'ac_jihad_01': return (state.stats?.totalBattlesWon || 0) >= 10;
        case 'ac_jihad_02': return (state.progression.completedBattles || []).length >= 1;
        case 'ac_jihad_03': return false; // Handled dynamically in BattleArena
        case 'ac_jihad_04': return (state.progression.completedBattles || []).length >= 12; // Assuming 12 bosses
        case 'ac_jihad_05': return false; // Handled dynamically in BossBattlePage

        // ISTIQOMAH
        case 'ac_istiq_01': return (state.stats?.totalQuestionsCorrect || 0) >= 100;
        case 'ac_istiq_02': return (state.stats?.currentLoginStreak || 0) >= 3;
        case 'ac_istiq_03': return (state.stats?.currentLoginStreak || 0) >= 7;

        // GHANIMAH
        case 'ac_ghan_01': return state.playerStats.gold >= 1000;
        case 'ac_ghan_02': return state.playerStats.gold >= 10000;

        default: return false;
    }
};
