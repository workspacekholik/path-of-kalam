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

// Bosses are listed in chapter order (requiredChapterId ascending) so the
// WorldMap renders them in story order within each phase section.
export const bosses: Boss[] = [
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
  },
  {
    id: 'boss_dhamir',
    name: 'Legiun Cermin',
    nameAr: 'جَيْشُ الضَّمَائِرِ',
    description: 'Legiun bayangan yang membelah diri menjadi dhamir-dhamir. Kenali siapa dia sebelum menyerang!',
    image: '/characters/boss_dhamir.png',
    hueRotate: 0,
    hp: 150,
    maxHp: 150,
    attackDamage: 12,
    xpReward: 350,
    goldReward: 150,
    phase: 'sorof',
    requiredChapterId: 1, // After Dhamir (Chapter 1)
    specialAbility: 'Membelah Diri: Setiap jawaban salah memunculkan bayangan dhamir baru!',
    timeLimitSeconds: 15,
    relevantChapters: [1] // Dhamir
  },
  {
    id: 'boss_lughawi',
    name: 'Raja Konjugasi',
    nameAr: 'مَلِكُ التَّصْرِيفِ',
    description: 'Rajanya Ladang Kata. Bentuk tubuhnya berubah setiap kali subjeknya berganti!',
    image: '/characters/boss_lughawi.png',
    hueRotate: 0,
    hp: 175,
    maxHp: 175,
    attackDamage: 14,
    xpReward: 400,
    goldReward: 200,
    phase: 'sorof',
    requiredChapterId: 2, // After Tashrif Lughawi (Chapter 2)
    specialAbility: 'Ganti Subjek: Bentuk katanya berubah tiap giliran — perhatikan siapa pelakunya!',
    timeLimitSeconds: 15,
    relevantChapters: [2, 1] // Tashrif Lughawi + Dhamir review
  },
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
    id: 'boss_kalam',
    name: 'Tiga Pilar Raksasa',
    nameAr: 'أَرْكَانُ الْكَلَامِ',
    description: 'Raksasa bertiga badan: Isim, Fi\'il, dan Harf. Hanya yang paham ketiganya bisa lewat!',
    image: '/characters/boss_kalam.png',
    hueRotate: 0,
    hp: 200,
    maxHp: 200,
    attackDamage: 16,
    xpReward: 500,
    goldReward: 300,
    phase: 'nahwu',
    requiredChapterId: 4, // After Kalam (Chapter 4)
    specialAbility: 'Tiga Pilar: Seranganmu hanya tembus bila kau tahu jenis katanya!',
    timeLimitSeconds: 25,
    relevantChapters: [4] // Kalam
  },
  {
    id: 'boss_irab',
    name: 'Sang Pengubah Ujung',
    nameAr: 'مُغَيِّرُ الْأَوَاخِرِ',
    description: 'Makhluk hutan yang mengubah harakat akhir kata sesuka hati. Jangan terkecoh ekornya!',
    image: '/characters/boss_irab.png',
    hueRotate: 0,
    hp: 220,
    maxHp: 220,
    attackDamage: 18,
    xpReward: 600,
    goldReward: 300,
    phase: 'nahwu',
    requiredChapterId: 5, // After I'rab (Chapter 5)
    specialAbility: 'Ujung Berubah: Harakat akhir katanya berubah setiap giliran!',
    timeLimitSeconds: 25,
    relevantChapters: [5, 4] // I'rab + Kalam review
  },
  {
    id: 'boss_ismiyah',
    name: 'Kembar Mubtada-Khobar',
    nameAr: 'الْمُبْتَدَأُ وَالْخَبَرُ',
    description: 'Dua kembar siam yang tak terpisahkan. Mubtada tanpa Khobar hanyalah kalimat yang menggantung!',
    image: '/characters/boss_ismiyah.png',
    hueRotate: 0,
    hp: 240,
    maxHp: 240,
    attackDamage: 20,
    xpReward: 700,
    goldReward: 350,
    phase: 'nahwu',
    requiredChapterId: 6, // After Ismiyah (Chapter 6)
    specialAbility: 'Kembar Tak Terpisah: Mubtada yang kehilangan Khobar menjadi lemah!',
    timeLimitSeconds: 25,
    relevantChapters: [6, 5] // Ismiyah + I'rab review
  },
  {
    id: 'boss_filiyah',
    name: 'Panglima Fi\'il',
    nameAr: 'قَائِدُ الْفِعْلِ',
    description: 'Panglima benteng yang tak pernah bertarung sendirian — Fa\'il selalu mengikutinya, kadang bersembunyi!',
    image: '/characters/boss_filiyah.png',
    hueRotate: 0,
    hp: 260,
    maxHp: 260,
    attackDamage: 21,
    xpReward: 800,
    goldReward: 400,
    phase: 'nahwu',
    requiredChapterId: 7, // After Fi'liyah (Chapter 7)
    specialAbility: 'Fa\'il Tersembunyi: Pelakunya bersembunyi di dalam kata kerja!',
    timeLimitSeconds: 25,
    relevantChapters: [7, 6] // Fi'liyah + Ismiyah review
  },
  {
    id: 'boss_afal',
    name: 'Penjaga Tiga Waktu',
    nameAr: 'حَارِسُ الْأَزْمِنَةِ الثَّلَاثَةِ',
    description: 'Penjaga jembatan waktu dengan tiga wajah: Madhi yang membatu, Mudhari yang lentur, dan Amr yang tegas!',
    image: '/characters/boss_afal.png',
    hueRotate: 0,
    hp: 280,
    maxHp: 280,
    attackDamage: 22,
    xpReward: 850,
    goldReward: 400,
    phase: 'nahwu',
    requiredChapterId: 8, // After Al-Af'al (Chapter 8)
    specialAbility: 'Tiga Waktu: Madhi keras, Mudhari lentur, Amr tegas — kenali waktunya!',
    timeLimitSeconds: 25,
    relevantChapters: [8, 7] // Al-Af'al + Fi'liyah review
  },
  {
    id: 'boss_marfu',
    name: 'Raksasa Tujuh Panji',
    nameAr: 'عِمْلَاقُ الْأَلْوِيَةِ السَّبْعَةِ',
    description: 'Raksasa gunung dengan tujuh panji Rafa berkibar. Setiap panji adalah satu jabatan mulia!',
    image: '/characters/boss_marfu.png',
    hueRotate: 0,
    hp: 300,
    maxHp: 300,
    attackDamage: 23,
    xpReward: 900,
    goldReward: 450,
    phase: 'nahwu',
    requiredChapterId: 9, // After Marfu'at (Chapter 9)
    specialAbility: 'Tujuh Panji: Tujuh jabatan Rafa melindunginya sekaligus!',
    timeLimitSeconds: 25,
    relevantChapters: [9, 8] // Marfu'at + Al-Af'al review
  },
  {
    id: 'boss_mansub',
    name: 'Ratu Lembah Nashab',
    nameAr: 'مَلِكَةُ الْوَادِي',
    description: 'Ratu lembah dengan lima belas permata Fathah di mahkotanya. Setiap permata adalah satu jabatan Nashab!',
    image: '/characters/boss_mansub.png',
    hueRotate: 0,
    hp: 320,
    maxHp: 320,
    attackDamage: 24,
    xpReward: 950,
    goldReward: 450,
    phase: 'nahwu',
    requiredChapterId: 10, // After Mansubat (Chapter 10)
    specialAbility: 'Lima Belas Permata: Setiap permata Fathah adalah satu jabatan Nashab!',
    timeLimitSeconds: 25,
    relevantChapters: [10, 9] // Mansubat + Marfu'at review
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
    id: 'boss_basithah',
    name: 'Paduan Suara Gema',
    nameAr: 'جَوْقَةُ الصَّدَى',
    description: 'Patung-patung mulut terkunci di Aula Gema yang bernyanyi bersama. Hanya bacaan yang benar yang membungkam mereka!',
    image: '/characters/boss_basithah.png',
    hueRotate: 0,
    hp: 340,
    maxHp: 340,
    attackDamage: 26,
    xpReward: 1100,
    goldReward: 550,
    phase: 'nahwu',
    requiredChapterId: 12, // After Kalimat Sederhana (Chapter 12)
    specialAbility: 'Gema Berlapis: Kalimat yang salah baca akan bergema dan kembali menyerang!',
    timeLimitSeconds: 25,
    relevantChapters: [12, 11] // Kalimat Sederhana + Makhfudzat review
  },
  {
    id: 'boss_murakkabah',
    name: 'Raja Labirin Amil',
    nameAr: 'مَلِكُ مَتَاهَةِ الْعَوَامِلِ',
    description: 'Raja labirin yang memerintah kata dengan Inna, Kana, dan Huruf Jar. Tak ada kata yang bebas di wilayahnya!',
    image: '/characters/boss_murakkabah.png',
    hueRotate: 0,
    hp: 360,
    maxHp: 360,
    attackDamage: 28,
    xpReward: 1300,
    goldReward: 650,
    phase: 'nahwu',
    requiredChapterId: 13, // After Kalimat Kompleks (Chapter 13)
    specialAbility: 'Perintah Raja: Inna, Kana, dan Huruf Jar memaksakan i\'rab pada kata!',
    timeLimitSeconds: 25,
    relevantChapters: [13, 12] // Kalimat Kompleks + Kalimat Sederhana review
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
  }
];

export const getBossById = (id: string): Boss | undefined => {
  return bosses.find(b => b.id === id);
};
