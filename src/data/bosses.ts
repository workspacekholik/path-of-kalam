export interface Boss {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  image: string; // Emoji for now
  hueRotate?: number; // Visual variation
  scale?: number;     // Visual variation
  hp: number;
  maxHp: number;
  attackDamage: number;
  xpReward: number;
  goldReward: number;
  phase: 'sorof' | 'nahwu' | 'tutorial';
  requiredChapterId: number; // Must complete this chapter to unlock boss
  specialAbility?: string; // Description of special mechanic
  relevantChapters: number[]; // Chapters this boss tests on
  timeLimitSeconds?: number; // Per-question time limit for this boss (default 25s). Guardian of Echoes has no timer (harakat typing battle).
}

export const bosses: Boss[] = [
  {
    id: 'boss_sorof',
    name: 'Al-Wazan (The Shapeshifter)',
    nameAr: 'الوَزْنُ',
    description: 'Raja Tashrif yang bisa berubah bentuk. Kalahkan dia dengan menguasai perubahan kata!',
    image: '/characters/monster_wazan.png', // Image path
    hueRotate: 0,
    hp: 200, // Tanky
    maxHp: 200,
    attackDamage: 15,
    xpReward: 500,
    goldReward: 300,
    phase: 'sorof',
    requiredChapterId: 3, // After Tashrif Istilahi
    specialAbility: 'Time Pressure: Waktu menjawab hanya 10 detik!',
    timeLimitSeconds: 10,
    relevantChapters: [1, 2, 3] // Dhamir, Tashrif Lughawi, Tashrif Istilahi
  },
  {
    id: 'boss_nahwu',
    name: 'I\'rab Golem',
    nameAr: 'عِمْلَاقُ الْإِعْرَابِ',
    description: 'Penjaga gerbang Nahwu. Kulitnya sekeras Harakat akhir.',
    image: '/characters/boss_irab_golem.png',
    hueRotate: 0,
    hp: 300,
    maxHp: 300,
    attackDamage: 25,
    xpReward: 1000,
    goldReward: 500,
    phase: 'nahwu',
    requiredChapterId: 11, // After Makhfudzat (Chapter 11) - Gatekeeper to Awamil
    specialAbility: 'Critical Test: Salah 3x langsung kalah.',
    timeLimitSeconds: 25,
    relevantChapters: [5, 6, 7, 8, 9, 10, 11] // I'rab to Makhfudzat
  },
  {
    id: 'boss_awamil', // Keep ID for compatibility or rename if strictly needed. Keeping ID saves refactoring map logic.
    name: 'Guardian of Echoes',
    nameAr: 'حَارِسُ الْأَصْدَاءِ',
    description: 'Penjaga gaung suci. Buktikan kefasihanmu di hadapannya.',
    image: '/characters/boss_amil.png', // Reuse or update later
    hueRotate: 180, // Shift color to distinguish from old version
    scale: 1.2,
    hp: 400,
    maxHp: 400,
    attackDamage: 30,
    xpReward: 2000,
    goldReward: 1000,
    phase: 'nahwu',
    requiredChapterId: 14, // After Chapter 14 (final regular chapter)
    specialAbility: 'Final Test: Hadits & Quran dengan harakat tingkat tinggi.',
    relevantChapters: [] // Uses dedicated guardianOfEchoesQuestions pool, not chapter-based
  },
  // ADD MISSING STORY BOSSES IF NEEDED
  {
    id: 'doppelganger',
    name: 'The Doppelganger',
    nameAr: 'الظِلُّ',
    description: 'Bayangan tanpa wajah yang mencuri identitas.',
    image: '/characters/boss_doppelganger.png',
    hueRotate: 0,
    hp: 150,
    maxHp: 150,
    attackDamage: 10,
    xpReward: 300,
    goldReward: 100,
    phase: 'sorof',
    requiredChapterId: 0,
    timeLimitSeconds: 25,
    relevantChapters: [0]
  }
];

export const getBossById = (id: string): Boss | undefined => {
  return bosses.find(b => b.id === id);
};
